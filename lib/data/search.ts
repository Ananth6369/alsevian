import { getAllPublishedWatches, getAllPublishedBrands, getAllPublishedCollections } from "./repository";
import { getAllPublishedArticles } from "@/lib/content/repository";
import { getAllPublishedComparisons } from "./comparison-repository";
import { getAllLuxuryCategories } from "@/lib/categories/repository";

export interface SearchResultItem {
  id: string;
  type: "WATCH" | "BRAND" | "COLLECTION" | "GUIDE" | "COMPARISON" | "EDUCATION" | "EDITORIAL" | "CATEGORY";
  title: string;
  description: string;
  url: string;
  badge?: string;
}

export function searchLocalContent(query: string): SearchResultItem[] {
  const q = query.toLowerCase().trim();
  if (!q) return [];

  const results: SearchResultItem[] = [];

  // 1. Search Luxury Categories
  const categories = getAllLuxuryCategories();
  categories.forEach((cat) => {
    if (
      cat.name.toLowerCase().includes(q) ||
      cat.slug.toLowerCase().includes(q) ||
      cat.description.toLowerCase().includes(q) ||
      cat.subcategories.some((sub) => sub.toLowerCase().includes(q))
    ) {
      results.push({
        id: cat.id,
        type: "CATEGORY",
        title: cat.name,
        description: cat.description,
        url: `/luxury/${cat.slug}`,
        badge: cat.status === "active" ? "Active Category" : "Coming Soon",
      });
    }
  });

  // 2. Search Watches
  const watches = getAllPublishedWatches();
  watches.forEach((w) => {
    if (
      w.name.toLowerCase().includes(q) ||
      w.reference.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.dial.color.toLowerCase().includes(q)
    ) {
      results.push({
        id: w.id,
        type: "WATCH",
        title: `${w.name} (${w.reference})`,
        description: `Case: ${w.case.diameterMm || 40}mm • ${w.case.crystal} • Ref. ${w.reference}`,
        url: `/watches/${w.slug}`,
        badge: "Watch Reference",
      });
    }
  });

  // 3. Search Brands
  const brands = getAllPublishedBrands();
  brands.forEach((b) => {
    if (
      b.name.toLowerCase().includes(q) ||
      b.country.toLowerCase().includes(q) ||
      b.shortDescription.toLowerCase().includes(q)
    ) {
      results.push({
        id: b.id,
        type: "BRAND",
        title: b.name,
        description: `Manufacture from ${b.country} • Est. ${b.foundedYear}`,
        url: `/brands/${b.slug}`,
        badge: "Watch Brand",
      });
    }
  });

  // 4. Search Collections
  const collections = getAllPublishedCollections();
  collections.forEach((c) => {
    if (c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)) {
      results.push({
        id: c.id,
        type: "COLLECTION",
        title: `${c.name} Collection`,
        description: c.description,
        url: `/collections/${c.slug}`,
        badge: "Collection Line",
      });
    }
  });

  // 5. Search Comparisons
  const comparisons = getAllPublishedComparisons();
  comparisons.forEach((comp) => {
    if (comp.title.toLowerCase().includes(q) || comp.description.toLowerCase().includes(q)) {
      results.push({
        id: comp.id,
        type: "COMPARISON",
        title: comp.title,
        description: comp.description,
        url: `/comparisons/${comp.slug}`,
        badge: "Analytical Comparison",
      });
    }
  });

  // 6. Search Editorial Articles (Guides, Education, Stories)
  const articles = getAllPublishedArticles();
  articles.forEach((art) => {
    if (
      art.title.toLowerCase().includes(q) ||
      art.description.toLowerCase().includes(q) ||
      art.category.name.toLowerCase().includes(q) ||
      art.tags.some((t) => t.toLowerCase().includes(q))
    ) {
      results.push({
        id: art.id,
        type: art.category.slug.toUpperCase() as any,
        title: art.title,
        description: art.description,
        url: `/${art.category.slug}/${art.slug}`,
        badge: art.category.name,
      });
    }
  });

  return results.slice(0, 8); // Cap at top 8 local results
}
