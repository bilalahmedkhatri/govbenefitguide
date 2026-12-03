import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import { connection } from "next/server";
import BenefitCard from "@/components/benefits/benefit-card";
import EmptyState from "@/components/benefits/empty-state";
import FinderForm from "@/components/finder/finder-form";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCountries } from "@/lib/data/reference";
import { finderNeedLabel } from "@/lib/finder-needs";
import { pageMetadata } from "@/lib/seo";

// Results depend on search parameters; blocking is intentional (TRD: SSR).
export const instant = false;

export const metadata: Metadata = pageMetadata({
  title: "Benefit Finder",
  description:
    "Describe what you need help with and see published government programs that may be relevant in the United States, Canada, the United Kingdom, and Australia.",
  path: "/finder",
});

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function FinderPage({ searchParams }: Props) {
  await connection();

  const params = await searchParams;
  const countrySlug = first(params.country) || undefined;
  const need = first(params.need) || undefined;

  const [countries, benefits] = await Promise.all([
    getCountries(),
    getPublishedBenefits({ countrySlug, categorySlug: need }),
  ]);

  const country = countries.find((item) => item.slug === countrySlug);
  const needLabel = finderNeedLabel(need);
  const heading = country
    ? needLabel
      ? `Programs for “${needLabel.toLowerCase()}” in ${country.name}`
      : `Programs in ${country.name}`
    : needLabel
      ? `Programs for “${needLabel.toLowerCase()}”`
      : "All published programs";

  return (
    <Container sx={{ py: 6 }}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Benefit finder" }]} />

      <Typography variant="h1" component="h1" gutterBottom>
        Benefit finder
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 760, mb: 3 }}>
        Tell us where you are and what you need help with, and we will show the
        published programs that relate to it. This is a starting point for your
        own research, not an eligibility check.
      </Typography>

      <Box sx={{ mb: 4 }}>
        <FinderForm countries={countries} />
      </Box>

      <Box
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 1,
          p: 2,
          mb: 4,
          bgcolor: "background.paper",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          <strong>This is not an eligibility decision.</strong> Programs are
          listed because they match the topic you selected. Only the administering
          agency can confirm whether you qualify, and the official source on each
          page is the authority.
        </Typography>
      </Box>

      <Typography variant="h2" component="h2" gutterBottom>
        {heading}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {benefits.length} published {benefits.length === 1 ? "program" : "programs"}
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
        <EmptyState message="No published programs match this selection yet. Try another topic or choose all countries." />
      )}
    </Container>
  );
}
