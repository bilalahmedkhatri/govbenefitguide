import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Editorial Policy",
  description:
    "How Gov Benefit Guide sources, verifies, and reviews benefit information, including its rules on official sources, verification dates, and automated assistance.",
  path: "/editorial-policy",
});

export default function EditorialPolicyPage() {
  return (
    <ContentPage
      title="Editorial policy"
      description="The sourcing and review rules every published listing must meet."
      showUpdated
      lastUpdated="12 December 2026"
      relatedLinks={[
        {
          label: "Corrections policy",
          href: "/corrections-policy",
          description: "What happens after an error is reported.",
        },
        {
          label: "About us",
          href: "/about",
          description: "Who runs the directory and how it is funded.",
        },
        {
          label: "Disclaimer",
          href: "/disclaimer",
          description: "The limits of the information.",
        },
      ]}
    >
      <Typography variant="h2" component="h2">
        Purpose and scope
      </Typography>
      <Typography variant="body1" component="p">
        This policy explains how a program becomes a published listing on Gov
        Benefit Guide, what counts as an acceptable source, how often information
        is rechecked, and how errors are handled. It applies to every benefit
        page, category page, country page, and guide on the site. It does not
        apply to the official government websites the directory links to.
      </Typography>
      <Typography variant="body1" component="p">
        The directory is independent and is not affiliated with any government.
        Its purpose is to help a reader find the official program page, not to
        replace it, interpret it for an individual, or make a decision on an
        application.
      </Typography>

      <Typography variant="h2" component="h2">
        What a listing contains
      </Typography>
      <Typography variant="body1" component="p">
        Each published page describes, in general terms, what the program is for,
        who administers it, who it is broadly intended for, how an application is
        started, and where the official application lives. A page also shows at
        least one official source, a last-verified date, and the country and topic
        it belongs to.
      </Typography>
      <Typography variant="body1" component="p">
        Listings are written in plain English and deliberately avoid exact
        payment figures, income thresholds, and eligibility tests unless a
        reviewer has confirmed them against the official source. Where an amount
        or threshold changes often, the page points to the official rules instead
        of copying a number that may soon be wrong.
      </Typography>

      <Typography variant="h2" component="h2">
        Source hierarchy
      </Typography>
      <Typography variant="body1" component="p">
        A program is described only from official government material. When
        sources disagree or a detail is unclear, the reviewer uses the most
        authoritative source available, in this order:
      </Typography>
      <Typography component="ol" variant="body1">
        <Typography component="li" variant="body1">
          The administering agency’s official program page or published guidance.
        </Typography>
        <Typography component="li" variant="body1">
          Official application portals, forms, and agency fact sheets.
        </Typography>
        <Typography component="li" variant="body1">
          Legislation, regulations, and official gazettes that establish the
          program.
        </Typography>
        <Typography component="li" variant="body1">
          Official statistics or reports published by the same agency.
        </Typography>
      </Typography>
      <Typography variant="body1" component="p">
        News articles, advocacy organisations, commercial benefit sites, forums,
        and social media posts are not used as the source of record. They may help
        a reviewer notice that something changed, but the change itself must be
        confirmed on an official page before the listing is edited.
      </Typography>

      <Typography variant="h2" component="h2">
        Verification dates and re-checking
      </Typography>
      <Typography variant="body1" component="p">
        Every published listing carries a last-verified date. That date is set
        when a reviewer compares the listing with the official source, and it is
        refreshed when the source, the program, or the application process
        changes. The date is a record of the last check, not a warranty that
        nothing has changed since.
      </Typography>
      <Typography variant="body1" component="p">
        Listings are rechecked periodically and whenever a reader, agency, or
        reviewer flags a change. A listing that can no longer be verified against
        an official source is corrected, unpublished, or removed rather than left
        online as unverified information. A program that has closed is removed
        from the published directory.
      </Typography>

      <Typography variant="h2" component="h2">
        Eligibility and amounts
      </Typography>
      <Typography variant="body1" component="p">
        Eligibility and payment rules are summarised in general terms and linked
        to the official rules. We do not calculate eligibility, predict an
        application outcome, rank programs by your chance of success, or present
        our summary as a decision. The benefit finder matches a country and a
        plain-language topic to published listings; it is not an eligibility
        screener.
      </Typography>
      <Typography variant="body1" component="p">
        If a listing and an official source disagree, the official source
        controls. This is true for amounts, thresholds, deadlines, required
        documents, and the application channel.
      </Typography>

      <Typography variant="h2" component="h2">
        Review before publishing
      </Typography>
      <Typography variant="body1" component="p">
        Listings are created as drafts and published only after editorial review.
        The publishing system enforces two requirements: a published listing must
        have at least one recorded source and a verification date. A draft without
        both cannot go live.
      </Typography>
      <Typography variant="body1" component="p">
        Material changes should be reviewed against the same checklist. The verification date moves forward only when the source has actually been checked. A working link by itself does not confirm the program rules.
      </Typography>

      <ContentTable
        caption="Publication checks"
        columns={["Check","What reviewers look for"]}
        rows={[
          ["Source and coverage", "An official agency page that applies to the country or region shown."],
          ["Claims and dates", "Eligibility, amounts and deadlines only to the extent the source supports them. Record the actual date checked."],
          ["Application links", "A working official route that matches the program and its administering agency."],
          ["Unverified material", "Keep drafts and automated summaries unpublished until a person checks the claims."],
        ]}
      />

      <Typography variant="h2" component="h2">
        Automated assistance
      </Typography>
      <Typography variant="body1" component="p">
        Automated tools may help draft, format, or summarise a listing, and may
        help check for broken links or missing fields. They do not decide
        eligibility rules and do not publish policy changes. A person reviews each
        listing against the official source before it is published, and a person
        makes the final correction when a reader reports an error.
      </Typography>
      <Typography variant="body1" component="p">
        We do not use automated tools to generate an eligibility decision, an
        application outcome, or personalised advice, and we do not publish
        AI-generated policy claims that a reviewer has not checked.
      </Typography>

      <Typography variant="h2" component="h2">
        Independence, funding, and advertising
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is independent and is not affiliated with any
        government. Listings are not sold, and no agency, program, or commercial
        service can pay for placement, a better position, or a more favourable
        description. The site does not display advertising, use affiliate links,
        or receive referral fees, and it does not sell leads.
      </Typography>
      <Typography variant="body1" component="p">
        Because there is no paid placement, a program’s position in a list is not
        an endorsement, a quality rating, or a prediction about your eligibility.
        Programs are grouped by country and topic, and the{" "}
        <Link href="/finder">benefit finder</Link> returns matches by topic rather
        than by sponsorship.
      </Typography>

      <Typography variant="h2" component="h2">
        Corrections and complaints
      </Typography>
      <Typography variant="body1" component="p">
        Errors are handled under the{" "}
        <Link href="/corrections-policy">corrections policy</Link>. If a listing no
        longer reflects the official source, the source takes precedence and the
        listing is corrected or removed. Reports that identify a specific page, a
        specific error, and an official source are the fastest to resolve.
      </Typography>
      <Typography variant="body1" component="p">
        If you believe a listing is misleading even when it matches an official
        page, tell us why. We will review the wording, and we may add context or
        link to a clearer official explanation. We cannot change the underlying
        program or a decision made by an agency.
      </Typography>

      <Typography variant="h2" component="h2">
        Contact
      </Typography>
      <Typography variant="body1" component="p">
        Questions about this policy, or about how a particular listing was
        sourced, can go to{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
        Include the page URL so the right listing can be found. Please do not send
        Social Security, National Insurance, Social Insurance, or Tax File numbers,
        bank details, identity documents, or government account credentials.
      </Typography>
    </ContentPage>
  );
}
