import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/breadcrumbs";
import TableOfContents from "@/components/layout/table-of-contents";
import BreadcrumbJsonLd from "@/components/seo/breadcrumb-json-ld";

// Update this when the policy pages change materially.
export const LAST_UPDATED = "3 December 2026";

const CONTENT_ID = "page-content";

type RelatedLink = { label: string; href: string; description?: string };

export function ContentSection({ title, id, children }: { title: string; id?: string; children: ReactNode }) {
  return (
    <Paper
      component="section"
      variant="outlined"
      sx={{
        p: { xs: 2.5, md: 3 },
        mb: 2,
        borderRadius: 2,
        bgcolor: "background.default",
        "& > h2": { mt: 0, mb: 1.5 },
        "& > :last-child": { mb: 0 },
      }}
    >
      <Typography variant="h2" component="h2" id={id}>
        {title}
      </Typography>
      {children}
    </Paper>
  );
}

export default function ContentPage({
  title,
  description,
  showUpdated = false,
  lastUpdated = LAST_UPDATED,
  showContactCallout = false,
  relatedLinks,
  children,
}: {
  title: string;
  description: string;
  showUpdated?: boolean;
  lastUpdated?: string;
  showContactCallout?: boolean;
  relatedLinks?: RelatedLink[];
  children: ReactNode;
}) {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", path: "/" }, { name: title }]} />
      <Box component="header" sx={{ bgcolor: "background.paper", borderBottom: 1, borderColor: "divider" }}>
        <Container sx={{ pt: { xs: 2, md: 3 }, pb: { xs: 4, md: 5 } }}>
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />

          <Box sx={{ maxWidth: "78ch" }}>
            <Typography variant="h1" component="h1" sx={{ mt: 1.5 }}>
              {title}
            </Typography>
            <Typography
              variant="subtitle1"
              component="p"
              color="text.secondary"
              sx={{ mt: 1.5, fontSize: "1.125rem", lineHeight: 1.6 }}
            >
              {description}
            </Typography>
            {showUpdated && (
              <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 2 }}>
                Last updated {lastUpdated}
              </Typography>
            )}
          </Box>
        </Container>
      </Box>

      <Container sx={{ py: { xs: 4, md: 6 } }}>
        <Grid container spacing={{ xs: 3, md: 4 }}>
          <Grid size={{ xs: 12, md: 8, lg: 9 }} sx={{ minWidth: 0 }}>
            <Paper variant="outlined" sx={{ p: { xs: 2.5, sm: 3.5, md: 4 }, borderRadius: 2 }}>
              <Box
                id={CONTENT_ID}
                sx={{
                  maxWidth: "100%",
                  "& > h2, & section > h2": { scrollMarginTop: 110 },
                  "& p, & ul, & ol": { maxWidth: "78ch" },
                  "& > h2": {
                    mt: 4,
                    mb: 1.5,
                    pt: 3,
                    borderTop: 1,
                    borderColor: "divider",
                    "&:first-of-type": { mt: 0, pt: 0, borderTop: 0 },
                  },
                  "& h3": { mt: 3, mb: 1 },
                  "& p": { mb: 2 },
                  "& ul, & ol": { pl: 3, mb: 2 },
                  "& li": { mb: 1 },
                  "& a": { color: "primary.main", overflowWrap: "anywhere" },
                  "& > :last-child": { mb: 0 },
                }}
              >
                {children}
              </Box>
            </Paper>

            {showContactCallout && (
              <Paper
                variant="outlined"
                sx={{
                  mt: 3,
                  p: { xs: 2.5, md: 3 },
                  borderRadius: 2,
                  bgcolor: "rgba(15, 76, 92, 0.04)",
                  borderColor: "rgba(15, 76, 92, 0.2)",
                }}
              >
                <Typography variant="h3" component="h2" gutterBottom>
                  Spotted a problem or need another page?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  Report a correction or ask a question at{" "}
                  <a href={contactHref()}>{CONTACT_EMAIL}</a>.
                  Do not send Social Security, National Insurance, or bank details.
                </Typography>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
                  <Button href={contactHref()} variant="contained" size="small">
                    Email us
                  </Button>
                  <Button href="/corrections-policy" variant="text" size="small">
                    How corrections work
                  </Button>
                </Stack>
              </Paper>
            )}

            {relatedLinks && relatedLinks.length > 0 && (
              <Box component="section" sx={{ mt: 4, pt: 4, borderTop: 1, borderColor: "divider" }}>
                <Typography variant="h2" component="h2" sx={{ mb: 2 }}>
                  Related pages
                </Typography>
                <Grid container spacing={2}>
                  {relatedLinks.map((link) => (
                    <Grid key={link.href} size={{ xs: 12, sm: 6, md: 4 }}>
                      <Link
                        href={link.href}
                        style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
                      >
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 2,
                            height: "100%",
                            borderRadius: 2,
                            transition: "border-color 150ms ease, box-shadow 150ms ease",
                            "&:hover": {
                              borderColor: "primary.main",
                              boxShadow: "0 2px 10px rgba(15, 76, 92, 0.10)",
                            },
                          }}
                        >
                          <Typography variant="body1" color="primary" sx={{ fontWeight: 600 }}>
                            {link.label}
                          </Typography>
                          {link.description && (
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                              {link.description}
                            </Typography>
                          )}
                        </Paper>
                      </Link>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            )}
          </Grid>

          <Grid size={{ xs: 12, md: 4, lg: 3 }} sx={{ order: { xs: -1, md: 2 } }}>
            <TableOfContents targetId={CONTENT_ID} />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}
