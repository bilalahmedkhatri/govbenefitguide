import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  const indexingEnabled = process.env.GBG_ALLOW_INDEXING === "true";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin/", "/account/", "/api/"],
    },
    ...(indexingEnabled ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
