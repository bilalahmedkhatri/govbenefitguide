import type { MetadataRoute } from "next";
import { getPublishedBenefitEntries } from "@/lib/data/benefits";
import { getCategories, getCountries } from "@/lib/data/reference";
import { SITE_URL } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [countries, categories, benefits] = await Promise.all([
    getCountries(),
    getCategories(),
    getPublishedBenefitEntries(),
  ]);

  const base = SITE_URL;

  return [
    { url: base, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/benefits`, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/finder`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/categories`, changeFrequency: "weekly", priority: 0.8 },
    ...countries.map((country) => ({
      url: `${base}/country/${country.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...categories.map((category) => ({
      url: `${base}/categories/${category.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...benefits.map((benefit) => ({
      url: `${base}/benefit/${benefit.slug}`,
      lastModified: benefit.lastVerifiedAt ? new Date(benefit.lastVerifiedAt) : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...["guides", "about", "editorial-policy", "corrections-policy", "contact", "privacy", "terms", "disclaimer", "accessibility"].map(
      (slug) => ({
        url: `${base}/${slug}`,
        changeFrequency: "yearly" as const,
        priority: 0.3,
      }),
    ),
  ];
}
