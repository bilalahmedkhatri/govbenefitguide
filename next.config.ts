import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Left off so unlisted dynamic params (e.g. an unknown benefit slug) must
  // finish rendering before a response starts, which keeps notFound() at 404.
  partialPrefetching: false,
  images: {
    // Assets are local today; this allows the B2 base URL switch without a code change.
    remotePatterns: [{ protocol: "https", hostname: "**.backblazeb2.com" }],
  },
};

export default nextConfig;
