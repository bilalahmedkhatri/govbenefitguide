import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description:
    "How to use the benefits directory, choose a program, and prepare before applying through an official government service.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <ContentPage
      title="Guides"
      description="Practical notes on finding a program and applying safely."
      showContactCallout
      relatedLinks={[
        {
          label: "Benefit finder",
          href: "/finder",
          description: "Describe your situation and see related programs.",
        },
        {
          label: "Categories",
          href: "/categories",
          description: "Browse programs by topic.",
        },
        {
          label: "All published programs",
          href: "/benefits",
          description: "Filter programs by country and category.",
        },
      ]}
    >
      <ContentSection title="Finding the right program">
        <Typography variant="body1" component="p">
          Start with your <Link href="/benefits">country</Link>, then narrow by
          category: food, housing, healthcare, education, disability, family
          support, and so on. If you are unsure where a program belongs, use{" "}
          <Link href="/search">search</Link> with a plain description such as
          “rent help” or “child benefit”.
        </Typography>
      </ContentSection>

      <ContentSection title="Reading a listing">
        <Typography variant="body1" component="p">
          Each page shows who administers the program, a general summary of who it
          is for, how to apply, and the official links. The last verified date tells
          you when the information was last checked. The official source linked on
          the page always takes precedence over our summary.
        </Typography>
      </ContentSection>

      <ContentSection title="Before you apply">
        <Typography variant="body1" component="p">
          Check the official page for the current rules and the documents it asks
          for, and apply only through the government service or office named there.
          Keep a copy of what you submit and note any reference number. If a step is
          unclear, contact the administering agency rather than relying on
          unofficial guidance.
        </Typography>
      </ContentSection>

      <ContentSection title="Protect yourself">
        <Typography variant="body1" component="p">
          Government benefit applications generally do not require a fee. Do not
          send Social Security, National Insurance, Social Insurance, or Tax File
          numbers, bank details, identity documents, or government account
          credentials to this site. We do not process applications.
        </Typography>
      </ContentSection>

      <ContentSection title="More detail">
        <Typography variant="body1" component="p">
          The <Link href="/editorial-policy">editorial policy</Link> explains how
          listings are sourced and reviewed, and the{" "}
          <Link href="/disclaimer">disclaimer</Link> explains the limits of the
          information.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
