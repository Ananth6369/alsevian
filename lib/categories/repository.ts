import { LuxuryCategory } from "./types";
import { LUXURY_CATEGORIES } from "./data";

/**
 * Luxury Platform Category Repository.
 * Manages category discovery and future vertical expansion.
 */

export function getAllLuxuryCategories(): LuxuryCategory[] {
  return [...LUXURY_CATEGORIES].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getLuxuryCategoryBySlug(slug: string): LuxuryCategory | undefined {
  return LUXURY_CATEGORIES.find((c) => c.slug === slug);
}

export function getActiveCategories(): LuxuryCategory[] {
  return LUXURY_CATEGORIES.filter((c) => c.status === "active");
}

export function getComingSoonCategories(): LuxuryCategory[] {
  return LUXURY_CATEGORIES.filter((c) => c.status === "coming_soon");
}

export function getAllLuxuryCategorySlugs(): string[] {
  return LUXURY_CATEGORIES.map((c) => c.slug);
}
