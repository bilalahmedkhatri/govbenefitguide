#!/usr/bin/env node
/**
 * import-benefits.mjs  —  single-file importer: researcher JSON (with TipTap `content`) -> PostgreSQL
 *
 * Usage
 *   node import-benefits.mjs data.json                 # dry run: validates only, no DB (default)
 *   node import-benefits.mjs data.json --commit        # insert as status='draft'
 *   node import-benefits.mjs data.json --commit --publish   # then try status='published' (DB trigger errors are printed, record stays draft)
 *
 * Env (only for --commit):  DATABASE_URL, IMPORT_USER_ID (auth user uuid)
 * Install (only for --commit):  npm i pg
 *
 * !! Table/column names in SCHEMA below are ASSUMPTIONS. Edit that one block to match your database.
 */
import fs from 'node:fs';

/* ───────── 1. SCHEMA MAP (edit me) ───────── */
const SCHEMA = {
  benefits: 'public.benefits',
  countries: 'public.countries',            // columns: id, code
  regions: 'public.regions',                // columns: id, slug, country_id
  categories: 'public.categories',          // columns: id, slug
  benefitRegions: 'public.benefit_regions',        // benefit_id, region_id
  benefitCategories: 'public.benefit_categories',  // benefit_id, category_id
  conditions: 'public.eligibility_conditions',     // benefit_id, condition_type, condition_description, is_required, sort_order
  steps: 'public.application_steps',               // benefit_id, step_number, title, description, external_url
  sources: 'public.benefit_sources',               // benefit_id, source_name, source_url, source_type, published_date, is_primary, checked_at
};

/* ───────── 2. ALLOWED VALUES ───────── */
const ENUM = {
  program_type: ['benefit', 'grant', 'discount', 'service'],
  payment_frequency: ['one_time', 'monthly', 'quarterly', 'annual', 'ongoing'],
  condition_type: ['income', 'age', 'residency', 'employment', 'family_status', 'disability', 'other'],
  source_type: ['government', 'legislation', 'agency', 'other'],
  categories: ['financial-assistance','food-nutrition','housing-rental','utility-energy','healthcare-medical','education-student','employment-unemployment','disability-support','seniors-retirement','family-childcare','internet-mobile','business-grants','tax-credits-rebates','transport-travel','emergency-disaster','community-local'],
  country: ['US', 'CA', 'GB', 'AU'],
};
const DOMAINS = {
  US: [/\.gov$/i],
  CA: [/(^|\.)canada\.ca$/i, /\.gc\.ca$/i, /(^|\.)ontario\.ca$/i, /(^|\.)gov\.bc\.ca$/i, /(^|\.)alberta\.ca$/i, /(^|\.)quebec\.ca$/i, /(^|\.)gov\.ns\.ca$/i],
  GB: [/(^|\.)gov\.uk$/i, /(^|\.)service\.gov\.uk$/i, /(^|\.)gov\.scot$/i, /(^|\.)gov\.wales$/i, /(^|\.)nidirect\.gov\.uk$/i],
  AU: [/\.gov\.au$/i],
};

/* ───────── 3. TIPTAP VALIDATION (mirror your editor extensions) ───────── */
const NODES = {
  doc: { content: true },
  paragraph: { content: true },
  heading: { content: true, attrs: { level: [2, 3] } },
  bulletList: { content: true },
  orderedList: { content: true, attrs: { start: 'int' } },
  listItem: { content: true },
  hardBreak: {},
  text: { text: true },
};
const MARKS = new Set(['bold', 'italic', 'link']);
function validateTipTap(node, country, path, errs, depth = 0) {
  if (depth > 8) return void errs.push(`${path}: nesting too deep`);
  if (!node || typeof node !== 'object' || typeof node.type !== 'string') return void errs.push(`${path}: node without type`);
  const spec = NODES[node.type];
  if (!spec) return void errs.push(`${path}: node type "${node.type}" not allowed`);
  if (path === 'content' && node.type !== 'doc') errs.push(`${path}: root must be type "doc"`);
  if (spec.text) {
    if (typeof node.text !== 'string' || !node.text.length) errs.push(`${path}: empty text node`);
    for (const m of node.marks ?? []) {
      if (!MARKS.has(m.type)) errs.push(`${path}: mark "${m.type}" not allowed`);
      if (m.type === 'link') { const e = urlProblem(m.attrs?.href, country); if (e) errs.push(`${path}: link ${e}`); }
    }
  }
  if (spec.attrs?.level && !spec.attrs.level.includes(node.attrs?.level)) errs.push(`${path}: heading level must be ${spec.attrs.level.join(' or ')}`);
  if (spec.content) {
    if (!Array.isArray(node.content) || !node.content.length) errs.push(`${path}: ${node.type} needs content`);
    else node.content.forEach((c, i) => validateTipTap(c, country, `${path}.${node.type}[${i}]`, errs, depth + 1));
  }
}

