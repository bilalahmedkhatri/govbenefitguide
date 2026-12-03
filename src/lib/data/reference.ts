import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import type { Category, Country, CountryWithRegions, Region } from "@/types/content";

export async function getCountries(): Promise<CountryWithRegions[]> {
  "use cache";
  cacheLife("days");
  cacheTag("countries");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("countries")
    .select("id, name, slug, code, flag_code, regions(count)")
    .eq("is_active", true)
    .order("name");

  if (error) throw error;
  return (data ?? []) as CountryWithRegions[];
}

export async function getCountryBySlug(slug: string): Promise<Country | null> {
  "use cache";
  cacheLife("days");
  cacheTag("countries");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("countries")
    .select("id, name, slug, code, flag_code")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  return (data as Country | null) ?? null;
}

export async function getRegionsByCountry(countryId: string): Promise<Region[]> {
  "use cache";
  cacheLife("days");
  cacheTag("regions");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("regions")
    .select("id, name, slug, region_type, code")
    .eq("country_id", countryId)
    .eq("is_active", true)
    .order("name");

  if (error) throw error;
  return (data ?? []) as Region[];
}

export async function getCategories(): Promise<Category[]> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .eq("is_active", true)
    .order("sort_order");

  if (error) throw error;
  return (data ?? []) as Category[];
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  "use cache";
  cacheLife("days");
  cacheTag("categories");

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, slug, description")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw error;
  return (data as Category | null) ?? null;
}
