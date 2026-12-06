import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import BenefitCard from "@/components/benefits/benefit-card";
import ProgramArt from "@/components/benefits/program-art";
import TiptapContent, { type TiptapNode } from "@/components/content/tiptap-content";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-json-ld";
import JsonLd from "@/components/seo/json-ld";
import {
  getBenefitBySlug,
  getPublishedBenefitEntries,
  getRelatedBenefits,
} from "@/lib/data/benefits";
import { formatDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

type Props = PageProps<"/benefit/[slug]">;

const programTypeLabels: Record<string, string> = {
  benefit: "Benefit",
  grant: "Grant",
  discount: "Discount or concession",
  service: "Public service",
};

// Prerender every published benefit; unknown slugs hit notFound() below.
export async function generateStaticParams() {
  const benefits = await getPublishedBenefitEntries();
  return benefits.map((benefit) => ({ slug: benefit.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const benefit = await getBenefitBySlug(slug);
  if (!benefit) return {};

  const path = `/benefit/${benefit.slug}`;
  const title = `${benefit.title} — ${benefit.country.name}`;
  const description =
    benefit.summary?.slice(0, 155) ??
    `Official information and application details for ${benefit.title} in ${benefit.country.name}.`;

  return pageMetadata({ title, description, path, type: "article" });
}

export default async function BenefitPage({ params }: Props) {
  const { slug } = await params;
  const benefit = await getBenefitBySlug(slug);
  if (!benefit) notFound();

  const related = await getRelatedBenefits(
    benefit.id,
    benefit.categories.map((entry) => entry.category.slug),
  );

  const verified = formatDate(benefit.last_verified_at);
  const published = formatDate(benefit.published_at);
  const regions = benefit.regions.map((entry) => entry.region.name).join(", ");

  return (
    <Container sx={{ py: 6 }}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: benefit.country.name, path: `/country/${benefit.country.slug}` },
          { name: benefit.title },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": `${absoluteUrl(`/benefit/${benefit.slug}`)}#webpage`,
          url: absoluteUrl(`/benefit/${benefit.slug}`),
          name: benefit.title,
          description: benefit.summary ?? undefined,
          datePublished: benefit.published_at ?? undefined,
          dateModified: benefit.last_verified_at ?? undefined,
          inLanguage: "en",
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
          mainEntity: {
            "@type": "GovernmentService",
            name: benefit.title,
            description: benefit.summary ?? undefined,
            serviceType: benefit.program_type,
            areaServed: { "@type": "Country", name: benefit.country.name },
            ...(benefit.administering_agency
              ? {
                  provider: {
                    "@type": "GovernmentOrganization",
                    name: benefit.administering_agency,
                  },
                }
              : {}),
            ...(benefit.official_url ? { url: benefit.official_url } : {}),
          },
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: benefit.country.name, href: `/country/${benefit.country.slug}` },
          { label: benefit.title },
        ]}
      />

      <Typography variant="h1" component="h1" gutterBottom>
        {benefit.title}
      </Typography>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {benefit.country.name}
        {regions ? ` · ${regions} only` : ""}
        {" · "}
        {programTypeLabels[benefit.program_type] ?? benefit.program_type}
        {verified ? ` · Last verified ${verified}` : ""}
        {published ? ` · Published ${published}` : ""}
      </Typography>

      {benefit.summary && (
        <Typography variant="body1" sx={{ maxWidth: 820, mb: 4 }}>
          {benefit.summary}
        </Typography>
      )}

      <Box sx={{ mb: 4, borderRadius: 1, overflow: "hidden" }}>
        <ProgramArt
          slug={benefit.slug}
          categorySlug={benefit.categories[0]?.category.slug}
          height={320}
        />
      </Box>

      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 8 }}>
          {(benefit.amount_description || benefit.administering_agency || benefit.application_method) && (
            <Box
              sx={{
                border: 1,
                borderColor: "divider",
                borderRadius: 1,
                p: 3,
                mb: 4,
              }}
            >
              <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
                At a glance
              </Typography>
              <Stack spacing={1.5}>
                {benefit.amount_description && (
                  <Typography variant="body2">
                    <strong>Support:</strong> {benefit.amount_description}
                  </Typography>
                )}
                {benefit.administering_agency && (
                  <Typography variant="body2">
                    <strong>Administered by:</strong> {benefit.administering_agency}
                  </Typography>
                )}
                {benefit.application_method && (
                  <Typography variant="body2">
                    <strong>How to apply:</strong> {benefit.application_method}
                  </Typography>
                )}
              </Stack>
            </Box>
          )}

          {benefit.content ? (
            <Box component="section" sx={{ mb: 4 }}>
              <TiptapContent doc={benefit.content as TiptapNode} />
            </Box>
          ) : null}

          {(benefit.eligibility_summary || benefit.eligibility_conditions.length > 0) && (
            <Box component="section" sx={{ mb: 4 }}>
              <Typography variant="h2" component="h2" gutterBottom>
                Eligibility
              </Typography>
              {benefit.eligibility_summary && (
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {benefit.eligibility_summary}
                </Typography>
              )}
              {benefit.eligibility_conditions.length > 0 && (
                <Box component="ul" sx={{ pl: 3, m: 0 }}>
                  {benefit.eligibility_conditions.map((condition, index) => (
                    <Typography component="li" variant="body2" key={index} sx={{ mb: 1 }}>
                      {condition.condition_description}
                      {condition.is_required ? "" : " (optional)"}
                    </Typography>
                  ))}
                </Box>
              )}
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Eligibility is determined only by the administering agency. This
                page does not assess whether you qualify.
              </Typography>
            </Box>
          )}

          {benefit.application_steps.length > 0 && (
            <Box component="section" sx={{ mb: 4 }}>
              <Typography variant="h2" component="h2" gutterBottom>
                How to apply
              </Typography>
              <Box component="ol" sx={{ pl: 3, m: 0 }}>
                {benefit.application_steps.map((step) => (
                  <Box component="li" key={step.step_number} sx={{ mb: 2 }}>
                    <Typography variant="body1" sx={{ fontWeight: 600 }}>
                      {step.title}
                    </Typography>
                    {step.description && (
                      <Typography variant="body2" color="text.secondary">
                        {step.description}
                      </Typography>
                    )}
                    {step.external_url && (
                      <Link href={step.external_url} target="_blank" rel="noopener noreferrer">
                        <Typography variant="body2" component="span">
                          Official link
                        </Typography>
                      </Link>
                    )}
                  </Box>
                ))}
              </Box>
            </Box>
          )}

          <Box component="section" sx={{ mb: 4 }}>
            <Typography variant="h2" component="h2" gutterBottom>
              Official sources
            </Typography>
            <Stack spacing={2}>
              {benefit.sources.map((source) => (
                <Box key={source.id}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {source.is_primary ? "Primary source: " : ""}
                    {source.source_name}
                  </Typography>
                  <Link href={source.source_url} target="_blank" rel="noopener noreferrer">
                    <Typography variant="body2" component="span" sx={{ wordBreak: "break-all" }}>
                      {source.source_url}
                    </Typography>
                  </Link>
                  <Typography variant="caption" color="text.secondary" component="p">
                    Checked {formatDate(source.checked_at)}
                  </Typography>
                </Box>
              ))}
            </Stack>
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Box
            sx={{
              border: 1,
              borderColor: "divider",
              borderRadius: 1,
              p: 3,
              position: { md: "sticky" },
              top: { md: 96 },
            }}
          >
            <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
              Official links
            </Typography>
            <Stack spacing={1.5}>
              {benefit.application_url && (
                <Button
                  variant="contained"
                  component="a"
                  href={benefit.application_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apply on the official site
                </Button>
              )}
              {benefit.official_url && (
                <Button
                  variant="outlined"
                  component="a"
                  href={benefit.official_url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Official information
                </Button>
              )}
            </Stack>
            <Divider sx={{ my: 2 }} />
            <Typography variant="body2" color="text.secondary">
              Gov Benefit Guide is independent and not affiliated with any
              government. Confirm details with the administering agency before
              applying.
            </Typography>
            <Typography variant="body2" sx={{ mt: 2 }}>
              New to a program? Read the{" "}
              <Link href="/guides">guide to applying safely</Link> or the{" "}
              <Link href="/disclaimer">disclaimer</Link>.
            </Typography>
          </Box>
        </Grid>
      </Grid>

      {related.length > 0 && (
        <Box component="section" sx={{ mt: 6 }}>
          <Typography variant="h2" component="h2" gutterBottom>
            Related programs
          </Typography>
          <Grid container spacing={3}>
            {related.map((item) => (
              <Grid key={item.id} size={{ xs: 12, md: 4 }}>
                <BenefitCard benefit={item} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </Container>
  );
}
