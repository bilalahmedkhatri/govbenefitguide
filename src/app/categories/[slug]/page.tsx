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
import {
  getCategories,
  getCategoryBySlug,
  getCountries,
} from "@/lib/data/reference";
import { pageMetadata } from "@/lib/seo";

type Props = PageProps<"/categories/[slug]">;

export async function generateStaticParams() {
  const categories = await getCategories();
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return {};

  const path = `/categories/${category.slug}`;
  const title = `${category.name} Programs`;
  const description =
    category.description ??
    `Government ${category.name.toLowerCase()} programs in the United States, Canada, the United Kingdom, and Australia.`;

  return pageMetadata({
    title,
    description,
    path,
    imageTitle: `${category.name} programs`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const [benefits, countries] = await Promise.all([
    getPublishedBenefits({ categorySlug: category.slug }),
    getCountries(),
  ]);

  const counts = new Map<string, number>();
  for (const benefit of benefits) {
    counts.set(benefit.country.slug, (counts.get(benefit.country.slug) ?? 0) + 1);
  }

  return (
    <Container sx={{ py: { xs: 4, md: 5 } }}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: category.name },
        ]}
      />
      <ItemListJsonLd
        name={`Published ${category.name.toLowerCase()} programs`}
        items={benefits.map((benefit) => ({
          name: benefit.title,
          path: `/benefit/${benefit.slug}`,
        }))}
      />
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Categories", href: "/categories" },
          { label: category.name },
        ]}
      />

      <Paper
        component="section"
        variant="outlined"
        sx={{ p: { xs: 3, md: 4 }, borderRadius: 2.5 }}
      >
        <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h1" component="h1" gutterBottom>
              {category.name}
            </Typography>
            {category.description && (
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "60ch" }}>
                {category.description}
              </Typography>
            )}

            <Box sx={{ mt: 3 }}>
              <MetricTiles
                items={[
                  { value: benefits.length, label: "published programs" },
                  { value: counts.size, label: "countries with listings" },
                  { value: countries.length, label: "countries covered" },
                ]}
              />
            </Box>

            <Stack direction="row" spacing={2.5} sx={{ mt: 3, flexWrap: "wrap", rowGap: 1 }}>
              <MuiLink href="#programs" underline="hover">
                <Typography variant="body2" component="span">
                  Published programs
                </Typography>
              </MuiLink>
              <MuiLink href="#countries" underline="hover">
                <Typography variant="body2" component="span">
                  Browse by country
                </Typography>
              </MuiLink>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <CategoryArt slug={category.slug} height={200} iconSize={64} />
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
          <EmptyState message="No programs in this category have been published yet. Listings are added after editorial verification against an official source." />
        )}
      </Box>

      <Box component="section" id="countries" sx={{ mt: 5, scrollMarginTop: 96 }}>
        <Typography variant="h2" component="h2" gutterBottom>
          Browse by country
        </Typography>
        <Grid container spacing={2}>
          {countries.map((country) => (
            <Grid key={country.id} size={{ xs: 12, sm: 6, md: 3 }}>
              <Link
                href={`/country/${country.slug}`}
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
                  <CountryFlag code={country.flag_code} name={country.name} width={40} />
                  <Box>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {country.name}
                    </Typography>
                    <Typography variant="caption" color="text.secondary" component="p">
                      {counts.get(country.slug) ?? 0} published{" "}
                      {(counts.get(country.slug) ?? 0) === 1 ? "program" : "programs"}
                    </Typography>
                  </Box>
                </Paper>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}
