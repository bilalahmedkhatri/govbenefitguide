import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Gov Benefit Guide is an independent directory of government benefits and public support programs. It is not a government agency.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage
      title="About us"
      description="An independent directory of government benefits, grants, and public support programs."
      showContactCallout
      relatedLinks={[
        {
          label: "Editorial policy",
          href: "/editorial-policy",
          description: "How listings are sourced and verified.",
        },
        {
          label: "Corrections policy",
          href: "/corrections-policy",
          description: "How to report an error or an outdated listing.",
        },
        {
          label: "Guides",
          href: "/guides",
          description: "Finding a program and applying safely.",
        },
      ]}
    >
      <Typography variant="body1" component="p">
        Gov Benefit Guide collects publicly available information about
        government support programs in the United States, Canada, the United
        Kingdom, and Australia, and organizes it so people can find the official
        information faster.
      </Typography>

      <ContentSection title="What we do">
        <Typography variant="body1" component="p">
          Each listing explains what a program is for, who administers it, and how
          to reach the official application. Every published page names at least one
          official government source and shows the date the information was last
          verified.
        </Typography>
      </ContentSection>

      <ContentSection title="What we do not do">
        <Typography variant="body1" component="p">
          We are not a government agency and have no affiliation with any
          government. We do not determine eligibility, decide applications, or
          accept payments on behalf of a program. Only the administering agency can
          confirm whether you qualify or process your application.
        </Typography>
      </ContentSection>

      <ContentSection title="How listings are verified">
        <Typography variant="body1" component="p">
          Listings are added only after a reviewer has checked the program against
          an official government source. Eligibility rules and payment amounts
          change, so each page links to the authoritative source and records when it
          was last checked. Our{" "}
          <Link href="/editorial-policy">editorial policy</Link> explains the
          process, and our <Link href="/corrections-policy">corrections policy</Link>{" "}
          explains how to report an error.
        </Typography>
      </ContentSection>

      <ContentSection title="Cost">
        <Typography variant="body1" component="p">
          Browsing Gov Benefit Guide is free. We do not charge for listings and do
          not ask for payment to help with an application. If any page or message
          asks you to pay for government benefit information, treat it as
          suspicious and use the official source listed on the page.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
