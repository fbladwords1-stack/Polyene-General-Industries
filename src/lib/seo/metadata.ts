import type { Metadata } from "next";
import { SITE_URL, siteSettings } from "@/lib/constants";

interface BuildMetadataInput {
  title: string;
  description: string;
  path: string; // with leading and trailing slash, e.g. "/products/"
  ogImage?: string;
  noindex?: boolean;
  type?: "website" | "article";
}

/** Page metadata with canonical URL, Open Graph and Twitter tags. */
export function buildMetadata({ title, description, path, ogImage, noindex, type = "website" }: BuildMetadataInput): Metadata {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type,
      url,
      title,
      description,
      siteName: siteSettings.name,
      locale: "en_IN",
      ...(ogImage ? { images: [{ url: ogImage, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(ogImage ? { images: [ogImage] } : {}) },
  };
}