/* ───────── 4. RECORD VALIDATION ───────── */
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));
function urlProblem(u, country, { allowNull = false } = {}) {
  if (u == null) return allowNull ? null : 'is missing';
  let x; try { x = new URL(u); } catch { return `is not a valid URL (${u})`; }
  if (x.protocol !== 'https:') return `must be https (${u})`;
  if (/[?&](utm_|fbclid|gclid)/i.test(x.search)) return `has tracking parameters (${u})`;
  if (/(^|\.)(bit\.ly|t\.co|tinyurl\.com|goo\.gl)$/i.test(x.hostname)) return `is a shortened link (${u})`;
  if (!DOMAINS[country].some(r => r.test(x.hostname))) return `host not on the ${country} allow-list (${x.hostname})`;
  return null;
}
function validate(rec, i, existingSlugs) {
  const errs = []; const b = rec.benefit ?? {}; const at = k => `[${i}] ${b.slug ?? '?'} › ${k}`;
  const need = (c, m) => { if (!c) errs.push(`${at(m)}`); };
  need(ENUM.country.includes(b.country_code), 'country_code invalid');
  const cc = ENUM.country.includes(b.country_code) ? b.country_code : 'US';
  need(typeof b.title === 'string' && b.title.trim(), 'title missing');
  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(b.slug ?? '') && b.slug.length <= 60, 'slug must be kebab-case, ≤60 chars');
  need(!existingSlugs.has(b.slug), 'slug already exists / duplicate in file');
  need(Array.isArray(b.regions), 'regions must be an array');
  need(Array.isArray(b.categories) && b.categories.length >= 1 && b.categories.length <= 3 && b.categories.every(c => ENUM.categories.includes(c)), 'categories must be 1–3 allowed slugs');
  need(ENUM.program_type.includes(b.program_type), 'program_type invalid');
  need(b.payment_frequency == null || ENUM.payment_frequency.includes(b.payment_frequency), 'payment_frequency invalid');
  for (const k of ['summary', 'audience', 'administering_agency', 'eligibility_summary', 'application_method']) need(typeof b[k] === 'string' && b[k].trim(), `${k} missing`);
  need(isDate(b.last_verified_at), 'last_verified_at must be YYYY-MM-DD');
  need(b.application_deadline == null || isDate(b.application_deadline), 'application_deadline must be YYYY-MM-DD or null');
  need(Number.isInteger(b.review_interval_days) && b.review_interval_days > 0, 'review_interval_days must be a positive integer');
  need(Array.isArray(b.required_documents), 'required_documents must be an array');
  let e = urlProblem(b.official_url, cc); if (e) errs.push(at(`official_url ${e}`));
  e = urlProblem(b.application_url, cc, { allowNull: true }); if (e) errs.push(at(`application_url ${e}`));
  const te = []; validateTipTap(b.content, cc, 'content', te); te.forEach(m => errs.push(at(m)));
  const c = rec.eligibility_conditions ?? [];
  need(c.length >= 2 && c.length <= 6, 'eligibility_conditions must have 2–6 items');
  c.forEach((x, k) => need(ENUM.condition_type.includes(x.condition_type) && x.condition_description && typeof x.is_required === 'boolean', `condition #${k + 1} invalid`));
  const s = rec.application_steps ?? [];
  need(s.length >= 2 && s.length <= 6, 'application_steps must have 2–6 items');
  s.forEach((x, k) => { need(x.step_number === k + 1, `step #${k + 1} number out of order`); need(x.title && x.description, `step #${k + 1} missing text`); const m = urlProblem(x.external_url, cc, { allowNull: true }); if (m) errs.push(at(`step #${k + 1} external_url ${m}`)); });
  const src = rec.sources ?? [];
  need(src.some(x => x.is_primary && ['government', 'legislation'].includes(x.source_type)), 'needs a primary source with source_type government or legislation');
  src.forEach((x, k) => { need(ENUM.source_type.includes(x.source_type) && isDate(x.checked_at), `source #${k + 1} invalid`); const m = urlProblem(x.source_url, cc); if (m) errs.push(at(`source #${k + 1} ${m}`)); });
  return errs;
}

