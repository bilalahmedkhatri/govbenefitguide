import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import BenefitCard from "@/components/benefits/benefit-card";
import CategoryArt from "@/components/media/category-art";
import CountryFlag from "@/components/media/country-flag";
import HeroArt from "@/components/media/hero-art";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCategories, getCountries } from "@/lib/data/reference";
import { FINDER_NEEDS } from "@/lib/finder-needs";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

const SITUATION_NEEDS = [
  "employment-unemployment",
  "family-childcare",
  "housing-rental",
  "food-nutrition",
  "healthcare-medical",
];

export const metadata = pageMetadata({
  title: "Government Benefits Directory",
  description:
    "Browse official benefit programs, grants, and public support services across the United States, Canada, the United Kingdom, and Australia. Every listing links to its official government source.",
  path: "/",
  imageTitle: "Government benefits and public support, in one place",
});

export default async function Home() {
  const [countries, categories, benefits] = await Promise.all([
    getCountries(),
    getCategories(),
    getPublishedBenefits(),
  ]);

  const programsByCountry = new Map<string, number>();
  const programsByCategory = new Map<string, number>();
  for (const benefit of benefits) {
    programsByCountry.set(
      benefit.country.slug,
      (programsByCountry.get(benefit.country.slug) ?? 0) + 1,
    );
    for (const entry of benefit.categories) {
      programsByCategory.set(
        entry.category.slug,
        (programsByCategory.get(entry.category.slug) ?? 0) + 1,
      );
    }
  }

  const regionCount = countries.reduce(
    (total, country) => total + (country.regions[0]?.count ?? 0),
    0,
  );
  const latest = benefits.slice(0, 6);

  const situationNeeds = SITUATION_NEEDS.flatMap((value) => {
    const need = FINDER_NEEDS.find((entry) => entry.value === value);
    return need ? [need] : [];
  });

  const featuredByCountry = countries.map((country) => ({
    country,
    items: benefits.filter((benefit) => benefit.country.slug === country.slug).slice(0, 3),
  }));

  return (
    <Container sx={{ py: { xs: 6, md: 8 } }}>
      <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center">
        <Grid size={{ xs: 12, md: 6 }}>
          <Typography variant="h1" component="h1" gutterBottom>
            Government benefits and public support, in one place
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3, maxWidth: 560 }}>
            Browse official benefit programs, grants, concessions, and public
            services across four countries. Every listing links to its official
            government source and shows when it was last verified.
          </Typography>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <Button variant="contained" size="large" href="/benefits">
              Browse all programs
            </Button>
            <Button variant="outlined" size="large" href="/finder">
              Find benefits for your situation
            </Button>
          </Stack>
          <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 2 }}>
            Independent directory. Not a government agency. We never ask for
            Social Security, National Insurance, or bank details.
          </Typography>
        </Grid>
        <Grid size={{ xs: 12, md: 6 }}>
          <HeroArt />
        </Grid>
      </Grid>

      <Box
        component="section"
        aria-labelledby="situations-heading"
        sx={{
          mt: { xs: 4, md: 5 },
          pt: 3,
          borderTop: 1,
          borderColor: "divider",
        }}
      >
        <Typography
          id="situations-heading"
          variant="overline"
          color="text.secondary"
          component="h2"
        >
          Common situations
        </Typography>
        <Stack direction="row" spacing={3} useFlexGap sx={{ flexWrap: "wrap", rowGap: 1 }}>
          {situationNeeds.map((need) => (
            <Link key={need.value} href={`/finder?need=${need.value}`} style={{ color: "inherit" }}>
              <Typography
                variant="body2"
                sx={{
                  color: "primary.main",
                  "&:hover": { textDecoration: "underline" },
                }}
              >
                {need.label}
              </Typography>
            </Link>
          ))}
        </Stack>
      </Box>

      <Grid container spacing={3} sx={{ mt: { xs: 6, md: 8 } }}>
        {[
          { value: countries.length, label: "Countries covered" },
          { value: regionCount, label: "Regions and states" },
          { value: categories.length, label: "Benefit categories" },
          { value: benefits.length, label: "Published programs" },
        ].map((stat) => (
          <Grid key={stat.label} size={{ xs: 6, md: 3 }}>
            <Box sx={{ borderTop: 3, borderColor: "primary.main", pt: 2 }}>
              <Typography variant="h2" component="p">
                {stat.value}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {stat.label}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box component="section" sx={{ mt: { xs: 8, md: 10 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "baseline" }}
          spacing={1}
          sx={{ mb: 3 }}
        >
          <Typography variant="h2" component="h2">
            Browse by country
          </Typography>
          <Link href="/benefits" style={{ color: "inherit" }}>
            <Typography variant="body2" color="primary">
              Compare all programs
            </Typography>
          </Link>
        </Stack>
        <Grid container spacing={3}>
          {countries.map((country) => (
            <Grid key={country.slug} size={{ xs: 12, sm: 6, md: 3 }}>
              <Link
                href={`/country/${country.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
              >
                <Card variant="outlined" sx={{ height: "100%" }}>
                  <CardContent>
                    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1 }}>
                      <CountryFlag code={country.flag_code} name={country.name} width={36} />
                      <Typography variant="h3" component="h3">
                        {country.name}
                      </Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">
                      {programsByCountry.get(country.slug) ?? 0} programs ·{" "}
                      {country.regions[0]?.count ?? 0} regions
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box component="section" sx={{ mt: { xs: 8, md: 10 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ sm: "baseline" }}
          spacing={1}
          sx={{ mb: 3 }}
        >
          <Typography variant="h2" component="h2">
            Browse by category
          </Typography>
          <Link href="/categories" style={{ color: "inherit" }}>
            <Typography variant="body2" color="primary">
              View all categories
            </Typography>
          </Link>
        </Stack>
        <Grid container spacing={2}>
          {categories.map((category) => (
            <Grid key={category.id} size={{ xs: 6, sm: 4, md: 3 }}>
              <Link
                href={`/categories/${category.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
              >
                <Card variant="outlined" sx={{ height: "100%" }}>
                  <CategoryArt slug={category.slug} height={96} />
                  <CardContent sx={{ py: 1.5 }}>
                    <Typography variant="subtitle2" component="h3">
                      {category.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {programsByCategory.get(category.slug) ?? 0} published
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>

      {latest.length > 0 && (
        <Box component="section" sx={{ mt: { xs: 8, md: 10 } }}>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems={{ sm: "baseline" }}
            spacing={1}
            sx={{ mb: 3 }}
          >
            <Typography variant="h2" component="h2">
              Recently added programs
            </Typography>
            <Link href="/benefits" style={{ color: "inherit" }}>
              <Typography variant="body2" color="primary">
                Browse all {benefits.length} programs
              </Typography>
            </Link>
          </Stack>
          <Grid container spacing={3}>
            {latest.map((benefit) => (
              <Grid key={benefit.id} size={{ xs: 12, md: 4 }}>
                <BenefitCard benefit={benefit} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {featuredByCountry.some((group) => group.items.length > 0) && (
        <Box component="section" sx={{ mt: { xs: 8, md: 10 } }}>
          <Typography variant="h2" component="h2">
            Featured programs by country
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
            A selection of published programs in each country, newest first.
          </Typography>
          <Grid container spacing={3}>
            {featuredByCountry.map(({ country, items }) =>
              items.length > 0 ? (
                <Grid key={country.slug} size={{ xs: 12, md: 6 }}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent>
                      <Stack direction="row" spacing={1.5} alignItems="center">
                        <CountryFlag code={country.flag_code} name={country.name} width={38} />
                        <Box>
                          <Typography variant="h3" component="h3">
                            {country.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary" component="p">
                            {programsByCountry.get(country.slug) ?? 0} published programs ·{" "}
                            {country.regions[0]?.count ?? 0} regions
                          </Typography>
                        </Box>
                      </Stack>

                      <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, mt: 2 }}>
                        {items.map((benefit) => (
                          <Box
                            component="li"
                            key={benefit.id}
                            sx={{ py: 1.5, borderTop: 1, borderColor: "divider" }}
                          >
                            <Link
                              href={`/benefit/${benefit.slug}`}
                              style={{ textDecoration: "none", color: "inherit" }}
                            >
                              <Typography variant="body1" sx={{ fontWeight: 600 }}>
                                {benefit.title}
                              </Typography>
                              {benefit.summary && (
                                <Typography variant="body2" color="text.secondary">
                                  {benefit.summary}
                                </Typography>
                              )}
                              <Typography variant="caption" color="text.secondary" component="p">
                                {benefit.categories[0]?.category.name ?? benefit.program_type}
                                {formatDate(benefit.last_verified_at)
                                  ? ` · Last verified ${formatDate(benefit.last_verified_at)}`
                                  : ""}
                              </Typography>
                            </Link>
                          </Box>
                        ))}
                      </Box>

                      <Link href={`/country/${country.slug}`} style={{ color: "inherit" }}>
                        <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
                          All {country.name} programs
                        </Typography>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              ) : null,
            )}
          </Grid>
        </Box>
      )}

      <Box component="section" sx={{ mt: { xs: 8, md: 10 } }}>
        <Typography variant="h2" component="h2" gutterBottom>
          How this directory works
        </Typography>
        <Grid container spacing={3}>
          {[
            {
              title: "Find a program",
              body: "Browse by country or category, or use the benefit finder to describe what you need help with.",
            },
            {
              title: "Verify the official source",
              body: "Every listing names the administering agency and links to the official page, with the date it was last verified.",
            },
            {
              title: "Apply through the agency",
              body: "Applications are handled only by the official service. We do not decide eligibility or accept payments.",
            },
          ].map((step, index) => (
            <Grid key={step.title} size={{ xs: 12, md: 4 }}>
              <Box sx={{ borderTop: 1, borderColor: "divider", pt: 2 }}>
                <Typography variant="overline" color="text.secondary">
                  Step {index + 1}
                </Typography>
                <Typography variant="h3" component="h3" gutterBottom>
                  {step.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {step.body}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Paper
          variant="outlined"
          sx={{
            mt: 4,
            p: { xs: 2.5, md: 3 },
            borderRadius: 2,
            bgcolor: "rgba(15, 76, 92, 0.04)",
            borderColor: "rgba(15, 76, 92, 0.2)",
          }}
        >
          <Typography variant="h3" component="h3" gutterBottom>
            Independent directory, official sources
          </Typography>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ maxWidth: "85ch", "& a": { color: "primary.main" } }}
          >
            Gov Benefit Guide is not a government agency and has no affiliation with
            any government. A program is published only after an editor checks it
            against an official government source and records the date it was last
            verified. We do not decide eligibility, set payment amounts, or review
            applications. <Link href="/editorial-policy">Read the editorial policy</Link>{" "}
            or <Link href="/finder">describe your situation in the benefit finder</Link>.
          </Typography>
        </Paper>
      </Box>

      <Box
        component="section"
        sx={{
          mt: { xs: 8, md: 10 },
          p: { xs: 3, md: 5 },
          borderRadius: 2,
          bgcolor: "#e7f0ef",
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid size={{ xs: 12, md: 8 }}>
            <Typography variant="h2" component="h2" gutterBottom>
              Not sure which program applies?
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Describe your situation and we will show the published programs that
              relate to it, with their official sources. It takes one minute and
              does not require an account.
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <Button variant="contained" size="large" href="/finder" fullWidth>
              Open the benefit finder
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
