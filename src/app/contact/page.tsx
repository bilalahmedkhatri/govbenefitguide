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
    "Contact Gov Benefit Guide about a listing correction, an accessibility barrier, a privacy question, or a security issue. Email is the only support channel.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <ContentPage
      title="Contact"
      description="Questions about a listing, a correction, or this website."
      showUpdated
      lastUpdated="4 December 2026"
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

      <ContentSection title="The only support channel">
        <Typography variant="body1" component="p">
          Email is the only way to reach Gov Benefit Guide. There is no phone
          line, live chat, postal address, or in-person service, and the site does
          not offer casework or application help. Using email also gives you a
          written record of what you reported and what changed.
        </Typography>
        <Typography variant="body1" component="p">
          We do not promise a fixed response time. The directory is small, and
          checking a correction against an official source can take more than one
          exchange. Reports that identify a specific page, a specific error, and
          an official source are the quickest to resolve.
        </Typography>
      </ContentSection>

      <ContentSection title="What we can help with">
        <Typography variant="body1" component="p">
          We can explain how a listing was sourced, correct a description, fix a
          broken or redirected official link, update a country or topic label,
          address an accessibility barrier on this site, answer a question about
          the privacy policy, and look into a security report. We can also tell
          you which agency to contact when a program page points to the wrong
          office.
        </Typography>
        <Typography variant="body1" component="p">
          For a listing correction, include the page URL, what is wrong, and the
          official source that shows the correct information. The{" "}
          <Link href="/corrections-policy">corrections policy</Link> explains what
          happens next.
        </Typography>
      </ContentSection>

      <ContentSection title="What we cannot help with">
        <Typography variant="body1" component="p">
          We cannot confirm your eligibility, calculate an amount, check or
          complete an application, comment on a decision, chase a payment, or
          contact an agency on your behalf. We cannot give legal, financial, tax,
          immigration, or medical advice. Those questions must go to the
          administering agency named on the program page, or to a qualified
          adviser in the relevant country.
        </Typography>
        <Typography variant="body1" component="p">
          A complaint about a government office, a delay, or a decision is outside
          our control. The agency’s own complaints or review process is the right
          route, and the official page linked from the listing should explain it.
        </Typography>
      </ContentSection>

      <ContentSection title="Before you email">
        <Typography variant="body1" component="p">
          Many questions are already answered on the site. The{" "}
          <Link href="/guides">guides</Link> explain how to read a listing and
          apply safely, the <Link href="/disclaimer">disclaimer</Link> explains
          the limits of the information, and the{" "}
          <Link href="/editorial-policy">editorial policy</Link> explains how
          listings are sourced and reviewed. If you are looking for a program,
          start with the <Link href="/finder">benefit finder</Link> or{" "}
          <Link href="/categories">browse by topic</Link>.
        </Typography>
      </ContentSection>

      <ContentSection title="Privacy of your email">
        <Typography variant="body1" component="p">
          Do not send Social Security, National Insurance, Social Insurance, or
          Tax File numbers, bank or card details, copies of identity documents,
          medical records, or government account credentials. We do not need them
          and cannot process applications. Email is not a secure channel for
          sensitive information, and anything you send is handled under the{" "}
          <Link href="/privacy">privacy policy</Link>.
        </Typography>
        <Typography variant="body1" component="p">
          If you have already sent something sensitive, ask us to delete it. If
          your message is a privacy request, put “Privacy request” in the subject
          line so it is routed correctly.
        </Typography>
      </ContentSection>

      <ContentSection title="Security reports">
        <Typography variant="body1" component="p">
          If you believe you have found a security problem on this site, email{" "}
          <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>{" "}
          with “Security” in the subject and enough detail to reproduce the issue.
          Please do not access, change, or download other people’s data, and do
          not run disruptive tests against the live site. We will investigate and
          tell you what we find where we can.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