/* ───────── 5. DB WRITE ───────── */
const addDays = (d, n) => { const x = new Date(`${d}T00:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
async function insertRecord(db, rec, userId) {
  const b = rec.benefit;
  const one = async (sql, p) => (await db.query(sql, p)).rows[0];
  const country = await one(`select id from ${SCHEMA.countries} where code = $1`, [b.country_code]);
  if (!country) throw new Error(`country ${b.country_code} not found`);
  const regionIds = [];
  for (const slug of b.regions) { const r = await one(`select id from ${SCHEMA.regions} where slug = $1 and country_id = $2`, [slug, country.id]); if (!r) throw new Error(`region "${slug}" not found for ${b.country_code}`); regionIds.push(r.id); }
  const catIds = [];
  for (const slug of b.categories) { const r = await one(`select id from ${SCHEMA.categories} where slug = $1`, [slug]); if (!r) throw new Error(`category "${slug}" not found`); catIds.push(r.id); }

  const row = await one(
    `insert into ${SCHEMA.benefits}
      (title, slug, country_id, program_type, summary, audience, administering_agency, amount_description, payment_frequency,
       eligibility_summary, required_documents, processing_time, application_deadline, application_method, official_url, application_url,
       last_verified_at, review_interval_days, next_review_at, content, status, created_by)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20::jsonb,'draft',$21) returning id`,
    [b.title, b.slug, country.id, b.program_type, b.summary, b.audience, b.administering_agency, b.amount_description, b.payment_frequency,
     b.eligibility_summary, b.required_documents, b.processing_time, b.application_deadline, b.application_method, b.official_url, b.application_url,
     b.last_verified_at, b.review_interval_days, addDays(b.last_verified_at, b.review_interval_days), JSON.stringify(b.content), userId]);
  const id = row.id;
  for (const r of regionIds) await db.query(`insert into ${SCHEMA.benefitRegions} (benefit_id, region_id) values ($1,$2)`, [id, r]);
  for (const c of catIds) await db.query(`insert into ${SCHEMA.benefitCategories} (benefit_id, category_id) values ($1,$2)`, [id, c]);
  for (const [k, c] of rec.eligibility_conditions.entries()) await db.query(`insert into ${SCHEMA.conditions} (benefit_id, condition_type, condition_description, is_required, sort_order) values ($1,$2,$3,$4,$5)`, [id, c.condition_type, c.condition_description, c.is_required, k + 1]);
  for (const s of rec.application_steps) await db.query(`insert into ${SCHEMA.steps} (benefit_id, step_number, title, description, external_url) values ($1,$2,$3,$4,$5)`, [id, s.step_number, s.title, s.description, s.external_url]);
  for (const s of rec.sources) await db.query(`insert into ${SCHEMA.sources} (benefit_id, source_name, source_url, source_type, published_date, is_primary, checked_at) values ($1,$2,$3,$4,$5,$6,$7)`, [id, s.source_name, s.source_url, s.source_type, s.published_date, s.is_primary, `${s.checked_at}T12:00:00Z`]);
  return id;
}

/* ───────── 6. MAIN ───────── */
const [file, ...flags] = process.argv.slice(2);
if (!file) { console.error('usage: node import-benefits.mjs data.json [--commit] [--publish]'); process.exit(2); }
const commit = flags.includes('--commit'), publish = flags.includes('--publish');
let data = JSON.parse(fs.readFileSync(file, 'utf8')); if (!Array.isArray(data)) data = [data];

let db = null, existing = new Set();
if (commit) {
  if (!process.env.DATABASE_URL || !process.env.IMPORT_USER_ID) { console.error('Set DATABASE_URL and IMPORT_USER_ID for --commit'); process.exit(2); }
  const { default: pg } = await import('pg'); db = new pg.Client({ connectionString: process.env.DATABASE_URL }); await db.connect();
  existing = new Set((await db.query(`select slug from ${SCHEMA.benefits}`)).rows.map(r => r.slug));
}
let bad = 0, ok = 0;
for (const [i, rec] of data.entries()) {
  const errs = validate(rec, i, existing);
  const slug = rec.benefit?.slug ?? `#${i}`;
  if (errs.length) { bad++; console.error(`✗ ${slug}\n  - ${errs.join('\n  - ')}`); continue; }
  existing.add(slug);
  if (!commit) { ok++; console.log(`✓ ${slug}  (valid, next_review_at ${addDays(rec.benefit.last_verified_at, rec.benefit.review_interval_days)})`); continue; }
  try {
    await db.query('begin'); const id = await insertRecord(db, rec, process.env.IMPORT_USER_ID); await db.query('commit'); ok++; console.log(`✓ ${slug} inserted as draft (${id})`);
    if (publish) {
      try { await db.query(`update ${SCHEMA.benefits} set status='published' where id=$1`, [id]); console.log(`  ↳ published`); }
      catch (e) { console.error(`  ↳ publish blocked by DB: ${e.message}`); }
    }
  } catch (e) { await db.query('rollback'); bad++; console.error(`✗ ${slug}: ${e.message}`); }
}
if (db) await db.end();
console.log(`\n${ok} ok, ${bad} failed${commit ? '' : ' (dry run — nothing written)'}`);
process.exit(bad ? 1 : 0);
