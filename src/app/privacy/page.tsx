import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "What Gov Benefit Guide collects, what it does not collect, and how data is handled.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy policy"
      description="What this website collects and what it never asks for."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Information we collect
      </Typography>
      <Typography variant="body1" component="p">
        Browsing the directory does not require an account. The site collects the
        technical information needed to serve pages, such as the requested URL,
        browser type, and IP address in server logs, and aggregated page views if
        analytics are enabled. Search terms and filters are used to return
        results and are not tied to an identity.
      </Typography>

      <Typography variant="h2" component="h2">
        Information we never ask for
      </Typography>
      <Typography variant="body1" component="p">
        We do not ask for Social Security, National Insurance, Social Insurance,
        or Tax File numbers, bank or card details, copies of identity documents,
        or government account credentials. Applications are completed only on the
        official government service linked from each listing. If a message claims
        to be from this site and asks for those details, do not respond.
      </Typography>

      <Typography variant="h2" component="h2">
        Cookies
      </Typography>
      <Typography variant="body1" component="p">
        Only cookies required for the site to function are used. If optional
        analytics cookies are introduced, they will be described here and offered
        as a choice where required.
      </Typography>

      <Typography variant="h2" component="h2">
        Service providers
      </Typography>
      <Typography variant="body1" component="p">
        The site runs on a hosting provider and stores directory content in a
        managed database. Those providers process data on our behalf and are not
        permitted to use it for their own purposes. We do not sell personal
        information.
      </Typography>

      <Typography variant="h2" component="h2">
        Your rights
      </Typography>
      <Typography variant="body1" component="p">
        Depending on where you live, you may have the right to access, correct, or
        delete personal information, or to object to certain processing. To make a
        request, email{" "}
        <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>.
      </Typography>

      <Typography variant="h2" component="h2">
        Children
      </Typography>
      <Typography variant="body1" component="p">
        This site is a general information directory and is not directed at
        children. It does not knowingly collect personal information from
        children.
      </Typography>

      <Typography variant="h2" component="h2">
        Changes
      </Typography>
      <Typography variant="body1" component="p">
        This policy may be updated as the site changes. The date at the top shows
        when it was last revised.
      </Typography>
    </ContentPage>
  );
}
