import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "Gov Benefit Guide is an independent information directory, not a government agency or benefits adviser.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <ContentPage
      title="Disclaimer"
      description="Read this before relying on any listing in the directory."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Not a government agency
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is an independent directory. It is not affiliated with
        the United States, Canadian, United Kingdom, or Australian governments, or
        with any agency or program listed on this site.
      </Typography>

      <Typography variant="h2" component="h2">
        Information, not a decision
      </Typography>
      <Typography variant="body1" component="p">
        Listings summarize publicly available information so you can find the
        official program. They are not an eligibility decision, an offer of
        assistance, or a guarantee that a program is open. Only the administering
        agency can decide an application.
      </Typography>

      <Typography variant="h2" component="h2">
        Verify before applying
      </Typography>
      <Typography variant="body1" component="p">
        Program rules, amounts, and deadlines change. Before you apply, check the
        official source linked on the page and confirm the current requirements.
        The verification date on a listing shows when it was last checked, not a
        promise that nothing has changed since.
      </Typography>

      <Typography variant="h2" component="h2">
        No fees
      </Typography>
      <Typography variant="body1" component="p">
        We do not charge for information and do not accept payment to help with an
        application. Government programs generally do not require a payment to
        apply; treat any request for one as suspicious.
      </Typography>

      <Typography variant="h2" component="h2">
        External links
      </Typography>
      <Typography variant="body1" component="p">
        Links to government and third-party websites are provided for reference.
        Those sites have their own content and privacy practices, which this site
        does not control.
      </Typography>
    </ContentPage>
  );
}
