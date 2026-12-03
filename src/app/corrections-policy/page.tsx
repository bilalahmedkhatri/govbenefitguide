import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Corrections Policy",
  description:
    "How to report an error in a Gov Benefit Guide listing, and how corrections and verification dates are handled.",
  path: "/corrections-policy",
});

export default function CorrectionsPolicyPage() {
  return (
    <ContentPage
      title="Corrections policy"
      description="How we handle errors, outdated information, and missing programs."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Reporting an error
      </Typography>
      <Typography variant="body1" component="p">
        If a listing is wrong, out of date, or links to a page that has moved,
        email <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>{" "}
        with the page URL, what is incorrect, and the official source that shows
        the correct information. A link to the official page is the fastest way
        to get a change made.
      </Typography>

      <Typography variant="h2" component="h2">
        What happens next
      </Typography>
      <Typography variant="body1" component="p">
        Reports are checked against the official source. When the report is
        confirmed, the listing is corrected, the verification date is refreshed,
        and the previous version remains in the revision history. If the program
        has closed or can no longer be verified, the listing is removed from the
        published directory.
      </Typography>

      <Typography variant="h2" component="h2">
        Priority
      </Typography>
      <Typography variant="body1" component="p">
        Errors that could cause financial loss, missed deadlines, or an
        application to the wrong agency are handled first. Other corrections are
        processed in the order they are received.
      </Typography>

      <Typography variant="h2" component="h2">
        What we cannot change
      </Typography>
      <Typography variant="body1" component="p">
        We cannot change a government program, a decision on an application, or
        the information on an official website. Those requests must go to the
        administering agency. We can correct how this directory describes the
        program and point to the right official contact.
      </Typography>

      <Typography variant="h2" component="h2">
        No sensitive information
      </Typography>
      <Typography variant="body1" component="p">
        Do not send Social Security, National Insurance, Social Insurance, or Tax
        File numbers, bank details, identity documents, or government account
        credentials. We do not need them to fix a listing.
      </Typography>
    </ContentPage>
  );
}
