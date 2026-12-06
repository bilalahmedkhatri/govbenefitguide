// Single source of truth for the canonical origin used in metadata and schema.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export const SITE_NAME = "Gov Benefit Guide";

export const SITE_DESCRIPTION =
  "An independent directory of government benefits, grants, and public support programs in the United States, Canada, the United Kingdom, and Australia.";

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const;

// Object storage base (Backblaze B2). Empty means assets come from /public.
export const ASSET_BASE = (process.env.NEXT_PUBLIC_ASSET_BASE_URL ?? "").replace(/\/+$/, "");

export function assetUrl(path: string) {
  return `${ASSET_BASE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function absoluteUrl(path: string) {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

// Relative URL so the <meta> tags stay on the same origin as the page.
export function ogImagePath({ title, subtitle }: { title?: string; subtitle?: string } = {}) {
  const params = new URLSearchParams();
  if (title) params.set("title", title);
  if (subtitle) params.set("subtitle", subtitle);
  const query = params.toString();
  return `/og${query ? `?${query}` : ""}`;
}
