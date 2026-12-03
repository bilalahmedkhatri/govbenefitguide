import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";

// Computed once at build time; the footer is static.
const currentYear = new Date().getFullYear();

const columns = [  {
    heading: "Directory",
    links: [
      { label: "Benefit finder", href: "/finder" },
      { label: "Categories", href: "/categories" },
      { label: "Guides", href: "/guides" },
      { label: "Search", href: "/search" },
    ],
  },
  {
    heading: "About",
    links: [
      { label: "About us", href: "/about" },
      { label: "Editorial policy", href: "/editorial-policy" },
      { label: "Corrections policy", href: "/corrections-policy" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Disclaimer", href: "/disclaimer" },
      { label: "Accessibility", href: "/accessibility" },
    ],
  },
];

export default function Footer({
  countries,
}: {
  countries: { name: string; slug: string }[];
}) {
  return (
    <Box component="footer" sx={{ borderTop: 1, borderColor: "divider", bgcolor: "background.paper", mt: 10 }}>
      <Container sx={{ py: 6 }}>
        <Grid container spacing={4}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography variant="h3" component="p" sx={{ fontWeight: 700, mb: 1 }}>
              Gov Benefit Guide
            </Typography>
            <Typography variant="body2" color="text.secondary">
              An independent directory of government benefits, grants, and public
              support programs. Every listing links to its official government
              source and shows when it was last verified.
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 2 }}>
            <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
              Countries
            </Typography>
            <Stack spacing={1}>
              {countries.map((country) => (
                <Link
                  key={country.slug}
                  href={`/country/${country.slug}`}
                  style={{ color: "inherit", textDecoration: "none" }}
                >
                  <Typography variant="body2" color="text.secondary">
                    {country.name}
                  </Typography>
                </Link>
              ))}
            </Stack>
          </Grid>

          {columns.map((column) => (
            <Grid key={column.heading} size={{ xs: 12, sm: 6, md: 2 }}>
              <Typography variant="subtitle2" component="h2" sx={{ mb: 1.5 }}>
                {column.heading}
              </Typography>
              <Stack spacing={1}>
                {column.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    style={{ color: "inherit", textDecoration: "none" }}
                  >
                    <Typography variant="body2" color="text.secondary">
                      {link.label}
                    </Typography>
                  </Link>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ borderTop: 1, borderColor: "divider", mt: 5, pt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Gov Benefit Guide is an independent information directory. It is not a
            government agency and is not affiliated with any government, and it does
            not assess eligibility or submit applications. Applications are handled
            only by the official programs listed on each page.
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            © {currentYear} Gov Benefit Guide
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
