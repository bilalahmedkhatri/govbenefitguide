import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Corrections Policy",
  description:
    "How to report an error in a Gov Benefit Guide listing, what happens to the report, and how corrections, verification dates, and removals are handled.",
  path: "/corrections-policy",
});

export default function CorrectionsPolicyPage() {
  return (
    <ContentPage
      title="Corrections policy"
      description="How we handle errors, outdated information, and missing programs."
      showUpdated
      lastUpdated="12 December 2026"
      relatedLinks={[
        {
          label: "Editorial policy",
          href: "/editorial-policy",
          description: "How listings are sourced and reviewed.",
        },
        {
          label: "Contact",
          href: "/contact",
          description: "How to reach the directory.",
        },
        {
          label: "Disclaimer",
          href: "/disclaimer",
          description: "The limits of the information.",
        },
      ]}
    >
      <Typography variant="h2" component="h2">
        What this policy covers
      </Typography>
      <Typography variant="body1" component="p">
        This policy explains how to report a problem with a Gov Benefit Guide
        listing and what happens after you do. It covers wrong or outdated
        descriptions, broken or redirected official links, incorrect country or
        topic labels, closed programs, and pages that are missing a source. It
        does not cover a decision on your application, a payment you are waiting
        for, or an error on a government website; those must go to the
        administering agency.
      </Typography>

      <Typography variant="h2" component="h2">
        How to report an error
      </Typography>
      <Typography variant="body1" component="p">
        Email{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
        with the subject “Correction”. Include:
      </Typography>
      <Typography component="ul" variant="body1">
        <Typography component="li" variant="body1">
          The page address (URL) or the program name as it appears on the site.
        </Typography>
        <Typography component="li" variant="body1">
          What is wrong, and what you believe the correct information is.
        </Typography>
        <Typography component="li" variant="body1">
          A link to the official government page that shows the correct
          information.
        </Typography>
        <Typography component="li" variant="body1">
          The date you checked the official page, if you know it.
        </Typography>
      </Typography>
      <Typography variant="body1" component="p">
        A link to the official source is the single most useful thing you can
        send. Without one, a reviewer may still investigate, but the report will
        take longer because the claim has to be verified from the beginning.
      </Typography>

      <Typography variant="h2" component="h2">
        What happens next
      </Typography>
      <Typography variant="body1" component="p">
        A reviewer opens the listing and compares it with the official source you
        provided and with the source already recorded on the page. Three outcomes
        are possible: the listing is corrected, the listing is left unchanged
        because the official source supports the current wording, or the listing
        is unpublished or removed because the program has closed or can no longer
        be verified.
      </Typography>
      <Typography variant="body1" component="p">
        When a correction is published, the last-verified date is refreshed and
        the previous version remains in the revision history. If the report
        cannot be confirmed, we will explain what the official source says and
        why the listing was not changed.
      </Typography>

      <Typography variant="h2" component="h2">
        Priority and timing
      </Typography>
      <Typography variant="body1" component="p">
        Errors that could cause financial loss, a missed deadline, or an
        application to the wrong agency are handled first. That includes a wrong
        application link, a closed program still shown as open, and a description
        that could lead someone to pay for a free service. Other corrections,
        such as a spelling mistake or a stale topic label, are processed in the
        order they are received.
      </Typography>
      <Typography variant="body1" component="p">
        We do not promise a fixed response time. Verifying a change can take
        several rounds with an official source, and a program may be mid-change
        when the report arrives. Every report is read, and reports with a clear
        official source are the quickest to resolve.
      </Typography>

      <Typography variant="h2" component="h2">
        Changes we can make
      </Typography>
      <Typography variant="body1" component="p">
        We can correct a program description, fix a broken or redirected official
        link, update the country or topic a listing belongs to, add a missing
        official source, refresh a verification date after a recheck, and remove a
        listing for a program that has closed or cannot be verified. We can also
        add context when a summary could be read as a promise of eligibility or
        payment.
      </Typography>
      <Typography variant="body1" component="p">
        Suggesting a program that is not yet listed is welcome, but inclusion is
        not guaranteed. A new listing is published only when the program can be
        described from official material and has a source and verification date.
      </Typography>

      <ContentTable
        caption="How to report common issues"
        columns={["Problem","Helpful evidence"]}
        rows={[
          ["Broken or redirected link", "The page URL, the link that failed, and the replacement agency link if known."],
          ["Eligibility, amount, or deadline looks wrong", "Name the claim and link the official rules that contradict it. Please do not send a notice with personal details."],
          ["Program is missing or closed", "Provide the program name, country or region, and the official page showing its status."],
        ]}
      />

      <Typography variant="h2" component="h2">
        What we cannot change
      </Typography>
      <Typography variant="body1" component="p">
        We cannot change a government program, a decision on an application, a
        payment amount, a deadline, or the content of an official website. We
        cannot check your eligibility, review your application, or contact an
        agency on your behalf. Those requests must go to the administering agency
        named on the program page.
      </Typography>
      <Typography variant="body1" component="p">
        We can correct how this directory describes a program and point you to the
        right official contact. That is the limit of what a correction can do.
      </Typography>

      <Typography variant="h2" component="h2">
        If you disagree with the outcome
      </Typography>
      <Typography variant="body1" component="p">
        Reply to the same email thread with the official source that supports your
        view. A second reviewer will look at the page again. If the official source
        is ambiguous, we may add a link to the clearer official explanation rather
        than choose between two readings. The official source remains the
        authority either way.
      </Typography>

      <Typography variant="h2" component="h2">
        No sensitive information
      </Typography>
      <Typography variant="body1" component="p">
        Do not send Social Security, National Insurance, Social Insurance, or Tax
        File numbers, bank details, identity documents, medical records, or
        government account credentials. We do not need them to fix a listing and
        cannot process an application. If you have already sent something
        sensitive, ask us to delete it.
      </Typography>

      <Typography variant="h2" component="h2">
        Related policies and contact
      </Typography>
      <Typography variant="body1" component="p">
        The <Link href="/editorial-policy">editorial policy</Link> explains how
        listings are sourced and reviewed, and the{" "}
        <Link href="/disclaimer">disclaimer</Link> explains the limits of the
        information. Questions about this policy can go to{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
      </Typography>
    </ContentPage>
  );
}
