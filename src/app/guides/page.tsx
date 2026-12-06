import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentPage, { ContentSection } from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Guides",
  description:
    "How to use the benefits directory, read a listing, prepare documents, apply through an official government service, and avoid benefit scams.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <ContentPage
      title="Guides"
      description="Practical notes on finding a program and applying safely."
      showUpdated
      lastUpdated="4 December 2026"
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
      <Typography variant="body1" component="p">
        This page explains how the directory is organised, how to read a listing
        without over-reading it, and what to do before and after you apply. It is
        general guidance about using the site and dealing with an official
        program. It is not legal, financial, or benefits advice, and it cannot
        tell you whether you qualify.
      </Typography>

      <ContentSection title="How the directory is organised">
        <Typography variant="body1" component="p">
          The site has three layers: a country, a topic, and a program. Country
          pages collect everything published for one country. Topic pages collect
          programs across countries for a subject such as housing or disability.
          A program page describes one benefit and links to its official source.
        </Typography>
        <Typography variant="body1" component="p">
          Start with the country you actually live in, because the same words can
          mean different programs in different places. “Child benefit”, “housing
          assistance”, and “disability support” are not interchangeable across the
          United States, Canada, the United Kingdom, and Australia.
        </Typography>
      </ContentSection>

      <ContentSection title="Start with your country">
        <Typography variant="body1" component="p">
          Open the country page, then choose the topic that best matches what you
          need. If you are unsure where a program belongs, try two or three
          related topics rather than one narrow label.
        </Typography>
        <Typography component="ul" variant="body1">
          <Typography component="li" variant="body1">
            <Link href="/country/united-states">United States</Link> — federal
            programs plus state-level support.
          </Typography>
          <Typography component="li" variant="body1">
            <Link href="/country/canada">Canada</Link> — federal programs plus
            provincial and territorial support.
          </Typography>
          <Typography component="li" variant="body1">
            <Link href="/country/united-kingdom">United Kingdom</Link> — reserved
            and devolved support across England, Scotland, Wales, and Northern
            Ireland.
          </Typography>
          <Typography component="li" variant="body1">
            <Link href="/country/australia">Australia</Link> — federal payments
            plus state and territory concessions.
          </Typography>
        </Typography>
      </ContentSection>

      <ContentSection title="Use a plain-language topic">
        <Typography variant="body1" component="p">
          The <Link href="/finder">benefit finder</Link> takes a short description
          such as “rent help”, “food”, “heating bill”, or “child benefit” and
          shows published programs related to that topic and country. It is a
          discovery tool: it does not score you, rank programs by your chance of
          success, or produce a decision. The order of results is not a judgment
          about you.
        </Typography>
        <Typography variant="body1" component="p">
          If the finder returns little, try a broader word. “Help with bills” will
          usually surface more than a very specific phrase, and you can narrow the
          results by topic afterwards on <Link href="/categories">categories</Link>.
        </Typography>
      </ContentSection>

      <ContentSection title="Read a listing in the right order">
        <Typography variant="body1" component="p">
          A program page is written to answer a few questions in a fixed order.
          Reading it that way stops a summary from being mistaken for a decision.
        </Typography>
        <Typography component="ol" variant="body1">
          <Typography component="li" variant="body1">
            What is the program for, and who administers it? The agency matters
            more than the name, because the agency controls the rules.
          </Typography>
          <Typography component="li" variant="body1">
            Who is it broadly intended for? Treat this as a description of the
            program, not a test you have passed or failed.
          </Typography>
          <Typography component="li" variant="body1">
            How is an application started? Look for the official portal, form, or
            local office named on the page.
          </Typography>
          <Typography component="li" variant="body1">
            What is the official source, and when was it last checked? The date
            tells you how fresh the summary is, not whether the program is open
            today.
          </Typography>
        </Typography>
        <Typography variant="body1" component="p">
          Then open the official source. If the official page and our summary
          disagree, the official page is correct.
        </Typography>
      </ContentSection>

      <ContentSection title="Decide whether an application is worth starting">
        <Typography variant="body1" component="p">
          A listing can help you rule a program in or out for further reading, but
          it cannot decide eligibility. Before spending time on an application,
          check the official page for the current rules on residence, income,
          household, age, disability, employment, or immigration status, and
          confirm that the program is open.
        </Typography>
        <Typography variant="body1" component="p">
          If a rule is ambiguous, ask the administering agency rather than relying
          on a summary, a forum, or this site. A short call or email before you
          apply can save a rejected application later.
        </Typography>
      </ContentSection>

      <ContentSection title="Documents to have ready">
        <Typography variant="body1" component="p">
          Most benefit applications ask for the same broad categories of evidence.
          The official page always controls the exact list, but these are common:
        </Typography>
        <Typography component="ul" variant="body1">
          <Typography component="li" variant="body1">
            Proof of identity, such as a passport, driving licence, or national
            identity document.
          </Typography>
          <Typography component="li" variant="body1">
            Proof of residence, such as a lease, utility bill, or local registration
            document.
          </Typography>
          <Typography component="li" variant="body1">
            Proof of income, such as payslips, a tax return, or a benefit letter.
          </Typography>
          <Typography component="li" variant="body1">
            Household details, such as who lives with you and their ages.
          </Typography>
          <Typography component="li" variant="body1">
            Bank details for a payment, only on the official application channel.
          </Typography>
          <Typography component="li" variant="body1">
            Program-specific evidence, such as a medical certificate, disability
            assessment, tenancy agreement, or utility account.
          </Typography>
        </Typography>
        <Typography variant="body1" component="p">
          Keep copies of what you submit. Do not send these documents to this
          site: we do not process applications and do not need them.
        </Typography>
      </ContentSection>

      <ContentSection title="Apply through the official channel only">
        <Typography variant="body1" component="p">
          Apply through the government service or office named on the program
          page. Check the address before you enter personal information, and be
          careful with search results and social media posts that imitate an
          agency. A legitimate application page is on an official government
          domain and does not ask you to pay a private company to submit a free
          form.
        </Typography>
        <Typography variant="body1" component="p">
          If a page asks for payment to “process”, “fast-track”, or “guarantee” a
          benefit, stop and verify it with the agency. The{" "}
          <Link href="/disclaimer">disclaimer</Link> explains why this directory
          does not charge and does not offer application help.
        </Typography>
      </ContentSection>

      <ContentSection title="Keep records and follow up">
        <Typography variant="body1" component="p">
          Save a copy of the completed application, note the date you submitted
          it, and record any reference or claim number. If the agency asks for
          more information, reply before the deadline it gives you and keep proof
          of posting or upload. If you move or change bank details, update the
          agency directly.
        </Typography>
        <Typography variant="body1" component="p">
          We cannot check the status of an application. Contact the administering
          agency with your reference number, because it is the only organisation
          that can see your claim.
        </Typography>
      </ContentSection>

      <ContentSection title="If you are refused or asked for more information">
        <Typography variant="body1" component="p">
          Read the decision letter carefully. It should explain the reason, the
          deadline for a review or appeal, and how to ask for one. Missing a
          deadline can end the process, so note the date immediately. If the
          letter is unclear, ask the agency to explain it before the deadline
          passes.
        </Typography>
        <Typography variant="body1" component="p">
          A refusal is not a statement about this directory, and this site cannot
          appeal on your behalf. Free or low-cost advice may be available from a
          community advice service, a legal aid office, a disability advocacy
          organisation, or a public library in your area.
        </Typography>
      </ContentSection>

      <ContentSection title="Avoid benefit scams">
        <Typography variant="body1" component="p">
          Benefit scams usually ask for something a real agency does not need, or
          promise something a real agency cannot promise. Warning signs include:
        </Typography>
        <Typography component="ul" variant="body1">
          <Typography component="li" variant="body1">
            A fee to apply, to release a payment, or to “unlock” a benefit.
          </Typography>
          <Typography component="li" variant="body1">
            A guarantee that you will qualify or receive a specific amount.
          </Typography>
          <Typography component="li" variant="body1">
            A request for your Social Security, National Insurance, Social
            Insurance, or Tax File number, bank password, or one-time code by
            email, text, or social media.
          </Typography>
          <Typography component="li" variant="body1">
            Pressure to act immediately, or a threat that a payment will be lost.
          </Typography>
          <Typography component="li" variant="body1">
            A link that imitates a government domain but does not match it.
          </Typography>
        </Typography>
        <Typography variant="body1" component="p">
          Verify the program on the official source linked from the listing. If a
          message claims to come from this site and asks for payment or sensitive
          data, it is not from us; report it to{" "}
          <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>.
        </Typography>
      </ContentSection>

      <ContentSection title="Getting help with a form">
        <Typography variant="body1" component="p">
          If a form is difficult to complete, the agency may offer telephone,
          in-person, or translated help. Ask for the option you need and, where
          available, for a reasonable adjustment. A trusted family member, a
          community worker, or a local advice service can also help you read a
          form, as long as you are comfortable sharing the information with them.
        </Typography>
        <Typography variant="body1" component="p">
          If the barrier is on this website rather than on the official form, the{" "}
          <Link href="/accessibility">accessibility page</Link> explains how to
          report it.
        </Typography>
      </ContentSection>

      <ContentSection title="What a listing cannot tell you">
        <Typography variant="body1" component="p">
          A listing cannot confirm eligibility, predict an outcome, calculate a
          payment, or tell you how a rule applies to your circumstances. It also
          cannot tell you that a program will still be open when you apply. Those
          limits are set out in the <Link href="/disclaimer">disclaimer</Link>,
          and the <Link href="/editorial-policy">editorial policy</Link> explains
          how the information is sourced and reviewed.
        </Typography>
      </ContentSection>
    </ContentPage>
  );
}
