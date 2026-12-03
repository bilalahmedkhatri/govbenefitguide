import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you use Gov Benefit Guide, an independent benefits directory.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms of service"
      description="The rules for using this independent directory."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Informational service
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide provides general information about government programs.
        It is not legal, financial, tax, or benefits advice, and it does not
        determine eligibility. By using the site you accept these terms.
      </Typography>

      <Typography variant="h2" component="h2">
        Official sources control
      </Typography>
      <Typography variant="body1" component="p">
        Every published listing links to an official government source. If this
        site differs from an official source, the official source applies. Program
        rules, amounts, and deadlines can change without notice.
      </Typography>

      <Typography variant="h2" component="h2">
        No government affiliation
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is independent and is not a government agency. Links to
        official websites do not imply endorsement by those agencies, and this
        site does not submit applications or accept payments for programs.
      </Typography>

      <Typography variant="h2" component="h2">
        Acceptable use
      </Typography>
      <Typography variant="body1" component="p">
        Do not attempt to disrupt the site, scrape it in a way that degrades
        service, misrepresent it as an official government service, or use it for
        fraud. Do not send sensitive identifiers; see the{" "}
        <a href="/privacy">privacy policy</a>.
      </Typography>

      <Typography variant="h2" component="h2">
        Intellectual property
      </Typography>
      <Typography variant="body1" component="p">
        The site’s layout and original descriptions are protected. Government
        material linked from the site remains subject to the terms of the source
        website.
      </Typography>

      <Typography variant="h2" component="h2">
        Liability
      </Typography>
      <Typography variant="body1" component="p">
        The site is provided as is. To the extent permitted by law, Gov Benefit
        Guide is not liable for losses arising from reliance on the information,
        from changes made by a government agency, or from the availability of an
        external website.
      </Typography>

      <Typography variant="h2" component="h2">
        Changes
      </Typography>
      <Typography variant="body1" component="p">
        These terms may be updated as the site changes. Continued use after an
        update means the revised terms apply.
      </Typography>
    </ContentPage>
  );
}
