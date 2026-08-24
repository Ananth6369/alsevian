import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";
import { getAllPublishedArticles } from "@/lib/content/repository";
import {
  getAllPublishedWatches,
  getAllPublishedBrands,
  getAllPublishedCollections,
} from "@/lib/data/repository";
import { getAllPublishedComparisons } from "@/lib/data/comparison-repository";
import { getActiveCategories } from "@/lib/categories/repository";
import { getAllCommercialProducts } from "@/lib/commerce/repository";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.url;

  // Static core routes
  const staticRoutes = [
    "",
    "/luxury",
    "/guides",
    "/comparisons",
    "/brands",
    "/education",
    "/editorial",
    "/watches",
    "/about",
    "/about/editorial-methodology",
    "/contact",
    "/affiliate-disclosure",
    "/privacy",
    "/terms",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic active luxury category routes
  const activeCategories = getActiveCategories();
  const categoryEntries: MetadataRoute.Sitemap = activeCategories.map((c) => ({
    url: `${baseUrl}/luxury/${c.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  // Dynamic commercial product routes
  const commercialProducts = getAllCommercialProducts();
  const productEntries: MetadataRoute.Sitemap = commercialProducts.map((p) => ({
    url: `${baseUrl}/watches/${p.brandSlug || p.brandId.replace("brand-", "")}/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // Dynamic published article routes
  const publishedArticles = getAllPublishedArticles();
  const articleEntries: MetadataRoute.Sitemap = publishedArticles.map((article) => ({
    url: `${baseUrl}/${article.category.slug}/${article.slug}`,
    lastModified: article.updatedAt || article.publishedAt,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic published watch profile routes
  const publishedWatches = getAllPublishedWatches();
  const watchEntries: MetadataRoute.Sitemap = publishedWatches.map((w) => ({
    url: `${baseUrl}/watches/${w.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic published brand routes
  const publishedBrands = getAllPublishedBrands();
  const brandEntries: MetadataRoute.Sitemap = publishedBrands.map((b) => ({
    url: `${baseUrl}/brands/${b.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Dynamic published collection routes
  const publishedCollections = getAllPublishedCollections();
  const collectionEntries: MetadataRoute.Sitemap = publishedCollections.map((c) => ({
    url: `${baseUrl}/collections/${c.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  // Dynamic published comparison routes
  const publishedComparisons = getAllPublishedComparisons();
  const comparisonEntries: MetadataRoute.Sitemap = publishedComparisons.map((comp) => ({
    url: `${baseUrl}/comparisons/${comp.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...staticEntries,
    ...categoryEntries,
    ...productEntries,
    ...articleEntries,
    ...watchEntries,
    ...brandEntries,
    ...collectionEntries,
    ...comparisonEntries,
  ];
}
