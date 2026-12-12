import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Disclaimer",
  description:
    "What Gov Benefit Guide is, what its listings can and cannot tell you, and why the official government source always controls.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <ContentPage
      title="Disclaimer"
      description="The limits of the information in this directory, and why the official source always controls."
      showUpdated
      lastUpdated="12 December 2026"
      relatedLinks={[
        {
          label: "Editorial policy",
          href: "/editorial-policy",
          description: "How every listing is sourced and reviewed.",
        },
        {
          label: "Corrections policy",
          href: "/corrections-policy",
          description: "How to report an error or an outdated listing.",
        },
        {
          label: "Terms of service",
          href: "/terms",
          description: "The rules for using this website.",
        },
      ]}
    >
      <Typography variant="h2" component="h2">
        General information only
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is a free, independent directory of government
        benefits, grants, discounts, and public support programs in the United
        States, Canada, the United Kingdom, and Australia. Everything on this
        site is general information published for research and reference. It is
        not a personal assessment of your situation, and it is not a substitute
        for the official rules of a program.
      </Typography>
      <Typography variant="body1" component="p">
        Listings summarize publicly available material so you can identify a
        program and reach its official page faster. They are written to be
        accurate at the time of review, but they are deliberately general:
        amounts, thresholds, deadlines, and documents are decided by the
        administering agency and can differ from our summary.
      </Typography>

      <Typography variant="h2" component="h2">
        Not a government agency
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is independent. It is not a government agency, is not
        funded by a government, and is not affiliated with, endorsed by, or
        acting for the United States, Canadian, United Kingdom, or Australian
        governments, or with any agency or program listed on the site. A link to
        an official website does not mean that the agency endorses this
        directory.
      </Typography>
      <Typography variant="body1" component="p">
        Nothing on this site is an official government statement, notice, or
        decision. If an official page and one of our listings disagree, the
        official page is correct and our listing will be corrected.
      </Typography>

      <Typography variant="h2" component="h2">
        No eligibility decision and no application help
      </Typography>
      <Typography variant="body1" component="p">
        We do not decide whether you qualify for a program, calculate what you
        would receive, predict the outcome of an application, submit an
        application for you, or contact an agency on your behalf. The benefit
        finder only matches a country and a plain-language topic to published
        listings; it is a discovery tool, not an eligibility check.
      </Typography>
      <Typography variant="body1" component="p">
        Only the administering agency can confirm eligibility and decide an
        application. If you need a decision, an update on a claim, or help with a
        form, contact the agency named on the program page. Applying directly to
        a program never requires using this directory.
      </Typography>

      <Typography variant="h2" component="h2">
        Accuracy and verification dates
      </Typography>
      <Typography variant="body1" component="p">
        Every published listing is required to name at least one official
        government source and show the date the information was last checked.
        That date tells you when a reviewer last compared the listing with the
        source. It is not a promise that the program has not changed since, and
        it is not a guarantee that the listing is free of errors.
      </Typography>
      <Typography variant="body1" component="p">
        The <Link href="/editorial-policy">editorial policy</Link> explains how
        listings are sourced and reviewed. Despite that process, a page can be
        incomplete, out of date, or wrong, and we do not warrant that any listing
        is accurate, complete, or current at the moment you read it.
      </Typography>

      <Typography variant="h2" component="h2">
        Programs change and can close
      </Typography>
      <Typography variant="body1" component="p">
        Government programs are revised, paused, defunded, renamed, or closed,
        often at short notice. A program may stop accepting applications while
        remaining on an official website, or a published amount may change
        between our review and your application. Check the official page for the
        current status before you rely on anything you read here.
      </Typography>

      <Typography variant="h2" component="h2">
        Official sources and external links
      </Typography>
      <Typography variant="body1" component="p">
        Listings link to official government sources and application portals, and
        may link to other public resources. Those websites are not under our
        control. We do not endorse their content and are not responsible for
        their accuracy, availability, security, or privacy practices. Once you
        follow a link, that website’s terms and privacy policy apply, and the
        agency is the authority for its own program.
      </Typography>

      <Typography variant="h2" component="h2">
        Free information and no paid help
      </Typography>
      <Typography variant="body1" component="p">
        The directory is free to use. We do not charge for listings, sell
        placements, display advertising, use affiliate links, or accept referral
        fees. We do not offer paid application help and do not sell leads.
        Government benefit applications generally do not require a payment to
        apply, so treat any request for one as suspicious.
      </Typography>
      <Typography variant="body1" component="p">
        If a page, email, or message claiming to be from this site asks you to pay
        for benefit information or for help applying, do not pay. Use the
        official source listed on the program page and report the message to us
        at{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
      </Typography>

      <Typography variant="h2" component="h2">
        Not professional advice
      </Typography>
      <Typography variant="body1" component="p">
        The directory does not provide legal, financial, tax, benefits,
        immigration, or medical advice, and using it does not create a
        professional-client relationship. A listing can help you find a program,
        but it cannot tell you how a rule applies to your circumstances. For
        advice about your situation, speak to the administering agency or a
        qualified adviser in the relevant country.
      </Typography>

      <Typography variant="h2" component="h2">
        Your responsibility before you apply
      </Typography>
      <Typography variant="body1" component="p">
        Before you apply, confirm the current rules, amounts, deadlines, and
        required documents on the official page. Apply only through the government
        service or office named there, keep a copy of what you submit, and note
        any reference number. Do not send Social Security, National Insurance,
        Social Insurance, or Tax File numbers, bank details, identity documents,
        or government account credentials to this site; we do not need them and
        cannot process an application.
      </Typography>

      <Typography variant="h2" component="h2">
        Errors and corrections
      </Typography>
      <Typography variant="body1" component="p">
        If a listing is wrong, out of date, or links to a page that has moved,
        email{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
        with the page URL, what is incorrect, and the official source that shows
        the correct information. The{" "}
        <Link href="/corrections-policy">corrections policy</Link> explains what
        happens next, including when a listing is corrected or removed.
      </Typography>

      <ContentTable
        caption="Who can answer your question?"
        columns={["Question","Go to"]}
        rows={[
          ["Do I qualify, how much can I receive, or is this program open?", "The official agency or its current program page."],
          ["How do I apply, check a payment, or challenge a decision?", "The official application channel or the contact details in your notice."],
          ["A listing here looks wrong or outdated.", <Link key="/corrections-policy" href="/corrections-policy">Report a correction to Gov Benefit Guide</Link>],
        ]}
      />

      <Typography variant="h2" component="h2">
        Limitation and contact
      </Typography>
      <Typography variant="body1" component="p">
        To the fullest extent permitted by law, we are not liable for losses
        arising from reliance on a listing, a change made by a government agency,
        an application outcome, or a third-party website linked from the
        directory. The{" "}
        <Link href="/terms">terms of service</Link> set out the full disclaimer
        and limitation of liability, and the{" "}
        <Link href="/privacy">privacy policy</Link> explains how the small amount
        of visitor data is handled.
      </Typography>
      <Typography variant="body1" component="p">
        Questions about this disclaimer can go to{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
        Please do not send sensitive identifiers or documents to that address.
      </Typography>
    </ContentPage>
  );
}
