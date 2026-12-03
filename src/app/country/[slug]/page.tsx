import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BenefitCard from "@/components/benefits/benefit-card";
import EmptyState from "@/components/benefits/empty-state";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import MetricTiles from "@/components/layout/metric-tiles";
import CategoryArt from "@/components/media/category-art";
import CountryFlag from "@/components/media/country-flag";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-json-ld";
import ItemListJsonLd from "@/components/seo/item-list-json-ld";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCountryBySlug, getCountries, getRegionsByCountry } from "@/lib/data/reference";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/country/[slug]">;

export async function generateStaticParams() {
  const countries = await getCountries();
  return countries.map((country) => ({ slug: country.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);
  if (!country) return {};

  const path = `/country/${country.slug}`;
  const title = `${country.name} Benefits and Public Support Programs`;
  const description = `Browse government benefits, grants, and public support programs in ${country.name}, with eligibility guidance and links to official government sources.`;

  return pageMetadata({
    title,
    description,
    path,
    imageTitle: `${country.name} benefits and public support programs`,
  });
}

export default async function CountryPage({ params }: Props) {
  const { slug } = await params;
  const country = await getCountryBySlug(slug);
  if (!country) notFound();

  const [regions, benefits] = await Promise.all([
    getRegionsByCountry(country.id),
    getPublishedBenefits({ countrySlug: country.slug }),
  ]);

  const categories = [
    ...new Map(
      benefits
        .flatMap((benefit) => benefit.categories)
        .map((entry) => [entry.category.slug, entry.category]),
    ).values(),
  ];

  return (
    <Container sx={{ py: { xs: 4, md: 5 } }}>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: country.name }]} />
      <ItemListJsonLd
        name={`Published programs in ${country.name}`}
        items={benefits.map((benefit) => ({
          name: benefit.title,
          path: `/benefit/${benefit.slug}`,
        }))}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: country.name }]} />

      <Paper
        component="section"
        variant="outlined"
        sx={{ p: { xs: 3, md: 4 }, borderRadius: 2.5 }}
      >
        <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h1" component="h1" gutterBottom>
              {country.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "60ch" }}>
              Government benefits, grants, and public support programs available in{" "}
              {country.name}. Each published program is linked to its official
              government source and shows the date it was last verified.
            </Typography>

            <Box sx={{ mt: 3 }}>
              <MetricTiles
                items={[
                  { value: benefits.length, label: "published programs" },
                  { value: categories.length, label: "categories" },
                  { value: regions.length, label: "regions" },
                ]}
              />
            </Box>

            <Stack direction="row" spacing={2.5} sx={{ mt: 3, flexWrap: "wrap", rowGap: 1 }}>
              <MuiLink href="#programs" underline="hover">
                <Typography variant="body2" component="span">
                  Published programs
                </Typography>
              </MuiLink>
              {categories.length > 0 && (
                <MuiLink href="#categories" underline="hover">
                  <Typography variant="body2" component="span">
                    Categories
                  </Typography>
                </MuiLink>
              )}
              <MuiLink href="#regions" underline="hover">
                <Typography variant="body2" component="span">
                  Regions covered
                </Typography>
              </MuiLink>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 2,
                bgcolor: "background.default",
                p: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <CountryFlag code={country.flag_code} name={country.name} width={132} />
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: "center" }}>
                {regions.length} regions recorded for {country.name}. Listings name
                the regions they apply to where the official source does.
              </Typography>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      <Box component="section" id="programs" sx={{ mt: 5, scrollMarginTop: 96 }}>
        <Typography variant="h2" component="h2" gutterBottom>
          Published programs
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
          <EmptyState
            message={`No programs for ${country.name} have been published yet. Listings are added only after editorial verification against an official source.`}
          />
        )}
      </Box>

      {categories.length > 0 && (
        <Box component="section" id="categories" sx={{ mt: 5, scrollMarginTop: 96 }}>
          <Typography variant="h2" component="h2" gutterBottom>
            Categories
          </Typography>
          <Grid container spacing={2}>
            {categories.map((category) => (
              <Grid key={category.slug} size={{ xs: 12, sm: 6, md: 3 }}>
                <Link
                  href={`/categories/${category.slug}`}
                  style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
                >
                  <Paper
                    variant="outlined"
                    sx={{
                      p: 2,
                      height: "100%",
                      borderRadius: 2,
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      transition: "border-color 150ms ease, box-shadow 150ms ease",
                      "&:hover": {
                        borderColor: "primary.main",
                        boxShadow: "0 2px 10px rgba(15, 76, 92, 0.10)",
                      },
                    }}
                  >
                    <Box sx={{ width: 48, flexShrink: 0 }}>
                      <CategoryArt slug={category.slug} height={48} iconSize={24} />
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {category.name}
                    </Typography>
                  </Paper>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      <Box component="section" id="regions" sx={{ mt: 5, scrollMarginTop: 96 }}>
        <Typography variant="h2" component="h2" gutterBottom>
          Regions covered
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {regions.length} regions are recorded for {country.name}. Listings name
          the regions they apply to where the official source does.
        </Typography>
        <Grid container spacing={1.5}>
          {regions.map((region) => (
            <Grid key={region.id} size={{ xs: 6, sm: 4, md: 3 }}>
              <Paper
                variant="outlined"
                sx={{
                  px: 2,
                  py: 1.5,
                  height: "100%",
                  borderRadius: 1.5,
                  "&:hover": { borderColor: "primary.main" },
                  transition: "border-color 150ms ease",
                }}
              >
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {region.name}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  component="p"
                  sx={{ textTransform: "capitalize" }}
                >
                  {region.region_type}
                  {region.code ? ` · ${region.code}` : ""}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
