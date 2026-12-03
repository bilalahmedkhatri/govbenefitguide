import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Gov Benefit Guide about a listing, a correction, or an accessibility issue.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <ContentPage
      title="Contact"
      description="Questions about a listing, a correction, or this website."
      relatedLinks={[
        {
          label: "Corrections policy",
          href: "/corrections-policy",
          description: "What happens after you report an error.",
        },
        {
          label: "Privacy policy",
          href: "/privacy",
          description: "What this site collects and what it never asks for.",
        },
        {
          label: "Guides",
          href: "/guides",
          description: "How to read a listing before you apply.",
        },
      ]}
    >
      <Paper
        variant="outlined"
        sx={{
          p: { xs: 2.5, md: 3 },
          mb: 3,
          borderRadius: 2,
          bgcolor: "rgba(15, 76, 92, 0.04)",
          borderColor: "rgba(15, 76, 92, 0.2)",
        }}
      >
        <Typography variant="h3" component="h2" gutterBottom>
          Email the directory
        </Typography>
        <Typography variant="body1" sx={{ mb: 1 }}>
          <Link href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</Link>
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Reporting a correction? Include the page URL, what is incorrect, and a
          link to the official source that shows the correct information.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <Button href="mailto:contact@govbenefitguide.com" variant="contained" size="small">
            Send an email
          </Button>
          <Button href="/corrections-policy" variant="text" size="small">
            Read the corrections policy
          </Button>
        </Stack>
      </Paper>

      <ContentSection title="What we can help with">
        <Typography variant="body1" component="p">
          We can explain how a listing was sourced, correct a description, fix a
          broken official link, or address an accessibility problem on this site.
        </Typography>
      </ContentSection>

      <ContentSection title="What we cannot help with">
        <Typography variant="body1" component="p">
          We cannot confirm your eligibility, check an application, or comment on a
          decision. Those questions must go to the agency named on the program page.
        </Typography>
      </ContentSection>

      <ContentSection title="Privacy">
        <Typography variant="body1" component="p">
          Do not send Social Security, National Insurance, Social Insurance, or Tax
          File numbers, bank details, identity documents, or government account
          credentials. We do not need them and cannot process applications.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
