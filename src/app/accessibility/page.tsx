import Typography from "@mui/material/Typography";
import type { Metadata } from "next";
import ContentPage from "@/components/layout/content-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Accessibility",
  description:
    "How Gov Benefit Guide approaches accessibility, and how to report a barrier.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <ContentPage
      title="Accessibility"
      description="Our approach to making the directory usable for everyone."
      showUpdated
    >
      <Typography variant="h2" component="h2">
        Our target
      </Typography>
      <Typography variant="body1" component="p">
        The directory is built to meet WCAG 2.1 level AA: readable contrast,
        keyboard navigation, visible focus, labelled form controls, landmark
        regions, and a skip link to the main content.
      </Typography>

      <Typography variant="h2" component="h2">
        What we check
      </Typography>
      <Typography variant="body1" component="p">
        Pages are tested with keyboard-only navigation and common assistive
        technology. Headings follow a logical order, links describe their
        destination, and colour is not the only way information is conveyed.
      </Typography>

      <Typography variant="h2" component="h2">
        Known limitations
      </Typography>
      <Typography variant="body1" component="p">
        Official government websites linked from the directory are maintained by
        their agencies and may have their own accessibility limitations. Some
        program documents, such as PDFs, may not be fully accessible.
      </Typography>

      <Typography variant="h2" component="h2">
        Reporting a barrier
      </Typography>
      <Typography variant="body1" component="p">
        If something on this site is difficult to use, email{" "}
        <a href="mailto:contact@govbenefitguide.com">contact@govbenefitguide.com</a>{" "}
        with the page and a description of the problem. Accessibility reports are
        reviewed alongside other corrections.
      </Typography>
    </ContentPage>
  );
}
