import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact us",
  description:
    "Contact Gov Benefit Guide about a listing correction, an accessibility barrier, a privacy question, or a security issue. Email is the only support channel.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <ContentPage
      title="Contact us"
      description="Find the right contact for a listing correction, an accessibility barrier, a privacy question, or an issue with your benefit application."
      showUpdated
      lastUpdated="12 December 2026"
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
          <Link href={contactHref()}>{CONTACT_EMAIL}</Link>
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Reporting a correction? Include the page URL, what is incorrect, and a
          link to the official source that shows the correct information.
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          <Button href={contactHref()} variant="contained" size="small">
            Send an email
          </Button>
          <Button href="/corrections-policy" variant="text" size="small">
            Read the corrections policy
          </Button>
        </Stack>
      </Paper>

      <ContentSection title="Who to contact">
      <ContentTable
        caption="Choose the right contact"
        columns={["Issue","What to include","Where to go"]}
        rows={[
          ["Wrong information or a broken link", "Send the listing URL, describe what is wrong, and share an official source if you have one.", <Link key="Listing correction" href={contactHref("Listing correction")}>Listing correction</Link>],
          ["Missing program", "Send the program name, country or region, and official government link. A suggestion does not guarantee a listing.", <Link key="Program suggestion" href={contactHref("Program suggestion")}>Program suggestion</Link>],
          ["Accessibility barrier", "Send the page URL, what you tried, and your browser or assistive technology if relevant.", <Link key="Accessibility" href={contactHref("Accessibility")}>Accessibility</Link>],
          ["Privacy request", "Describe the request without sending identity documents. If it concerns a message, use the same email address if possible.", <Link key="Privacy request" href={contactHref("Privacy request")}>Privacy request</Link>],
          ["Site security issue", "Send the affected URL and a short description. Do not include credentials or other people's information.", <Link key="Security" href={contactHref("Security")}>Security</Link>],
          ["Eligibility, application, payment, or appeal", "Use the agency's secure portal and follow the instructions in your official notice. Do not send case documents to us.", <Link key="/guides#official-benefit-portals" href="/guides#official-benefit-portals">Find the official agency</Link>],
        ]}
      />
        <Typography variant="body1" component="p">
          Email is the directory&apos;s only support channel. We do not have a phone line or live chat and cannot check applications or make decisions. We do not promise a fixed reply time.
        </Typography>
      </ContentSection>

      <ContentSection title="Before you email">
        <Typography variant="body1" component="p">
          Use the <Link href="/finder">benefit finder</Link> if you are looking for a program. For a case already in progress, contact the agency named in your notice or on the program page.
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
          <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
          with “Security” in the subject and enough detail to reproduce the issue.
          Please do not access, change, or download other people’s data, and do
          not run disruptive tests against the live site. We will investigate and
          tell you what we find where we can.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
