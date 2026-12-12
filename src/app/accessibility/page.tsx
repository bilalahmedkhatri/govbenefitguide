import { CONTACT_EMAIL, contactHref } from "@/lib/contact";
import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import Link from "next/link";
import ContentTable from "@/components/layout/content-table";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility",
  description:
    "How Gov Benefit Guide approaches accessibility, what is currently implemented, known limitations, and how to report a barrier.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <ContentPage
      title="Accessibility"
      description="Our approach to making the directory usable for everyone."
      showUpdated
      lastUpdated="12 December 2026"
      relatedLinks={[
        {
          label: "Contact",
          href: "/contact",
          description: "Report a barrier or ask a question.",
        },
        {
          label: "Corrections policy",
          href: "/corrections-policy",
          description: "How reports are reviewed and resolved.",
        },
        {
          label: "Privacy policy",
          href: "/privacy",
          description: "What the site collects and what it never asks for.",
        },
      ]}
    >
      <Typography variant="h2" component="h2">
        Our commitment
      </Typography>
      <Typography variant="body1" component="p">
        Gov Benefit Guide is an information directory, and information is only
        useful if people can reach it. The site is built to work with a keyboard,
        a screen reader, magnification, and a small screen, and it does not rely
        on colour alone or on mouse-only controls. Accessibility is treated as part
        of the content work, not as a separate feature.
      </Typography>
      <Typography variant="body1" component="p">
        The public site has no accounts, no timed steps, no CAPTCHA, no
        auto-playing media, and no multi-step forms. That removes several common
        barriers, but it does not make the site automatically accessible, and we
        do not claim that it is perfect.
      </Typography>

      <Typography variant="h2" component="h2">
        Standard we aim for
      </Typography>
      <Typography variant="body1" component="p">
        We aim toward the <a href="https://www.w3.org/TR/WCAG22/" rel="noreferrer" referrerPolicy="no-referrer">Web Content Accessibility Guidelines (WCAG) 2.2</a> at Level AA. We do not claim full conformance or independent certification.
      </Typography>

      <Typography variant="h2" component="h2">
        What is implemented
      </Typography>
      <Typography component="ul" variant="body1">
        <Typography component="li" variant="body1">
          A skip link that moves focus to the main content, and landmark regions
          for the header, navigation, main content, and footer.
        </Typography>
        <Typography component="li" variant="body1">
          One main heading per page, with headings in a logical order and page
          sections marked up as sections rather than styled paragraphs.
        </Typography>
        <Typography component="li" variant="body1">
          Keyboard-operable navigation, menus, search, and filters, with visible
          focus on interactive controls.
        </Typography>
        <Typography component="li" variant="body1">
          Labelled search, country, and category controls, so a screen reader
          announces what each field is for.
        </Typography>
        <Typography component="li" variant="body1">
          Text and interface colours chosen for readable contrast, with links
          distinguishable from surrounding text by more than colour alone.
        </Typography>
        <Typography component="li" variant="body1">
          Layouts that reflow on narrow screens and respond to browser text
          resizing rather than locking content to a fixed width.
        </Typography>
        <Typography component="li" variant="body1">
          Descriptive link text and page titles, so a link or a browser tab makes
          sense out of context.
        </Typography>
        <Typography component="li" variant="body1">
          The home page program strip scrolls by default. Use its Pause button to stop it, or enable reduced motion in your device settings.
        </Typography>
      </Typography>

      <Typography variant="h2" component="h2">
        How the site is tested
      </Typography>
      <Typography variant="body1" component="p">
        Prelaunch checks cover headings, keyboard navigation, visible focus, and layout at narrow screen sizes. This does not replace a complete assistive-technology or conformance evaluation.
      </Typography>
      <Typography variant="body1" component="p">
        Automated checks can catch missing labels or low contrast, but they cannot
        tell whether a page makes sense when it is read aloud. Manual checks and
        reader reports are the more useful signal, which is why the reporting
        route below matters.
      </Typography>

      <ContentTable
        caption="If you run into a barrier"
        columns={["Barrier","What to try or report"]}
        rows={[
          ["Keyboard or focus problem", "Tell us which page and control were affected and what happened after you pressed Tab or Enter."],
          ["Table or text hard to read", "Tell us your browser, zoom or text size, and the page. Wide tables can be scrolled within their own region."],
          ["Government form or PDF is inaccessible", "Ask the agency for an accessible version. We can help locate the public agency contact."],
        ]}
      />

      <Typography variant="h2" component="h2">
        Known limitations
      </Typography>
      <Typography variant="body1" component="p">
        The directory links to official government websites and application
        portals. Those sites are maintained by their agencies and may have their
        own accessibility limitations. Some publish program rules only as PDFs or
        scanned documents, which may not be fully accessible and which we do not
        control. If an official document is the barrier, the agency that published
        it is the right place to ask for an alternative format.
      </Typography>
      <Typography variant="body1" component="p">
        The site is currently published in English only. Official agencies may
        offer translated pages, telephone help, or in-person support; where a
        listing points to an agency, that agency’s own language options apply.
      </Typography>

      <Typography variant="h2" component="h2">
        Reporting a barrier
      </Typography>
      <Typography variant="body1" component="p">
        If something on this site is difficult to use, email{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>{" "}
        with “Accessibility” in the subject. Please include:
      </Typography>
      <Typography component="ul" variant="body1">
        <Typography component="li" variant="body1">
          The page address (URL) and what you were trying to do.
        </Typography>
        <Typography component="li" variant="body1">
          What happened, and what you expected to happen.
        </Typography>
        <Typography component="li" variant="body1">
          Your browser, device, and assistive technology, if you use one.
        </Typography>
      </Typography>
      <Typography variant="body1" component="p">
        Accessibility reports are reviewed alongside corrections. A report that
        prevents someone from reading a listing or reaching an official
        application is treated as a priority. We do not promise a fixed response
        time, but every report is read and we will tell you what changed.
      </Typography>

      <Typography variant="h2" component="h2">
        Alternative access
      </Typography>
      <Typography variant="body1" component="p">
        If a page cannot be used with your setup, ask us to send the text of that
        listing by email. We can also point you to the official page or the
        agency’s contact details. We cannot complete an application, assess
        eligibility, or act on your behalf, but we can make the directory content
        itself reachable.
      </Typography>

      <Typography variant="h2" component="h2">
        Related pages
      </Typography>
      <Typography variant="body1" component="p">
        The <Link href="/contact">contact page</Link> explains what support can
        and cannot do, the{" "}
        <Link href="/corrections-policy">corrections policy</Link> explains how
        reports are handled, and the{" "}
        <Link href="/privacy">privacy policy</Link> explains what data the site
        does and does not collect. Questions about this page can go to{" "}
        <a href={contactHref()}>{CONTACT_EMAIL}</a>.
      </Typography>
    </ContentPage>
  );
}
