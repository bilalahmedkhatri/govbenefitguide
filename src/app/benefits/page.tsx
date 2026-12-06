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
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-json-ld";
import ItemListJsonLd from "@/components/seo/item-list-json-ld";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCategories, getCountries } from "@/lib/data/reference";
import { pageMetadata } from "@/lib/seo";

// Filtered results are request-time; blocking is intentional (TRD: SSR).
export const instant = false;

export const metadata: Metadata = pageMetadata({
  title: "Browse Benefits",
  description:
    "Browse published government benefits and public support programs by country and category, with links to official government sources.",
  path: "/benefits",
});

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function BenefitsPage({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const countrySlug = first(params.country) || undefined;
  const categorySlug = first(params.category) || undefined;

  const [countries, categories, benefits] = await Promise.all([
    getCountries(),
    getCategories(),
    getPublishedBenefits({ countrySlug, categorySlug }),
  ]);

  return (
    <Container sx={{ py: 6 }}>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Benefits" }]} />
      <ItemListJsonLd
        name="Published benefits"
        items={benefits.map((benefit) => ({
          name: benefit.title,
          path: `/benefit/${benefit.slug}`,
        }))}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Benefits" }]} />

      <Typography variant="h1" component="h1" gutterBottom>
        Browse benefits
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mb: 4 }}>
        Published programs across the United States, Canada, the United Kingdom,
        and Australia. Filter by country or category; every listing links to its
        official government source.
      </Typography>

      <Box sx={{ mb: 3 }}>
        <BenefitFilters countries={countries} categories={categories} />
      </Box>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {benefits.length} published {benefits.length === 1 ? "program" : "programs"}
      </Typography>

      {benefits.length ? (
        <Grid container spacing={3}>
          {benefits.map((benefit) => (
            <Grid key={benefit.id} size={{ xs: 12, md: 4 }}>
              <BenefitCard benefit={benefit} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <EmptyState message="No published programs match these filters yet. New programs appear here after editorial verification against an official source." />
      )}
    </Container>
  );
}
