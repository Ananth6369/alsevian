import { ContentStatus, ImageModel, SEOModel } from "@/lib/content/types";

/**
 * Alsevian Watch & Brand Domain Architecture
 * Strongly typed domain interfaces.
 */

export type DataConfidence = "verified" | "editoriallyVerified" | "needsVerification";

export type MovementType =
  | "Mechanical"
  | "Automatic"
  | "Manual Wind"
  | "Quartz"
  | "Solar Quartz"
  | "Spring Drive"
  | "Hybrid";

export type WatchCategory =
  | "Luxury"
  | "Dress"
  | "Dive"
  | "Field"
  | "Pilot"
  | "Racing"
  | "Everyday"
  | "Sports"
  | "Integrated Bracelet"
  | "Vintage"
  | "Chronograph";

export interface Brand {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  longDescription: string;
  country: string;
  foundedYear: number;
  headquarters: string;
  website?: string;
  logo?: string;
  heroImage?: ImageModel;
  coverImage?: ImageModel;
  categories: WatchCategory[];
  movementTypes: MovementType[];
  featured?: boolean;
  status: ContentStatus;
  dataConfidence: DataConfidence;
  seo: SEOModel;
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  brandId: string;
  description: string;
  heroImage?: ImageModel;
  category: WatchCategory;
  featured?: boolean;
  status: ContentStatus;
  seo: SEOModel;
}

export interface Movement {
  id: string;
  name: string;
  manufacturer: string;
  type: MovementType;
  calibre: string;
  frequencyVph?: number;
  powerReserveHours?: number;
  jewels?: number;
  complications?: string[];
  description?: string;
}

export interface CaseSpecification {
  diameterMm?: number;
  thicknessMm?: number;
  lugToLugMm?: number;
  lugWidthMm?: number;
  material: string;
  shape?: string;
  waterResistanceMeters?: number;
  crystal: string;
  caseback?: string;
}

export interface PriceReference {
  amount: number;
  currency: "USD" | "EUR" | "GBP" | "CHF" | "JPY" | "INR";
  type: "MSRP" | "editorialReference";
  asOf?: string;
}

export interface ComparisonReference {
  watchId: string;
  comparisonGroup: string;
  comparableFields: string[];
}

export interface WatchEditorial {
  introduction: string;
  designNotes?: string;
  movementNotes?: string;
  wearingExperience?: string;
  historicalContext?: string;
  strengths?: string[];
  considerations?: string[];
  verdict?: string;
}

export interface Watch {
  id: string;
  slug: string;
  reference: string;
  name: string;
  brandId: string;
  collectionId?: string;
  modelYear?: number;
  category: WatchCategory;
  subcategory?: string;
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
  complications?: string[];
  editorial?: WatchEditorial;
  images: ImageModel[];
  priceReference?: PriceReference;
  comparisonReference?: ComparisonReference;
  status: ContentStatus;
  dataConfidence: DataConfidence;
  seo: SEOModel;
}
