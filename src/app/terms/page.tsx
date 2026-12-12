import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ContentTable from "@/components/layout/content-table";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms of Service",
  description:
    "The terms for using Gov Benefit Guide, an independent government benefits directory that does not assess eligibility or submit applications.",
  path: "/terms",
});

function List({ items }: { items: ReactNode[] }) {
  return (
    <Box component="ul">
      {items.map((item, index) => (
        <Typography component="li" variant="body1" key={index}>
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export default function TermsPage() {
  return (
    <ContentPage
      title="Terms of service"
      description="The rules for using this independent directory, and the limits of what it can tell you."
      showUpdated
      lastUpdated="12 December 2026"
    >
      <Typography variant="h2" component="h2">
        Acceptance of these terms
      </Typography>
      <Typography variant="body1" component="p">
        These terms apply when you use Gov Benefit Guide (govbenefitguide.com),
        including its pages, search, benefit finder, and links. By using the site,
        you agree to these terms. If you do not agree, do not use the site. If you
        are under 18, use the directory with a parent or guardian.
      </Typography>
      <Typography variant="body1" component="p">
        “We”, “us”, and “our” mean the operator of Gov Benefit Guide. These terms
        cover this website only. They do not cover the official government websites
        and application portals that the directory links to.
      </Typography>

      <Typography variant="h2" component="h2">
        About the service
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is a free, independent directory of government benefits,
        grants, discounts, and public support programs in the United States, Canada,
        the United Kingdom, and Australia. It organizes publicly available
        information so you can find a program and its official application page
        faster.
      </Typography>
      <Typography variant="body1" component="p">
        The benefit finder is a discovery tool. It matches a country and a
        plain-language topic to published listings. It does not calculate an amount,
        score your eligibility, rank programs by your chances of success, or produce
        a decision. The order of results is not a judgment about your eligibility or
        about the quality of a program. Listings are summaries; the official rules
        and application process are on the source website linked from each page.
      </Typography>

      <Typography variant="h2" component="h2">
        Not a government agency
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is independent. It is not a government agency and is not
        affiliated with, endorsed by, or acting for the United States, Canadian,
        United Kingdom, or Australian governments, or with any agency or program
        listed on the site. A link to an official website does not mean that the
        agency endorses this directory, and nothing on this site should be read as
        an official government statement.
      </Typography>

      <Typography variant="h2" component="h2">
        Information, not advice or a decision
      </Typography>
      <Typography variant="body1" component="p">
        The directory provides general information only. It is not legal, financial,
        tax, benefits, immigration, or medical advice, and it does not create a
        professional-client relationship. We do not decide whether you qualify for a
        program, calculate what you will receive, submit an application for you,
        contact an agency on your behalf, or guarantee that a program is open,
        funded, or accepting applications.
      </Typography>
      <Typography variant="body1" component="p">
        Only the administering agency can decide an application. If a listing and an
        official source disagree, the official source controls. Before you apply,
        check the current rules, amounts, deadlines, and documents on the official
        page. Applying directly to a program does not require using this directory.
      </Typography>

      <Typography variant="h2" component="h2">
        Official sources and verification dates
      </Typography>
      <Typography variant="body1" component="p">
        Every published listing is required to name at least one official
        government source and show the date the information was last checked. That
        date tells you when a reviewer last compared the listing with the source; it
        is not a promise that the program has not changed since. Program rules,
        payment amounts, and deadlines change frequently.
      </Typography>
      <Typography variant="body1" component="p">
        We may correct, update, or remove a listing when a source changes or a
        program closes. If you find an error, email{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
        with the page URL, what is wrong, and a link to the official source. The{" "}
        <Link href="/corrections-policy">corrections policy</Link> explains what
        happens next.
      </Typography>

      <Typography variant="h2" component="h2">
        Free service, no referrals, and no paid placement
      </Typography>
      <Typography variant="body1" component="p">
        The directory is free to use. We do not charge for listings, sell
        placements, display advertising, use affiliate links, or receive referral
        fees or commission. We do not connect you with insurance brokers, agents,
        attorneys, or other paid specialists, and we do not sell leads. No agency or
        program can pay for a more favourable description or a higher position.
      </Typography>
      <Typography variant="body1" component="p">
        We do not operate a partner or embedding program. If that changes, any
        partner arrangement will be described on the site and governed by separate
        terms before it starts. We do not ask you to pay for government benefit
        information or for help applying. Treat any message claiming otherwise as
        suspicious.
      </Typography>

      <Typography variant="h2" component="h2">
        Information you provide
      </Typography>
      <Typography variant="body1" component="p">
        The public site does not ask for household, income, age, health, disability,
        citizenship, or immigration information, and it does not have accounts,
        contact forms, saved benefits, or an eligibility questionnaire. If you email
        us, you are responsible for what you send and for making sure you have the
        right to share it. Do not send Social Security, National Insurance, Social
        Insurance, or Tax File numbers, bank or card details, identity documents,
        medical records, or government account credentials. We do not need them and
        cannot process an application for you.
      </Typography>
      <Typography variant="body1" component="p">
        We use an email only to answer it, correct a listing, or fix a technical or
        accessibility problem. Do not use the contact address to submit unlawful,
        misleading, or confidential third-party material. Our{" "}
        <Link href="/privacy">privacy policy</Link> explains how email and technical
        data are handled.
      </Typography>

      <Typography variant="h2" component="h2">
        Acceptable use
      </Typography>
      <Typography variant="body1" component="p">
        You may browse, search, print pages, and share links for personal,
        non-commercial use. You agree not to:
      </Typography>
      <List
        items={[
          "Scrape, crawl, or copy the site at scale, or bypass rate limits, robots rules, or other technical controls.",
          "Use bots, scripts, or automated requests in a way that degrades the site or imposes an unreasonable load.",
          "Probe, scan, or attempt to gain unauthorised access to the site, its database, or another user’s information.",
          "Introduce malware, interfere with the site’s security or availability, or attempt to disrupt it.",
          "Misrepresent the directory as a government service, or use its name or links in a way that implies government endorsement.",
          "Use the site for fraud, deception, or any unlawful purpose, including misleading someone about a program or an application.",
          "Remove ownership notices, frame the site as your own, or mirror it without written permission.",
        ]}
      />
      <Typography variant="body1" component="p">
        We may restrict or block access, or report conduct to the relevant
        authorities, if we believe these rules have been broken or the site is being
        harmed.
      </Typography>

      <Typography variant="h2" component="h2">
        Intellectual property
      </Typography>
      <Typography variant="body1" component="p">
        The site’s original descriptions, layout, design, and code are owned by the
        operator or used with permission. You may view, print, and share links to
        pages for personal, non-commercial use, and you may quote a short extract
        with attribution and a link. You may not republish substantial parts, create
        a competing database from the listings, resell the content, or extract it
        systematically without written permission.
      </Typography>
      <Typography variant="body1" component="p">
        Government material linked from the site remains subject to the terms of
        the source website. Agency names, logos, and program names belong to their
        owners. “Gov Benefit Guide” is the name of this directory; it may not be used
        to suggest that an agency, program, or partner endorses you or your service.
      </Typography>

      <Typography variant="h2" component="h2">
        Links to other websites
      </Typography>
      <Typography variant="body1" component="p">
        Listings link to official government sources and application portals, and
        may link to other public resources. Those sites are not under our control.
        We do not endorse their content, and we are not responsible for their
        accuracy, availability, security, or privacy practices. Once you follow a
        link, that website’s terms and privacy policy apply. Check the official page
        before you apply or share personal information.
      </Typography>

      <Typography variant="h2" component="h2">
        Availability and changes to the service
      </Typography>
      <Typography variant="body1" component="p">
        We may add, change, suspend, or remove pages, listings, or features at any
        time without notice. We do not guarantee that the site will always be
        available, that every program will be listed, or that a listing will remain
        online. We are not obligated to publish a particular program or to keep a
        page current, although the{" "}
        <Link href="/editorial-policy">editorial policy</Link> explains how listings
        are reviewed and updated.
      </Typography>

      <Typography variant="h2" component="h2">
        Disclaimer of warranties
      </Typography>
      <Typography variant="body1" component="p">
        The site is provided “as is” and “as available”. To the fullest extent
        permitted by law, we disclaim all warranties, express or implied, including
        warranties of accuracy, completeness, fitness for a particular purpose,
        non-infringement, and uninterrupted or error-free operation. We do not
        warrant that the site is free of viruses or harmful components, or that any
        listing reflects the current rules at the moment you read it.
      </Typography>
      <Typography variant="body1" component="p">
        Some jurisdictions do not allow certain warranty exclusions, so parts of
        this section may not apply to you. Nothing in these terms excludes a
        warranty or right that cannot lawfully be excluded.
      </Typography>

      <Typography variant="h2" component="h2">
        Limitation of liability
      </Typography>
      <Typography variant="body1" component="p">
        To the fullest extent permitted by law, we are not liable for indirect,
        incidental, special, consequential, or punitive damages, or for lost profits,
        lost data, lost opportunity, missed deadlines, or benefits you did not
        receive. This includes losses arising from reliance on a listing, a change
        made by a government agency, an application outcome, or a third-party website
        linked from the directory.
      </Typography>
      <Typography variant="body1" component="p">
        Where liability cannot be excluded, our total liability for all claims
        relating to the site will not exceed USD 100. This cap does not apply to
        liability that cannot be limited by law, such as fraud, wilful misconduct, or
        death or personal injury caused by negligence. Because the service is free,
        you accept that this allocation of risk is reasonable.
      </Typography>

      <Typography variant="h2" component="h2">
        Privacy
      </Typography>
      <Typography variant="body1" component="p">
        Your use of the site is also governed by our{" "}
        <Link href="/privacy">privacy policy</Link>, which explains the technical
        data, search terms, cookies, and email handling described there. We do not
        maintain a separate consumer health data policy because the public site does
        not collect health, disability, or insurance information. If we add a health
        feature that collects that data, we will publish the relevant notice and
        update these terms before it starts.
      </Typography>

      <Typography variant="h2" component="h2">
        Text messages and phone numbers
      </Typography>
      <Typography variant="body1" component="p">
        The public site does not ask for a phone number or operate an SMS, marketing
        call, or automated call programme. There is no texting opt-in on this site,
        so the STOP, HELP, message-frequency, and carrier terms that apply to SMS
        campaigns do not currently apply. If we launch a text programme, we will
        publish its terms, including how to stop, before any message is sent.
      </Typography>

      <ContentTable
        caption="Using the site safely"
        columns={["If you are…","What to do"]}
        rows={[
          ["Browsing listings", "Use them for general information and check current rules with the agency."],
          ["Applying or appealing", "Follow the agency\'s instructions, use its secure channel and check any deadline on the official notice."],
          ["Reporting an error", <>Use <Link key="/contact" href="/contact">Contact us</Link> and share the page URL without identity or case documents.</>],
        ]}
      />

      <Typography variant="h2" component="h2">
        Changes to these terms
      </Typography>
      <Typography variant="body1" component="p">
        We may update these terms when the site changes. The date at the top shows
        when they were last revised. If a change is material, we will describe it on
        this page before or when it takes effect. Continued use after the updated
        terms are posted means you accept them. If you do not agree, stop using the
        site.
      </Typography>

      <Typography variant="h2" component="h2">
        Governing law and consumer rights
      </Typography>
      <Typography variant="body1" component="p">
        Applicable law determines which consumer protections and courts are available to you. These terms do not take away protections or remedies that cannot lawfully be waived.
      </Typography>
      <Typography variant="body1" component="p">
        Nothing in these terms excludes or limits liability or rights that cannot
        lawfully be excluded or limited. If any provision is found unenforceable, the
        rest of these terms remain in effect, and the unenforceable provision will be
        limited to the minimum extent necessary.
      </Typography>

      <Typography variant="h2" component="h2">
        Entire agreement
      </Typography>
      <Typography variant="body1" component="p">
        These terms, together with the privacy policy and the other policy pages
        linked in the site footer, are the entire agreement between you and us about
        the website. They replace any earlier understanding on the same subject. If
        we do not enforce a provision on one occasion, that does not waive our right
        to enforce it later.
      </Typography>

      <Typography variant="h2" component="h2">
        Contact us
      </Typography>
      <Typography variant="body1" component="p">
        Questions about these terms can go to{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
        For a listing correction, include the page URL, what is wrong, and the
        official source that shows the correct information. For accessibility
        problems, see the{" "}
        <Link href="/accessibility">accessibility page</Link>. Please do not send
        sensitive identifiers or documents to this address.
      </Typography>
    </ContentPage>
  );
}
