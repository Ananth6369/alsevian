import { Brand, Collection, Movement, Watch, WatchCategory } from "./types";
import { SAMPLE_BRANDS, SAMPLE_COLLECTIONS, SAMPLE_MOVEMENTS, SAMPLE_WATCHES } from "./sample-data";
import { validateHorologicalData } from "./validation";

// Execute data validation in development
if (process.env.NODE_ENV !== "production") {
  const validation = validateHorologicalData(
    SAMPLE_BRANDS,
    SAMPLE_COLLECTIONS,
    SAMPLE_MOVEMENTS,
    SAMPLE_WATCHES
  );
  if (!validation.isValid) {
    console.error("Horological Data Integrity Errors:", validation.errors);
  }
}

/**
 * Horological Domain Data Query Layer.
 * Enforces draft protection: ONLY published records are exposed.
 */

// BRANDS
export function getAllPublishedBrands(): Brand[] {
  return SAMPLE_BRANDS.filter((b) => b.status === "published").sort((a, b) =>
    a.name.localeCompare(b.name)
  );
}

export function getBrandBySlug(slug: string): Brand | undefined {
  const brand = SAMPLE_BRANDS.find((b) => b.slug === slug);
  if (!brand || brand.status !== "published") return undefined;
  return brand;
}

export function getBrandById(id: string): Brand | undefined {
  return SAMPLE_BRANDS.find((b) => b.id === id && b.status === "published");
}

// COLLECTIONS
export function getAllPublishedCollections(): Collection[] {
  return SAMPLE_COLLECTIONS.filter((c) => c.status === "published");
}

export function getCollectionBySlug(slug: string): Collection | undefined {
  const collection = SAMPLE_COLLECTIONS.find((c) => c.slug === slug);
  if (!collection || collection.status !== "published") return undefined;
  return collection;
}

export function getCollectionsByBrand(brandId: string): Collection[] {
  return SAMPLE_COLLECTIONS.filter(
    (c) => c.brandId === brandId && c.status === "published"
  );
}

// MOVEMENTS
export function getMovementById(id: string): Movement | undefined {
  return SAMPLE_MOVEMENTS.find((m) => m.id === id);
}

// WATCHES
export function getAllPublishedWatches(): Watch[] {
  return SAMPLE_WATCHES.filter((w) => w.status === "published");
}

export function getWatchById(id: string): Watch | undefined {
  return SAMPLE_WATCHES.find((w) => w.id === id && w.status === "published");
}

export function getWatchBySlug(slug: string): Watch | undefined {
  const watch = SAMPLE_WATCHES.find((w) => w.slug === slug);
  if (!watch || watch.status !== "published") return undefined;
  return watch;
}

export function getWatchesByBrand(brandId: string): Watch[] {
  return getAllPublishedWatches().filter((w) => w.brandId === brandId);
}

export function getWatchesByCollection(collectionId: string): Watch[] {
  return getAllPublishedWatches().filter((w) => w.collectionId === collectionId);
}

export function getWatchesByCategory(category: WatchCategory): Watch[] {
  return getAllPublishedWatches().filter((w) => w.category === category);
}

export function getRelatedWatches(watch: Watch, limit: number = 3): Watch[] {
  const allOther = getAllPublishedWatches().filter((w) => w.id !== watch.id);

  // 1. Same brand/collection
  const sameBrand = allOther.filter((w) => w.brandId === watch.brandId);
  if (sameBrand.length >= limit) return sameBrand.slice(0, limit);

  // 2. Same category fallback
  const sameCategory = allOther.filter((w) => w.category === watch.category);
  const combined = Array.from(new Set([...sameBrand, ...sameCategory, ...allOther]));
  return combined.slice(0, limit);
}

// STATIC PARAMS GENERATION HELPERS
export function getAllPublishedWatchSlugs(): string[] {
  return getAllPublishedWatches().map((w) => w.slug);
}

export function getAllPublishedBrandSlugs(): string[] {
  return getAllPublishedBrands().map((b) => b.slug);
}

export function getAllPublishedCollectionSlugs(): string[] {
  return getAllPublishedCollections().map((c) => c.slug);
}
