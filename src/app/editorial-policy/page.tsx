import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How Gov Benefit Guide sources, verifies, and reviews benefit information, including our rules on official sources and automated assistance.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <ContentPage
      title="Editorial policy"
      description="The sourcing and review rules every published listing must meet."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Official sources only
      </Typography>
      <Typography variant="body1" component="p">
        A program is described only from official government material: agency
        websites, published guidance, legislation, and official application
        portals. News articles, advocacy sites, and commercial summaries are not
        used as the source of record. Each published page names its source and
        links to it.
      </Typography>

      <Typography variant="h2" component="h2">
        Verification date
      </Typography>
      <Typography variant="body1" component="p">
        Every published listing carries a last verified date. A listing is not
        published until both an official source and a verification date exist, and
        the date is refreshed when the source or the program changes. Pages that
        have not been rechecked recently are reviewed again rather than left
        unverified.
      </Typography>

      <Typography variant="h2" component="h2">
        Eligibility and amounts
      </Typography>
      <Typography variant="body1" component="p">
        We summarize eligibility and support in general terms and point to the
        official rules. We do not calculate eligibility, predict an outcome, or
        present our summary as a decision. Payment amounts, thresholds, and dates
        change often, so the official page remains the authority.
      </Typography>

      <Typography variant="h2" component="h2">
        Review before publishing
      </Typography>
      <Typography variant="body1" component="p">
        Listings are created as drafts and published only after editorial review.
        Changes to a published listing go through the same review, and the
        previous version is kept in the revision history.
      </Typography>

      <Typography variant="h2" component="h2">
        Automated assistance
      </Typography>
      <Typography variant="body1" component="p">
        Automated tools may help draft or format listings, but they do not decide
        eligibility rules or publish policy changes. A person reviews each
        listing against the official source before it is published.
      </Typography>

      <Typography variant="h2" component="h2">
        Independence
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is independent and is not affiliated with any
        government. Listings are not sold, and no agency or program can pay for
        placement or for a more favourable description.
      </Typography>

      <Typography variant="h2" component="h2">
        Corrections
      </Typography>
      <Typography variant="body1" component="p">
        Errors are handled under our{" "}
        <Link href="/corrections-policy">corrections policy</Link>. If a listing no
        longer reflects the official source, the source takes precedence and the
        listing is corrected or removed.
      </Typography>
    </ContentPage>
  );
}
