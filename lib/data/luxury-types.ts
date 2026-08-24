import { ContentStatus, ImageModel, SEOModel } from "@/lib/content/types";
import { CaseSpecification, WatchEditorial, PriceReference, ComparisonReference, DataConfidence } from "./types";

/**
 * Alsevian Multi-Category Generic Luxury Entity Model
 */

export interface LuxuryEntity {
  id: string;
  slug: string;
  categoryId: string;
  brandId: string;
  name: string;
  description: string;
  images: ImageModel[];
  status: ContentStatus;
  dataConfidence?: DataConfidence;
  seo: SEOModel;
}

/**
 * Watch Entity Specification Adapter (Extends LuxuryEntity, preserving 100% Phase 6 Watch compatibility)
 */
export interface WatchEntity extends LuxuryEntity {
  reference: string;
  collectionId?: string;
  modelYear?: number;
  category: string;
  movementId: string;
  case: CaseSpecification;
  dial: {
    color: string;
    indices?: string;
    hands?: string;
  };
  bracelet: {
    material: string;
    clasp?: string;
    color?: string;
  };
  functions?: string[];
  editorial?: WatchEditorial;
  priceReference?: PriceReference;
  comparisonReference?: ComparisonReference;
}

/**
 * Prepared Category Attribute Specification Stubs for Future Verticals
 */
export interface BagSpecifications {
  material: string;
  dimensionsCm?: string;
  closureType?: string;
  strapDropCm?: number;
  hardwareFinish?: string;
}

export interface FashionSpecifications {
  materialComposition: string;
  fitType?: string;
  careInstructions?: string;
}

export interface HotelSpecifications {
  locationCountry: string;
  roomCount?: number;
  architecturalStyle?: string;
  signatureAmenities?: string[];
}
