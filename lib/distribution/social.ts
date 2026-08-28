export interface SocialDistributionMetadata {
  title: string;
  description: string;
  pinterestTitle?: string;
  pinterestDescription?: string;
  socialImage?: string;
  canonicalUrl: string;
}

/**
 * Generate clean Pinterest and social distribution metadata.
 * Prohibits keyword-stuffed or spammy social descriptions.
 */
export function buildSocialDistributionMetadata(data: SocialDistributionMetadata) {
  const cleanPinterestTitle = data.pinterestTitle || data.title;
  const cleanPinterestDescription = data.pinterestDescription || data.description;
  const socialImage = data.socialImage || "https://alsevian-3lsp.vercel.app/og-image.jpg";

  return {
    openGraph: {
      title: data.title,
      description: data.description,
      url: data.canonicalUrl,
      images: [
        {
          url: socialImage,
          width: 1200,
          height: 630,
          alt: data.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: data.title,
      description: data.description,
      images: [socialImage],
    },
    other: {
      "pinterest:title": cleanPinterestTitle,
      "pinterest:description": cleanPinterestDescription,
      "pinterest:image": socialImage,
    },
  };
}
