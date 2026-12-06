import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { BenefitDetail, BenefitListItem } from "@/types/content";

const LIST_FIELDS = `
  id, title, slug, summary, program_type, published_at, last_verified_at,
  administering_agency, amount_description,
  country:countries(name, slug),
  categories:benefit_categories(category:categories(name, slug)),
  regions:benefit_regions(region:regions(name, slug))
`;

const DETAIL_FIELDS = `
  content, eligibility_summary, application_method, application_url, official_url,
  sources(id, source_name, source_url, source_type, is_primary, checked_at),
  eligibility_conditions(condition_type, condition_description, is_required),
  application_steps(step_number, title, description, external_url)
`;

export async function getPublishedBenefitEntries(): Promise<
  Array<{ slug: string; lastVerifiedAt: string | null }>
> {
  "use cache";
  cacheLife("hours");
  cacheTag("benefits");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("benefits")
    .select("slug, last_verified_at")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false });

  if (error) throw error;
  return (data ?? []).map((row) => ({
    slug: row.slug as string,
    lastVerifiedAt: (row.last_verified_at as string | null) ?? null,
  }));
}

type BenefitFilters = {
  countrySlug?: string;
  categorySlug?: string;
  searchTerm?: string;
};

export async function getPublishedBenefits({
  countrySlug,
  categorySlug,
  searchTerm,
}: BenefitFilters = {}): Promise<BenefitListItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("benefits");

  const supabase = createPublicClient();

  let countryId: string | null = null;
  if (countrySlug) {
    const { data, error } = await supabase
      .from("countries")
      .select("id")
      .eq("slug", countrySlug)
      .eq("is_active", true)
      .maybeSingle();
    if (error) throw error;
    if (!data) return [];
    countryId = data.id;
  }

  let benefitIds: string[] | null = null;
  if (categorySlug) {
    const { data: category, error: categoryError } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", categorySlug)
      .maybeSingle();
    if (categoryError) throw categoryError;
    if (!category) return [];

    const { data: links, error: linkError } = await supabase
      .from("benefit_categories")
      .select("benefit_id")
      .eq("category_id", category.id);
    if (linkError) throw linkError;
    benefitIds = (links ?? []).map((link) => link.benefit_id as string);
    if (!benefitIds.length) return [];
  }

  let query = supabase
    .from("benefits")
    .select(LIST_FIELDS)
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(60);

  if (countryId) query = query.eq("country_id", countryId);
  if (benefitIds) query = query.in("id", benefitIds);

  if (searchTerm) {
    // Commas break the PostgREST `or` syntax; `%` is a harmless wildcard.
    const term = searchTerm.replace(/[,()]/g, " ").trim().slice(0, 100);
    if (term) {
      query = query.or(`title.ilike.%${term}%,summary.ilike.%${term}%`);
    }
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data ?? []) as unknown as BenefitListItem[];
}

export async function getBenefitBySlug(slug: string): Promise<BenefitDetail | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("benefits", `benefit:${slug}`);

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("benefits")
    .select(`${LIST_FIELDS}, ${DETAIL_FIELDS}`)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  const benefit = data as unknown as BenefitDetail;
  benefit.application_steps = [...benefit.application_steps].sort(
    (a, b) => a.step_number - b.step_number,
  );
  return benefit;
}

export async function getRelatedBenefits(
  benefitId: string,
  categorySlugs: string[],
): Promise<BenefitListItem[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("benefits");

  if (!categorySlugs.length) return [];

  const supabase = createPublicClient();
  const { data: categories, error: categoryError } = await supabase
    .from("categories")
    .select("id")
    .in("slug", categorySlugs);
  if (categoryError) throw categoryError;
  if (!categories?.length) return [];

  const { data: links, error: linkError } = await supabase
    .from("benefit_categories")
    .select("benefit_id")
    .in("category_id", categories.map((category) => category.id));
  if (linkError) throw linkError;

  const ids = [...new Set((links ?? []).map((link) => link.benefit_id as string))].filter(
    (id) => id !== benefitId,
  );
  if (!ids.length) return [];

  const { data, error } = await supabase
    .from("benefits")
    .select(LIST_FIELDS)
    .eq("status", "published")
    .in("id", ids)
    .order("published_at", { ascending: false, nullsFirst: false })
    .limit(3);

  if (error) throw error;
  return (data ?? []) as unknown as BenefitListItem[];
}
