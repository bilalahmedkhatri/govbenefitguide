import Box from "@mui/material/Box";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";
import Providers from "@/components/providers";
import JsonLd from "@/components/seo/json-ld";
import { getCategories, getCountries } from "@/lib/data/reference";
import {
  OG_IMAGE_SIZE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  absoluteUrl,
  ogImagePath,
} from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const defaultTitle = "Gov Benefit Guide — Government Benefits Directory";

const defaultImage = {
  url: absoluteUrl(
    ogImagePath({
      title: "Government benefits and public support, in one place",
      subtitle: SITE_DESCRIPTION,
    }),
  ),
  width: OG_IMAGE_SIZE.width,
  height: OG_IMAGE_SIZE.height,
  alt: SITE_NAME,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: "%s | Gov Benefit Guide",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [defaultImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [defaultImage],
  },
  robots: process.env.GBG_ALLOW_INDEXING === "true"
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const countries = await getCountries();
  const navCountries = countries.map(({ name, slug }) => ({ name, slug }));
  const navCategories = (await getCategories()).map(({ name, slug }) => ({ name, slug }));

  return (
    <html lang="en" className={geistSans.variable}>
      <body>
        <Providers>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  name: SITE_NAME,
                  url: SITE_URL,
                  description:
                    "Independent directory of government benefits and public support programs.",
                },
                {
                  "@type": "WebSite",
                  name: SITE_NAME,
                  url: SITE_URL,
                  potentialAction: {
                    "@type": "SearchAction",
                    target: {
                      "@type": "EntryPoint",
                      urlTemplate: `${absoluteUrl("/search")}?q={search_term_string}`,
                    },
                    "query-input": "required name=search_term_string",
                  },
                },
              ],
            }}
          />
          <Box
            component="a"
            href="#main-content"
            sx={{
              position: "absolute",
              left: -9999,
              zIndex: 1300,
              p: 2,
              bgcolor: "background.paper",
              "&:focus": { left: 8, top: 8 },
            }}
          >
            Skip to content
          </Box>
          <Header countries={navCountries} categories={navCategories} />
          <Box component="main" id="main-content" tabIndex={-1}>
            {children}
          </Box>
          <Footer countries={navCountries} />
        </Providers>
      </body>
    </html>
  );
}
