import { Metadata } from "next";
import { SEOProps } from "@/types";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Technical SEO Metadata Generator for Alsevian.
 * Generates Open Graph, Twitter, Canonical URLs, and Robots rules.
 */
export function constructMetadata({
  title,
  description,
  canonicalUrl,
  ogImage,
  ogType = "website",
  publishedTime,
  authors,
  noIndex = false,
  verification = {
    google: "9JYehPx1-4EesJEe5pKZSE2GsPAOrgtVJGmc0zrAfWY",
  },
}: SEOProps): Metadata {
  const metaTitle = title.includes(SITE_CONFIG.name)
    ? title
    : `${title} — ${SITE_CONFIG.name}`;
  const metaDescription = description || SITE_CONFIG.description;
  const image = ogImage || `${SITE_CONFIG.url}${SITE_CONFIG.ogImage}`;
  const url = canonicalUrl || SITE_CONFIG.url;

  return {
    title: metaTitle,
    description: metaDescription,
    metadataBase: new URL(SITE_CONFIG.url),
    alternates: {
      canonical: url,
    },
    verification,
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      url: url,
      siteName: SITE_CONFIG.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: metaTitle,
        },
      ],
      type: ogType === "article" ? "article" : "website",
      ...(ogType === "article" && publishedTime
        ? { publishedTime, authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: metaTitle,
      description: metaDescription,
      images: [image],
      creator: "@alsevian",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
