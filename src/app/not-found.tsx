import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";
import CountryFlag from "@/components/media/country-flag";

const COUNTRIES = [
  { name: "United States", slug: "united-states", flag: "us" },
  { name: "Canada", slug: "canada", flag: "ca" },
  { name: "United Kingdom", slug: "united-kingdom", flag: "gb" },
  { name: "Australia", slug: "australia", flag: "au" },
];

export default function NotFound() {
  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Paper
        variant="outlined"
        sx={{
          maxWidth: 760,
          mx: "auto",
          p: { xs: 3, md: 6 },
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="overline" color="text.secondary" component="p">
          404
        </Typography>
        <Typography variant="h1" component="h1" gutterBottom>
          Page not found
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: "55ch", mx: "auto" }}>
          The page you are looking for does not exist or is no longer published.
          This directory is not a government agency and does not decide who
          qualifies.
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          justifyContent="center"
          sx={{ mt: 3 }}
        >
          <Button href="/finder" variant="contained" size="large">
            Open the benefit finder
          </Button>
          <Button href="/categories" variant="outlined" size="large">
            Browse categories
          </Button>
        </Stack>

        <Divider sx={{ my: 4 }} />

        <Typography variant="subtitle2" component="h2" gutterBottom>
          Browse by country
        </Typography>
        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          {COUNTRIES.map((country) => (
            <Grid key={country.slug} size={6}>
              <Link
                href={`/country/${country.slug}`}
                style={{ textDecoration: "none", color: "inherit", display: "block", height: "100%" }}
              >
                <Paper
                  variant="outlined"
                  sx={{
                    p: 1.5,
                    height: "100%",
                    borderRadius: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 1.25,
                    transition: "border-color 150ms ease, box-shadow 150ms ease",
                    "&:hover": {
                      borderColor: "primary.main",
                      boxShadow: "0 2px 10px rgba(15, 76, 92, 0.10)",
                    },
                  }}
                >
                  <CountryFlag code={country.flag} name={country.name} width={34} />
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    {country.name}
                  </Typography>
                </Paper>
              </Link>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ mt: 3 }}>
          <Typography variant="body2" color="text.secondary">
            Or see <Link href="/benefits">all published programs</Link> and{" "}
            <Link href="/guides">guides</Link>.
          </Typography>
        </Box>
      </Paper>
    </Container>
  );
}
