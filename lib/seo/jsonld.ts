import { Article, WatchItem } from "@/types";
import { ArticleContent } from "@/lib/content/types";
import { SITE_CONFIG } from "@/lib/constants";

/**
 * Structured Data (Schema.org JSON-LD) Builders for Alsevian.
 */

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.publisher.name,
      url: SITE_CONFIG.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}${SITE_CONFIG.publisher.logoUrl}`,
      },
    },
  };
}

export function buildEditorialArticleSchema(article: ArticleContent) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.description,
    image: [article.featuredImage.src],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: [
      {
        "@type": "Person",
        name: article.author.name,
        jobTitle: article.author.role,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.publisher.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}${SITE_CONFIG.publisher.logoUrl}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/${article.category.slug}/${article.slug}`,
    },
  };
}

export function buildBreadcrumbSchema(
  items: Array<{ name: string; item: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: crumb.item.startsWith("http")
        ? crumb.item
        : `${SITE_CONFIG.url}${crumb.item}`,
    })),
  };
}

export function buildArticleSchema(article: Article) {
  return {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    image: [article.featuredImageUrl],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: [
      {
        "@type": "Person",
        name: article.author.name,
        jobTitle: article.author.title,
      },
    ],
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.publisher.name,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_CONFIG.url}${SITE_CONFIG.publisher.logoUrl}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_CONFIG.url}/articles/${article.slug}`,
    },
  };
}

export function buildProductWatchSchema(watch: WatchItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: watch.name,
    image: [watch.featuredImageUrl],
    description: watch.summary,
    brand: {
      "@type": "Brand",
      name: watch.brand.name,
    },
    offers: {
      "@type": "Offer",
      priceCurrency: watch.priceMSRP.currency,
      price: watch.priceMSRP.amount,
      availability: "https://schema.org/InStock",
      url: watch.retailerAffiliateUrl || `${SITE_CONFIG.url}/watches/${watch.slug}`,
    },
  };
}
