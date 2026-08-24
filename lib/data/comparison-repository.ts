import { WatchComparison } from "./comparison-types";
import { SAMPLE_COMPARISONS } from "./comparison-sample-data";

/**
 * Watch Comparison Data Query Repository.
 * Enforces draft protection: ONLY published comparison records are exposed.
 */

export function getAllPublishedComparisons(): WatchComparison[] {
  return SAMPLE_COMPARISONS.filter((c) => c.status === "published");
}

export function getComparisonBySlug(slug: string): WatchComparison | undefined {
  const comp = SAMPLE_COMPARISONS.find((c) => c.slug === slug);
  if (!comp || comp.status !== "published") return undefined;
  return comp;
}

export function getComparisonsByWatch(watchId: string): WatchComparison[] {
  return getAllPublishedComparisons().filter(
    (c) => c.watchAId === watchId || c.watchBId === watchId
  );
}

export function getComparisonsByBrand(brandId: string): WatchComparison[] {
  // Can be expanded as comparison dataset grows
  return getAllPublishedComparisons();
}

export function getAllPublishedComparisonSlugs(): string[] {
  return getAllPublishedComparisons().map((c) => c.slug);
}
