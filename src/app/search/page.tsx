import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { connection } from "next/server";
import BenefitCard from "@/components/benefits/benefit-card";
import EmptyState from "@/components/benefits/empty-state";
import BenefitFilters from "@/components/filters/benefit-filters";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCategories, getCountries } from "@/lib/data/reference";
import { pageMetadata } from "@/lib/seo";

// Search results are request-time; blocking is intentional (TRD: SSR).
export const instant = false;

export const metadata: Metadata = pageMetadata({
  title: "Search Benefits",
  description:
    "Search published government benefits and public support programs across the United States, Canada, the United Kingdom, and Australia.",
  path: "/search",
  noindex: true,
});

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function SearchPage({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const searchTerm = first(params.q)?.trim() || undefined;
  const countrySlug = first(params.country) || undefined;
  const categorySlug = first(params.category) || undefined;

  const [countries, categories, benefits] = await Promise.all([
    getCountries(),
    getCategories(),
    getPublishedBenefits({ countrySlug, categorySlug, searchTerm }),
  ]);

  return (
    <Container sx={{ py: 6 }}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Search" }]} />

      <Typography variant="h1" component="h1" gutterBottom>
        Search benefits
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mb: 4 }}>
        Search published programs by name or description, then narrow the results
        by country and category. Every listing links to its official government
        source.
      </Typography>

      <Box sx={{ mb: 3 }}>
        <BenefitFilters
          countries={countries}
          categories={categories}
          basePath="/search"
          withSearch
        />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {benefits.length} published {benefits.length === 1 ? "program" : "programs"}
        {searchTerm ? ` matching “${searchTerm}”` : ""}
      </Typography>

      {benefits.length ? (
        <Grid container spacing={3}>
          {benefits.map((benefit) => (
            <Grid key={benefit.id} size={{ xs: 12, md: 6 }}>
              <BenefitCard benefit={benefit} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EmptyState message="No published programs match this search yet. Try a shorter phrase, remove a filter, or browse by country and category." />
      )}
    </Container>
  );
}
