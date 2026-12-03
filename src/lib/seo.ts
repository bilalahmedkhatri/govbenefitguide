import type { Metadata } from "next";
import {
  OG_IMAGE_SIZE,
  SITE_NAME,
  absoluteUrl,
  ogImagePath,
} from "@/lib/site";

type PageMetadataArgs = {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  imageTitle?: string;
  imageSubtitle?: string;
  noindex?: boolean;
};

// Every page gets the same OG/Twitter shape so social previews never go blank.
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  imageTitle,
  imageSubtitle,
  noindex = false,
}: PageMetadataArgs): Metadata {
  const image = {
    url: absoluteUrl(
      ogImagePath({
        title: imageTitle ?? title,
        subtitle: imageSubtitle ?? description,
      }),
    ),
    width: OG_IMAGE_SIZE.width,
    height: OG_IMAGE_SIZE.height,
    alt: title,
  };

  return {
    title,
    description,
    alternates: { canonical: path },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      type,
      siteName: SITE_NAME,
      locale: "en_US",
      url: absoluteUrl(path),
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
