import type { NextConfig } from "next";

// Published slugs that changed when the US batch moved to the v2 research JSON.
const renamedBenefitSlugs: Record<string, string> = {
  "temporary-assistance-for-needy-families-tanf": "temporary-assistance-needy-families-tanf",
  "unemployment-insurance-benefit-payments": "unemployment-insurance-benefits",
  "head-start-early-childhood-program": "head-start",
  "lifeline-free-phone-internet-program": "lifeline-program",
  "fema-individual-disaster-assistance": "fema-individual-assistance",
  "medicare-federal-health-insurance": "medicare",
  "wic-women-infants-and-children": "wic-women-infants-children",
  "hud-public-housing-assistance": "hud-public-housing",
};

const indexingEnabled = process.env.GBG_ALLOW_INDEXING === "true";

const nextConfig: NextConfig = {
  async headers() {
    return indexingEnabled ? [] : [{
      source: "/:path*",
      headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
    }];
  },
  cacheComponents: true,
  // Left off so unlisted dynamic params (e.g. an unknown benefit slug) must
  // finish rendering before a response starts, which keeps notFound() at 404.
  partialPrefetching: false,
  images: {
    // Assets are local today; this allows the B2 base URL switch without a code change.
    remotePatterns: [{ protocol: "https", hostname: "**.backblazeb2.com" }],
  },
  async redirects() {
    return Object.entries(renamedBenefitSlugs).map(([from, to]) => ({
      source: `/benefit/${from}`,
      destination: `/benefit/${to}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
