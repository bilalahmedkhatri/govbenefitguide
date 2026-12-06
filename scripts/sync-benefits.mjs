// Import or publish benefit research JSON with the Supabase SDK.
//
//   node scripts/sync-benefits.mjs data/json/10-12.json              # import/update as drafts
//   node scripts/sync-benefits.mjs data/json/10-12.json --publish    # import/update, then publish
//
// Safe to re-run: the JSON slug is authoritative, a renamed program updates the
// existing row, child rows are replaced, and a published record keeps its status
// unless --publish is passed.
// Requires SUPABASE_SERVICE_ROLE_KEY in .env.local (server-only, bypasses RLS).
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = fileURLToPath(new URL("..", import.meta.url));

try {
  process.loadEnvFile(path.join(root, ".env.local"));
} catch {
  // Variables may already be exported.
}

const args = process.argv.slice(2);
const files = args.filter((a) => !a.startsWith("--"));
const publish = args.includes("--publish");

if (files.length === 0) {
  console.error("Usage: node scripts/sync-benefits.mjs <file.json> [--publish]");
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
      "Add SUPABASE_SERVICE_ROLE_KEY to .env.local (Supabase dashboard -> Project Settings -> API -> service_role).",
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const PROGRAM_TYPES = new Set(["benefit", "grant", "discount", "service"]);
const PRIMARY_SOURCE_TYPES = new Set(["government", "legislation", "agency"]);
// Added by a later migration; skipped until it has been applied.
const OPTIONAL_COLUMNS = [
  "audience",
  "required_documents",
  "payment_frequency",
  "processing_time",
  "application_deadline",
];

const records = files.flatMap((file) => {
  const parsed = JSON.parse(readFileSync(path.resolve(root, file), "utf8"));
  return Array.isArray(parsed) ? parsed : [parsed];
});

// --- loads ------------------------------------------------------------------

async function loadReferences() {
  const [countries, categories, regions] = await Promise.all([
    supabase.from("countries").select("id, code"),
    supabase.from("categories").select("id, slug"),
    supabase.from("regions").select("id, slug, country_id"),
  ]);
  for (const res of [countries, categories, regions]) {
    if (res.error) throw new Error(res.error.message);
  }
  return {
    countries: new Map(countries.data.map((r) => [r.code, r])),
    categories: new Map(categories.data.map((r) => [r.slug, r])),
    regions: new Map(regions.data.map((r) => [`${r.country_id}:${r.slug}`, r])),
  };
}

async function detectColumns() {
  const { error } = await supabase
    .from("benefits")
    .select(OPTIONAL_COLUMNS.join(","))
    .limit(1);
  if (!error) return new Set(OPTIONAL_COLUMNS);

  const found = new Set();
  for (const column of OPTIONAL_COLUMNS) {
    const { error: columnError } = await supabase
      .from("benefits")
      .select(column)
      .limit(1);
    if (!columnError) found.add(column);
  }
  const missing = OPTIONAL_COLUMNS.filter((c) => !found.has(c));
  if (missing.length) {
    console.warn(`Skipping columns not in the database yet: ${missing.join(", ")}`);
  }
  return found;
}

// --- validation -------------------------------------------------------------

function validate(record) {
  const b = record.benefit ?? {};
  const problems = [];
  if (!b.slug) problems.push("missing benefit.slug");
  if (!b.title) problems.push("missing benefit.title");
  if (!b.country_code) problems.push("missing benefit.country_code");
  if (!PROGRAM_TYPES.has(b.program_type)) problems.push(`bad program_type "${b.program_type}"`);
  if (!b.official_url?.startsWith("https://")) problems.push("official_url must be https");
  if (Number.isNaN(Date.parse(b.last_verified_at ?? ""))) problems.push("missing last_verified_at");
  if (!Array.isArray(b.categories) || b.categories.length === 0) problems.push("no categories");

  const sources = record.sources ?? [];
  if (!sources.length) problems.push("no sources (cannot be published)");
  if (!sources.some((s) => s.is_primary && PRIMARY_SOURCE_TYPES.has(s.source_type))) {
    problems.push("no primary government/legislation/agency source (cannot be published)");
  }
  for (const s of sources) {
    if (!s.source_url?.startsWith("https://")) problems.push(`source url not https: ${s.source_name}`);
  }
  return problems;
}

const invalid = records.flatMap((record) =>
  validate(record).map((p) => `${record.benefit?.slug ?? "<no slug>"}: ${p}`),
);
if (invalid.length) {
  console.error("Validation failed, nothing was written:");
  invalid.forEach((p) => console.error("- " + p));
  process.exit(1);
}

// --- write ------------------------------------------------------------------

const toDate = (value) => (value ? new Date(`${value}T12:00:00Z`) : null);

async function replaceChildRows(benefitId, table, rows) {
  const { error: deleteError } = await supabase
    .from(table)
    .delete()
    .eq("benefit_id", benefitId);
  if (deleteError) throw new Error(`${table} delete: ${deleteError.message}`);
  if (rows.length === 0) return;
  const { error } = await supabase.from(table).insert(rows);
  if (error) throw new Error(`${table} insert: ${error.message}`);
}

async function syncRecord(record, refs, columns) {
  const b = record.benefit;
  const country = refs.countries.get(b.country_code);
  if (!country) throw new Error(`${b.slug}: unknown country_code ${b.country_code}`);

  const categoryIds = (b.categories ?? []).map((slug) => {
    const category = refs.categories.get(slug);
    if (!category) throw new Error(`${b.slug}: unknown category ${slug}`);
    return category.id;
  });

  const regionIds = (b.regions ?? []).map((slug) => {
    const region = refs.regions.get(`${country.id}:${slug}`);
    if (!region) throw new Error(`${b.slug}: unknown region ${slug}`);
    return region.id;
  });

  const verifiedAt = toDate(b.last_verified_at);
  const row = {
    country_id: country.id,
    title: b.title,
    slug: b.slug,
    summary: b.summary ?? null,
    program_type: b.program_type,
    administering_agency: b.administering_agency ?? null,
    eligibility_summary: b.eligibility_summary ?? null,
    amount_description: b.amount_description ?? null,
    application_method: b.application_method ?? null,
    application_url: b.application_url ?? null,
    official_url: b.official_url ?? null,
    content: b.content ?? null,
    last_verified_at: verifiedAt ? verifiedAt.toISOString() : null,
    next_review_at: verifiedAt
      ? new Date(verifiedAt.getTime() + (b.review_interval_days ?? 180) * 86400000).toISOString()
      : null,
  };
  for (const column of columns) {
    row[column] = b[column] ?? (column === "required_documents" ? [] : null);
  }

  const { data: found, error: findError } = await supabase
    .from("benefits")
    .select("id, status")
    .eq("slug", b.slug)
    .maybeSingle();
  if (findError) throw new Error(`${b.slug}: ${findError.message}`);

  // The JSON slug always wins. When a program is renamed, update the existing
  // row (matched by title) instead of inserting a duplicate.
  let existing = found;
  if (!existing) {
    const { data: matches, error: matchError } = await supabase
      .from("benefits")
      .select("id, slug, status")
      .eq("country_id", country.id)
      .eq("title", b.title);
    if (matchError) throw new Error(`${b.slug}: ${matchError.message}`);
    if (matches.length > 1) {
      throw new Error(`${b.slug}: ${matches.length} rows already titled "${b.title}"`);
    }
    if (matches.length === 1) {
      const { error: renameError } = await supabase
        .from("benefits")
        .update({ slug: b.slug })
        .eq("id", matches[0].id);
      if (renameError) throw new Error(`${b.slug} rename: ${renameError.message}`);
      console.warn(`renamed "${matches[0].slug}" -> "${b.slug}" (add a redirect)`);
      existing = matches[0];
    }
  }

  let benefitId = existing?.id;
  if (benefitId) {
    const { error } = await supabase.from("benefits").update(row).eq("id", benefitId);
    if (error) throw new Error(`${b.slug} update: ${error.message}`);
  } else {
    const { data, error } = await supabase
      .from("benefits")
      .insert({ ...row, status: "draft" })
      .select("id")
      .single();
    if (error) throw new Error(`${b.slug} insert: ${error.message}`);
    benefitId = data.id;
  }

  await replaceChildRows(
    benefitId,
    "benefit_categories",
    categoryIds.map((categoryId) => ({ benefit_id: benefitId, category_id: categoryId })),
  );
  await replaceChildRows(
    benefitId,
    "benefit_regions",
    regionIds.map((regionId) => ({ benefit_id: benefitId, region_id: regionId })),
  );
  await replaceChildRows(
    benefitId,
    "eligibility_conditions",
    (record.eligibility_conditions ?? []).map((c) => ({
      benefit_id: benefitId,
      condition_type: c.condition_type,
      condition_description: c.condition_description,
      is_required: c.is_required ?? true,
    })),
  );
  await replaceChildRows(
    benefitId,
    "application_steps",
    (record.application_steps ?? []).map((s) => ({
      benefit_id: benefitId,
      step_number: s.step_number,
      title: s.title,
      description: s.description ?? null,
      external_url: s.external_url ?? null,
    })),
  );
  await replaceChildRows(
    benefitId,
    "sources",
    (record.sources ?? []).map((s) => ({
      benefit_id: benefitId,
      source_name: s.source_name,
      source_url: s.source_url,
      source_type: s.source_type,
      published_date: s.published_date ?? null,
      checked_at: toDate(s.checked_at ?? b.last_verified_at)?.toISOString() ?? new Date().toISOString(),
      is_primary: s.is_primary ?? false,
    })),
  );

  return { benefitId, status: existing?.status ?? "draft" };
}

// Spread publication over the last 6 days, two records per day, unique times.
function publishTimestamp(index, total) {
  const perDay = Math.max(1, Math.ceil(total / 6));
  const daysAgo = Math.max(1, 6 - Math.floor(index / perDay));
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - daysAgo);
  date.setUTCHours(9, index * 45, 0, 0);
  return date.toISOString();
}

const refs = await loadReferences();
const columns = await detectColumns();
const synced = [];

for (const record of records) {
  const result = await syncRecord(record, refs, columns);
  synced.push({ slug: record.benefit.slug, ...result });
}

if (publish) {
  for (const [index, item] of synced.entries()) {
    const publishedAt = publishTimestamp(index, synced.length);
    const { error } = await supabase
      .from("benefits")
      .update({ status: "published", published_at: publishedAt })
      .eq("id", item.benefitId);
    if (error) throw new Error(`${item.slug} publish: ${error.message}`);
    item.status = "published";
    item.published_at = publishedAt;
  }
}

const { data: final, error: finalError } = await supabase
  .from("benefits")
  .select("slug, status, published_at, last_verified_at")
  .in("slug", synced.map((s) => s.slug))
  .order("published_at", { ascending: true });
if (finalError) throw new Error(finalError.message);

console.table(final);
