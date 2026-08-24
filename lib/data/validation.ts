import { Brand, Collection, Movement, Watch } from "./types";

interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validates domain data integrity during development to ensure zero broken references or duplicate slugs.
 */
export function validateHorologicalData(
  brands: Brand[],
  collections: Collection[],
  movements: Movement[],
  watches: Watch[]
): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  const brandIds = new Set(brands.map((b) => b.id));
  const collectionIds = new Set(collections.map((c) => c.id));
  const movementIds = new Set(movements.map((m) => m.id));

  const watchSlugs = new Set<string>();
  const brandSlugs = new Set<string>();
  const collectionSlugs = new Set<string>();

  // 1. Validate Brand Slugs
  brands.forEach((brand) => {
    if (brandSlugs.has(brand.slug)) {
      errors.push(`Duplicate brand slug detected: "${brand.slug}"`);
    }
    brandSlugs.add(brand.slug);
  });

  // 2. Validate Collection Slugs & Brand References
  collections.forEach((collection) => {
    if (collectionSlugs.has(collection.slug)) {
      errors.push(`Duplicate collection slug detected: "${collection.slug}"`);
    }
    collectionSlugs.add(collection.slug);

    if (!brandIds.has(collection.brandId)) {
      errors.push(`Collection "${collection.name}" references non-existent brandId: "${collection.brandId}"`);
    }
  });

  // 3. Validate Watch References & Slugs
  watches.forEach((watch) => {
    if (watchSlugs.has(watch.slug)) {
      errors.push(`Duplicate watch slug detected: "${watch.slug}"`);
    }
    watchSlugs.add(watch.slug);

    if (!brandIds.has(watch.brandId)) {
      errors.push(`Watch "${watch.name}" references non-existent brandId: "${watch.brandId}"`);
    }

    if (watch.collectionId && !collectionIds.has(watch.collectionId)) {
      errors.push(`Watch "${watch.name}" references non-existent collectionId: "${watch.collectionId}"`);
    }

    if (!movementIds.has(watch.movementId)) {
      errors.push(`Watch "${watch.name}" references non-existent movementId: "${watch.movementId}"`);
    }

    if (watch.dataConfidence === "needsVerification") {
      warnings.push(`Watch "${watch.name}" (${watch.reference}) is flagged as "needsVerification".`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}
