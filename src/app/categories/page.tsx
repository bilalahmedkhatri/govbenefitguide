import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import MuiLink from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import MetricTiles from "@/components/layout/metric-tiles";
import CategoryArt from "@/components/media/category-art";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-json-ld";
import ItemListJsonLd from "@/components/seo/item-list-json-ld";
import { getPublishedBenefits } from "@/lib/data/benefits";
import { getCategories } from "@/lib/data/reference";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Benefit Categories",
  description:
    "Browse government benefit categories, including cash assistance, housing, healthcare, education, disability support, and business grants.",
  path: "/categories",
});

export default async function CategoriesPage() {
  const [categories, benefits] = await Promise.all([
    getCategories(),
    getPublishedBenefits(),
  ]);

  const counts = new Map<string, number>();
  for (const benefit of benefits) {
    for (const entry of benefit.categories) {
      counts.set(entry.category.slug, (counts.get(entry.category.slug) ?? 0) + 1);
    }
  }

  return (
    <Container sx={{ py: { xs: 4, md: 5 } }}>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: "Categories" }]} />
      <ItemListJsonLd
        name="Benefit categories"
        items={categories.map((category) => ({
          name: category.name,
          path: `/categories/${category.slug}`,
        }))}
      />
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Categories" }]} />

      <Paper variant="outlined" sx={{ p: { xs: 3, md: 4 }, borderRadius: 2.5 }}>
        <Grid container spacing={{ xs: 3, md: 5 }} alignItems="center">
          <Grid size={{ xs: 12, md: 7 }}>
            <Typography variant="h1" component="h1" gutterBottom>
              Benefit categories
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "60ch" }}>
              Government support is organized into the categories below. Each
              category groups programs from all four countries and links to official
              government sources.
            </Typography>

            <Box sx={{ mt: 3 }}>
              <MetricTiles
                items={[
                  { value: categories.length, label: "categories" },
                  { value: benefits.length, label: "published programs" },
                ]}
              />
            </Box>

            <Box sx={{ mt: 3 }}>
              <Typography variant="overline" color="text.secondary" component="p">
                Jump to a category
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", columnGap: 2.5, rowGap: 1 }}>
                {categories.map((category) => (
                  <MuiLink key={category.id} href={`#category-${category.slug}`} underline="hover">
                    <Typography variant="body2" component="span" color="text.secondary">
                      {category.name}
                      {counts.get(category.slug) ? ` (${counts.get(category.slug)})` : ""}
                    </Typography>
                  </MuiLink>
                ))}
              </Box>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 5 }}>
            <Grid container spacing={1.5} aria-hidden>
              {categories.slice(0, 4).map((category) => (
                <Grid key={category.id} size={6}>
                  <CategoryArt slug={category.slug} height={104} iconSize={40} />
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>
      </Paper>

      <Grid container spacing={3} sx={{ mt: 3 }}>
        {categories.map((category) => (
          <Grid key={category.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Box id={`category-${category.slug}`} sx={{ scrollMarginTop: 96, height: "100%" }}>
              <Link
                href={`/categories/${category.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
              >
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    transition: "border-color 150ms ease, box-shadow 150ms ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      boxShadow: "0 2px 12px rgba(15, 76, 92, 0.12)",
                    },
                  }}
                >
                  <CategoryArt slug={category.slug} height={124} />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h3" component="h2" gutterBottom>
                      {category.name}
                    </Typography>
                    {category.description && (
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                        {category.description}
                      </Typography>
                    )}
                    <Typography variant="caption" color="text.secondary" component="p">
                      {counts.get(category.slug) ?? 0} published{" "}
                      {(counts.get(category.slug) ?? 0) === 1 ? "program" : "programs"}
                    </Typography>
                  </CardContent>
                </Card>
              </Link>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
