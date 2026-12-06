import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Gov Benefit Guide handles technical data, search terms, cookies, and email, and the privacy rights of visitors in the United States, Canada, the United Kingdom, and Australia.",
  path: "/privacy",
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

export default function PrivacyPage() {
  return (
    <ContentPage
      title="Privacy policy"
      description="What this website collects, what it never asks for, and how the small amount of data it handles is protected."
      showUpdated
      lastUpdated="4 December 2026"
    >
      <Typography variant="h2" component="h2">
        Overview
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide (govbenefitguide.com) is an independent directory of
        government benefits, grants, and public support programs in the United
        States, Canada, the United Kingdom, and Australia. It is not a government
        agency and is not affiliated with any government. Every listing links to an
        official government source, and applications are completed only on the
        official program website.
      </Typography>
      <Typography variant="body1" component="p">
        The site is built to work without an account and without an eligibility
        screener. You can browse, search, and filter programs without giving us your
        name, email address, phone number, income, household details, health
        information, or immigration status. We do not ask for those details, and
        there is no form on the public site that submits them to us.
      </Typography>
      <Typography variant="body1" component="p">
        The only visitor information we handle is the technical data needed to
        deliver pages and keep the site secure, the search or filter terms you
        choose, and anything you voluntarily send us by email. This policy explains
        what is collected, why, who processes it, how long it is kept, and the
        choices you have. It applies to this website, not to the government websites
        it links to.
      </Typography>

      <Typography variant="h2" component="h2">
        Information we collect
      </Typography>

      <Typography variant="h3" component="h3">
        Information you send us
      </Typography>
      <Typography variant="body1" component="p">
        There are no contact forms, newsletters, accounts, or saved-benefit features
        on the public site. If you email{" "}
        <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>,
        we receive your email address, your name if you sign the message, and
        whatever you write, including any attachments. We use that only to answer
        you, correct a listing, or fix an accessibility or technical problem.
      </Typography>
      <Typography variant="body1" component="p">
        Please do not email Social Security, National Insurance, Social Insurance,
        or Tax File numbers, bank or card details, copies of identity documents,
        medical records, or government account credentials. We do not need them and
        cannot process an application on your behalf. If you have already sent
        something sensitive, ask us to delete it.
      </Typography>

      <Typography variant="h3" component="h3">
        Search terms and filter selections
      </Typography>
      <Typography variant="body1" component="p">
        When you use the search box or the benefit finder, the words you type and the
        country or topic you select are placed in the page address, for example{" "}
        <code>/search?q=housing</code> or{" "}
        <code>/finder?country=us&amp;need=disability-support</code>. They are used to
        fetch and display matching listings. They are not saved to an account or a
        visitor profile, because the site has neither.
      </Typography>
      <Typography variant="body1" component="p">
        Two things follow from this. First, because the terms are in the address,
        they may be saved in your browser history and may be visible to anyone with
        access to your device. Second, the address is part of the request our hosting
        provider receives, so search and filter terms may appear in short-lived
        server or content-delivery logs alongside your IP address. Some topics can
        imply something sensitive, such as a disability, low income, or housing
        difficulty. We do not use those terms to infer anything about you, build a
        profile, or target advertising, but you may prefer to use a private window
        if that matters to you.
      </Typography>
      <Typography variant="body1" component="p">
        To return results, our server sends the search term to our database
        provider, Supabase, as part of the query. That request comes from our server,
        not from your browser, and it is not linked to your name, email address, or
        IP address.
      </Typography>

      <Typography variant="h3" component="h3">
        Technical and log data
      </Typography>
      <Typography variant="body1" component="p">
        Like any website, the servers that deliver this site automatically receive
        limited technical information: your IP address, browser type and version,
        device and operating-system type, the page or file requested, the page that
        referred you (when your browser sends it), the date and time, and the
        response status. This information is generated by the request itself and is
        used to serve pages, keep the site available, prevent abuse, and diagnose
        errors. It is not used to identify you personally or to build an advertising
        profile.
      </Typography>

      <Typography variant="h3" component="h3">
        What we do not collect
      </Typography>
      <List
        items={[
          "Your name, email address, or phone number, unless you choose to email us.",
          "Social Security, National Insurance, Social Insurance, or Tax File numbers.",
          "Bank account, card, or payment details. The site does not accept payments.",
          "Passports, birth certificates, or other identity documents.",
          "Government account usernames, passwords, or one-time codes.",
          "Income, household size, age, employment status, disability status, health or insurance information, or citizenship or immigration status.",
          "Your home address or precise location. We do not ask for it.",
          "Application answers, uploaded documents, or screening results. There is no eligibility screener on this site.",
        ]}
      />

      <Typography variant="h2" component="h2">
        How we use information
      </Typography>
      <Typography variant="body1" component="p">
        We use the limited information described above to:
      </Typography>
      <List
        items={[
          "Deliver the pages, search results, and listings you request.",
          "Run the search and filter features and return matching programs.",
          "Keep the site secure and available, including bot protection, abuse prevention, and error diagnosis.",
          "Respond to your email, correct a listing, or address an accessibility problem.",
          "Understand, in aggregate, which pages and topics are useful, so the directory can be improved. We do not currently run an analytics product that profiles individual visitors.",
          "Comply with the law or respond to a lawful request.",
        ]}
      />
      <Typography variant="body1" component="p">
        We do not use your information to decide whether you qualify for a program,
        to make automated decisions about you, to predict your behaviour, to train an
        artificial-intelligence model, or to send you marketing. We do not sell or
        rent personal information, and we do not share it with advertising networks,
        data brokers, lead-generation partners, or government agencies.
      </Typography>

      <Typography variant="h2" component="h2">
        Legal bases for UK and EU visitors
      </Typography>
      <Typography variant="body1" component="p">
        Where the UK GDPR or EU GDPR applies, we rely on these legal bases:
      </Typography>
      <List
        items={[
          "Legitimate interests: serving the website, keeping it secure, preventing abuse, diagnosing faults, and responding to messages you send us. These interests are limited to running an information directory and do not involve profiling or advertising.",
          "Legal obligation: keeping or disclosing information when the law requires it.",
          "Consent: only where we specifically ask for it. We do not currently ask for consent because we do not set optional analytics or advertising cookies.",
        ]}
      />
      <Typography variant="body1" component="p">
        We do not intentionally collect special-category data such as health,
        disability, or financial information. A search term can suggest a topic of
        interest, but we do not use it to infer a health condition or any other
        characteristic, and we do not store it against an identity.
      </Typography>

      <Typography variant="h2" component="h2">
        When we share information
      </Typography>
      <Typography variant="body1" component="p">
        We share information only in the limited situations below:
      </Typography>
      <List
        items={[
          "Service providers. Our hosting, content-delivery, database, security, and email providers process data on our behalf so the site can function. They are not permitted to use it for their own advertising or to sell it.",
          "Legal and safety. We may disclose information if required by law, legal process, or a lawful request from a public authority, or where necessary to protect the rights, safety, or security of the site, our readers, or others.",
          "Business transfer. If the directory is sold, merged, or transferred, information may be transferred as part of that transaction, subject to this policy and applicable law.",
        ]}
      />
      <Typography variant="body1" component="p">
        We do not sell personal information for money. We do not share individual
        search terms, browsing data, or email contents with advertisers, government
        agencies, or referral partners. We may publish aggregate, non-identifying
        information, such as the number of published programs, but that cannot
        identify a visitor.
      </Typography>

      <Typography variant="h2" component="h2">
        Service providers and international transfers
      </Typography>
      <Typography variant="body1" component="p">
        The site is hosted on Vercel, and directory content is stored in Supabase.
        A content-delivery network may sit in front of the site, and email sent to
        our contact address is handled by our email provider. These providers have
        their own privacy policies and process data under their own terms. We choose
        providers that offer data-processing terms and, where required, standard
        contractual clauses for international transfers.
      </Typography>
      <Typography variant="body1" component="p">
        The hosting and database providers are global companies, so technical data
        may be processed in the United States and other countries where they operate.
        Where the law requires safeguards for a transfer out of the UK, the EU,
        Canada, or Australia, we rely on those provider safeguards. Links to
        government websites are not service providers; once you follow one, that
        website’s own privacy policy applies.
      </Typography>

      <Typography variant="h2" component="h2">
        Data retention
      </Typography>
      <Typography variant="body1" component="p">
        We keep visitor data for as short a time as the purpose requires:
      </Typography>
      <List
        items={[
          "Search and filter terms: used for the request and not stored by the application in a database or profile. They may remain in short-lived hosting, content-delivery, or database-provider request logs under the provider’s retention period, after which they are deleted or aggregated.",
          "Server and security logs: retained for the short period set by our hosting or content-delivery provider for security, troubleshooting, and abuse prevention. We do not maintain a separate long-term archive of visitor logs.",
          "Emails you send us: kept for as long as needed to handle your request and keep a record of corrections, then deleted unless we need to keep them for a legal claim or a legal obligation.",
          "Application data: none, because the public site has no accounts, saved benefits, eligibility questionnaire, or application submission.",
        ]}
      />
      <Typography variant="body1" component="p">
        If you ask us to delete an email you sent, we will do so unless we are
        required to keep it. Some provider logs expire on a fixed schedule; once they
        have expired, there is nothing left to delete.
      </Typography>

      <Typography variant="h2" component="h2">
        How we protect information
      </Typography>
      <Typography variant="body1" component="p">
        The site is served over encrypted HTTPS/TLS connections. Public database
        access is read-only and limited to published content by row-level security;
        no privileged database key is sent to the browser. Access to any personal
        data, such as an email you send, is limited to the people who need it to
        respond. We do not store the sensitive identifiers listed above, so there is
        no store of Social Security numbers, bank details, or medical records to
        breach.
      </Typography>
      <Typography variant="body1" component="p">
        No website or transmission method is completely secure. If you believe
        something you sent us has been exposed, contact us so we can investigate. Do
        not send sensitive information by email in the first place.
      </Typography>

      <Typography variant="h2" component="h2">
        Cookies and similar technologies
      </Typography>
      <Typography variant="body1" component="p">
        A cookie is a small text file that a website stores in your browser. The
        public site does not set analytics, advertising, preference, or consent
        cookies. It does not use <code>localStorage</code> or{" "}
        <code>sessionStorage</code>, advertising pixels, social plug-ins, or
        cross-site tracking. Fonts are served from this site rather than requested
        from Google when a page loads.
      </Typography>
      <Typography variant="body1" component="p">
        Two limited exceptions may apply. If a member of our team signs in to an
        authenticated area, Supabase may set a session cookie for that sign-in; it is
        not set for ordinary visitors. Our hosting or content-delivery provider may
        also set a short-lived security cookie to distinguish browsers from
        automated traffic. That cookie is strictly necessary for security and is not
        used to track you across other websites.
      </Typography>
      <Typography variant="body1" component="p">
        You can block or delete cookies in your browser settings. The public pages
        will still work. Because we do not sell or share personal information or run
        interest-based advertising, there is no advertising opt-out to exercise, and
        Global Privacy Control or Do Not Track signals do not change anything on
        this site. If we add optional analytics or advertising in future, we will
        describe the cookies, their retention, and their providers here, and we will
        ask for consent before loading non-essential cookies where the law requires
        it.
      </Typography>

      <Typography variant="h2" component="h2">
        Advertising, referrals, and compensation
      </Typography>
      <Typography variant="body1" component="p">
        The site does not display advertising, use an advertising network, publish
        sponsored listings, or use affiliate or referral links. We do not receive
        commission or payment for connecting you with a professional, insurer,
        broker, or advocacy service, and we do not sell leads. No agency or program
        can pay for placement or for a more favourable description.
      </Typography>
      <Typography variant="body1" component="p">
        Browsing and using the directory is free. We do not ask for payment to help
        with an application. If any page or message claiming to be from this site
        asks you to pay for benefit information or for help applying, treat it as
        suspicious and use the official source listed on the program page.
      </Typography>

      <Typography variant="h2" component="h2">
        Text messages and phone numbers
      </Typography>
      <Typography variant="body1" component="p">
        We do not collect mobile phone numbers and do not send text messages,
        marketing calls, or automated calls. There is no SMS opt-in on this site. If
        that changes, we will add a separate notice explaining the program, the
        message frequency, and how to stop, and we will honour STOP and HELP
        requests.
      </Typography>

      <Typography variant="h2" component="h2">
        Links to government and other websites
      </Typography>
      <Typography variant="body1" component="p">
        Listings link to official government sources and application portals. Those
        links open in a new tab and are set not to send the address of the page you
        came from through the <code>Referer</code> header. As with any web request,
        the destination still receives your IP address and browser details, and it
        may set its own cookies. We do not control those websites, and their privacy
        policies apply once you leave this site.
      </Typography>

      <Typography variant="h2" component="h2">
        Children’s privacy
      </Typography>
      <Typography variant="body1" component="p">
        This is a general-audience information directory for adults researching
        programs for themselves or their household. It is not directed at children,
        and it does not offer accounts or collect personal information from children.
        We do not knowingly collect information from anyone under 13, or under the
        higher age set by local law where that applies. If you believe a child has
        sent us personal information by email, contact us and we will delete it.
      </Typography>

      <Typography variant="h2" component="h2">
        Your privacy rights
      </Typography>
      <Typography variant="body1" component="p">
        Depending on where you live, you may have the right to access the personal
        information we hold about you, correct it, delete it, receive a copy, restrict
        or object to certain processing, withdraw consent, or complain to a privacy
        regulator. You also have the right not to be discriminated against for
        exercising these rights.
      </Typography>
      <Typography variant="body1" component="p">
        To make a request, email{" "}
        <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>{" "}
        with “Privacy request” in the subject line. Because the site does not have
        accounts or visitor profiles, we may hold little or nothing that can be
        linked to you. If we do hold an email you sent, we may ask you to confirm that
        you can receive mail at that address before we act. We respond within the
        time required by applicable law, generally within 30 days, and we will explain
        if we need more time or cannot locate any data.
      </Typography>

      <Typography variant="h3" component="h3">
        California (CCPA/CPRA)
      </Typography>
      <Typography variant="body1" component="p">
        If you are a California resident, you have the right to know what personal
        information we collect, request deletion or correction, and opt out of the
        sale or sharing of personal information. We do not sell or share personal
        information as those terms are defined by the CCPA/CPRA, and we have not done
        so in the past 12 months, so there is no sale or sharing to opt out of. We do
        not collect sensitive personal information for the purpose of inferring
        characteristics. We will not discriminate against you for making a request.
        You may use an authorised agent, and we will respond within 45 days, with one
        45-day extension where allowed.
      </Typography>

      <Typography variant="h3" component="h3">
        United Kingdom and European Union
      </Typography>
      <Typography variant="body1" component="p">
        If you are in the UK or the EU, you have the rights described above under the
        UK GDPR or GDPR, including access, rectification, erasure, restriction,
        objection, portability, and withdrawal of consent. You may lodge a complaint
        with the UK Information Commissioner’s Office (ICO) or your local supervisory
        authority. We do not carry out automated decision-making or profiling, and we
        do not use non-essential cookies without consent.
      </Typography>

      <Typography variant="h3" component="h3">
        Canada
      </Typography>
      <Typography variant="body1" component="p">
        If you are in Canada, the Personal Information Protection and Electronic
        Documents Act (PIPEDA) gives you the right to access and correct personal
        information and to challenge our compliance. You may contact the Office of
        the Privacy Commissioner of Canada. Quebec residents may have additional
        rights under provincial privacy law.
      </Typography>

      <Typography variant="h3" component="h3">
        Australia
      </Typography>
      <Typography variant="body1" component="p">
        If you are in Australia, the Privacy Act 1988 (Cth) and the Australian
        Privacy Principles give you the right to access and correct personal
        information and to complain about how we handle it. You may contact the
        Office of the Australian Information Commissioner (OAIC).
      </Typography>

      <Typography variant="h2" component="h2">
        Changes to this policy
      </Typography>
      <Typography variant="body1" component="p">
        We may update this policy when the site changes. The date at the top shows
        when it was last revised. If a change is material, such as adding accounts,
        analytics, advertising, email guides, or a new category of personal
        information, we will describe the change on this page before or when it takes
        effect. We do not maintain a mailing list, so we cannot notify visitors by
        email.
      </Typography>

      <Typography variant="h2" component="h2">
        Contact us
      </Typography>
      <Typography variant="body1" component="p">
        Questions about this policy or how the site handles data can go to{" "}
        <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>.
        For a correction to a listing, include the page URL, what is wrong, and a
        link to the official source that shows the correct information; see the{" "}
        <Link href="/corrections-policy">corrections policy</Link>. For how listings
        are sourced and reviewed, see the{" "}
        <Link href="/editorial-policy">editorial policy</Link>. Please do not send
        sensitive identifiers or documents to this address.
      </Typography>
    </ContentPage>
  );
}
