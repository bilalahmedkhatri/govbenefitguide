import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Gov Benefit Guide is an independent directory of government benefits and public support programs in the US, Canada, the UK, and Australia. It is not a government agency.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage
      title="About us"
      description="An independent directory of government benefits, grants, and public support programs."
      showUpdated
      lastUpdated="12 December 2026"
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
        information faster. It is a small, independent directory, not a
        government service, a benefits adviser, or an application service.
      </Typography>
      <Typography variant="body1" component="p">
        Most people start a benefits search with a search engine and land on a
        mix of news articles, commercial lead-generation sites, and official
        pages written for administrators rather than applicants. This directory
        exists to shorten that path: one page per program, in plain English, with
        a named official source and a link to the real application.
      </Typography>

      <ContentSection title="What the directory covers">
        <Typography variant="body1" component="p">
          The directory covers national and regional support in four countries:
          the United States, Canada, the United Kingdom, and Australia. Listings
          are grouped by topic such as cash assistance, food and nutrition,
          housing and rental help, healthcare and medical costs, disability
          support, family and childcare, education and training, employment,
          energy bills, and older-adult support.
        </Typography>
        <Typography variant="body1" component="p">
          Coverage is not exhaustive. A program may be missing because it is new,
          regional, small, or not yet verified against an official source. Browse{" "}
          <Link href="/categories">all categories</Link> or the{" "}
          <Link href="/benefits">full list of published programs</Link> to see
          what is currently included.
        </Typography>
      </ContentSection>

      <ContentSection title="How to use it">
        <Typography variant="body1" component="p">
          Start with your country, then narrow by topic. The{" "}
          <Link href="/finder">benefit finder</Link> takes a plain-language
          description such as “rent help” or “child benefit” and shows related
          published programs; it is a discovery tool and does not assess
          eligibility. You can also browse{" "}
          <Link href="/categories">programs by topic</Link>, open a{" "}
          <Link href="/country/united-states">country page</Link>, or read the{" "}
          <Link href="/guides">guides</Link> before you apply.
        </Typography>
      </ContentSection>

      <ContentTable
        caption="What you can do here"
        columns={["Goal","Where to start"]}
        rows={[
          ["Browse by country or subject", <><Link key="/benefits" href="/benefits">Browse the directory</Link> or <Link key="/categories" href="/categories">choose a topic</Link>.</>],
          ["Find programs matching a situation", <><Link key="/finder" href="/finder">Use the Benefit Finder</Link> to choose a country and topic. It does not assess eligibility.</>],
          ["Start an application or ask about a case", <>Use the program&apos;s official source, or <Link key="/guides#official-benefit-portals" href="/guides#official-benefit-portals">find the right agency</Link>.</>],
          ["Report a wrong or missing listing", <Link key="/contact" href="/contact">See what to include in a correction or suggestion</Link>],
        ]}
      />

      <ContentSection title="How listings are sourced and reviewed">
        <Typography variant="body1" component="p">
          A program is described only from official government material: agency
          websites, published guidance, legislation, and official application
          portals. News articles, advocacy sites, and commercial summaries are
          not used as the source of record. Each published page names its source,
          links to it, and shows the date the information was last checked.
        </Typography>
        <Typography variant="body1" component="p">
          Listings are drafted, reviewed against the official source, and
          published only when both a source and a verification date exist.
          Changes to a published listing go through the same review. Our{" "}
          <Link href="/editorial-policy">editorial policy</Link> explains the
          process, and our <Link href="/corrections-policy">corrections policy</Link>{" "}
          explains how errors are handled.
        </Typography>
      </ContentSection>

      <ContentSection title="Editorial independence and funding">
        <Typography variant="body1" component="p">
          Gov Benefit Guide is independent and is not affiliated with any
          government. Listings are not sold, no agency or program can pay for
          placement or for a more favourable description, and the site does not
          display advertising, use affiliate links, or receive referral fees. The
          directory is free to use.
        </Typography>
        <Typography variant="body1" component="p">
          Because there is no paid placement, position in a list is not an
          endorsement or a ranking of quality. Programs are grouped by country
          and topic, and the order reflects how the directory is organised rather
          than your likelihood of qualifying.
        </Typography>
      </ContentSection>

      <ContentSection title="What we do not do">
        <Typography variant="body1" component="p">
          We are not a government agency and have no affiliation with any
          government. We do not determine eligibility, decide applications,
          calculate benefit amounts, submit applications, or contact an agency on
          your behalf. We do not collect income, household, health, disability, or
          immigration information, and the public site has no accounts or
          eligibility questionnaire.
        </Typography>
        <Typography variant="body1" component="p">
          Those limits are deliberate. Only the administering agency can confirm
          whether you qualify and process an application, and describing a
          program in general terms is more honest than pretending to give a
          personal decision.
        </Typography>
      </ContentSection>

      <ContentSection title="Who the directory is for">
        <Typography variant="body1" component="p">
          The directory is written for adults researching programs for themselves
          or their household, and for people helping a family member, client, or
          community member find the right official page. It is a general-audience
          site, not a children’s service, and it is currently published in
          English only.
        </Typography>
        <Typography variant="body1" component="p">
          If you use a screen reader, keyboard navigation, or magnification, the{" "}
          <Link href="/accessibility">accessibility page</Link> explains how the
          site is built and how to report a barrier.
        </Typography>
      </ContentSection>

      <ContentSection title="Keeping information current">
        <Typography variant="body1" component="p">
          Program rules, payment amounts, and deadlines change frequently, so
          check the official source before you act. We update the verification date when a listing is rechecked. If a program closes or can no longer be verified, the
          listing is corrected or removed from the published directory.
        </Typography>
        <Typography variant="body1" component="p">
          If you find an error, email{" "}
          <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
          with the page URL, what is wrong, and a link to the official source.
          Reports with an official link are the fastest to resolve.
        </Typography>
      </ContentSection>

      <ContentSection title="How the site is built">
        <Typography variant="body1" component="p">
          The site is a static-first website with content served from a database
          of published listings. Pages are generated ahead of time, official
          links open in a new tab without passing the address of the page you came
          from, and no privileged database key is sent to the browser. The{" "}
          <Link href="/privacy">privacy policy</Link> describes the small amount
          of technical data involved.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
