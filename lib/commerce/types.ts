import { ImageAsset } from "@/lib/content/image-types";
import { SEOModel } from "@/lib/content/types";

export type Market = "IN" | "US" | "UK" | "EU" | "GLOBAL";

export type Currency = "INR" | "USD" | "GBP" | "EUR";

export type AffiliateNetwork = "CJ" | "Awin" | "Direct" | "Other";

export type CommissionType = "percentage" | "fixed" | "variable" | "unknown";

export type AffiliateProgramStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "paused"
  | "inactive"
  | "unknown";

export type AvailabilityStatus =
  | "in-stock"
  | "out-of-stock"
  | "unknown"
  | "unavailable";

export type ProductStatus =
  | "draft"
  | "researching"
  | "verified"
  | "published"
  | "needs-review"
  | "archived";

export interface Retailer {
  id: string;
  slug: string;
  name: string;
  website: string;
  logo?: string;
  description: string;
  markets: Market[];
  categories: string[];
  trustAttributes: string[];
  status: string;
}

export interface AffiliateProgram {
  id: string;
  retailerId: string;
  network: AffiliateNetwork;
  programName: string;
  status: AffiliateProgramStatus;
  commissionType: CommissionType;
  commissionRate?: number; // Internal business data (NEVER rendered publicly on frontend)
  cookieDurationDays?: number;
  currency?: Currency;
  markets: Market[];
  lastVerified: string;
}

export interface AffiliateOffer {
  id: string;
  productId: string;
  retailerId: string;
  programId: string;
  destinationUrl: string;
  affiliateUrl?: string; // Unpopulated until verified
  market: Market;
  currency: Currency;
  price?: number;
  priceUpdatedAt?: string;
  availability: AvailabilityStatus;
  availabilityUpdatedAt?: string;
  status: string;
  lastVerified: string;
}

export interface WatchSpecifications {
  movement?: string;
  movementType?: string;
  caseSizeMm?: number;
  caseMaterial?: string;
  dialColor?: string;
  crystal?: string;
  waterResistanceMeters?: number;
  powerReserveHours?: number;
  strap?: string;
  bracelet?: string;
  caseShape?: string;
  thicknessMm?: number;
  lugToLugMm?: number;
}

export interface CommercialProduct {
  id: string;
  slug: string;
  brandSlug: string;
  brandId: string;
  name: string;
  category: string;
  subcategory: string;
  description: string;
  shortDescription?: string;
  images: ImageAsset[];
  officialUrl?: string;
  markets: Market[];
  status: ProductStatus;
  seo: SEOModel;
  referenceNumber?: string;
  watchSpecs?: WatchSpecifications;
  thingsToConsider?: string[];
  // Top-level spec aliases for convenience
  movement?: string;
  caseMaterial?: string;
  caseSizeMm?: number;
  crystal?: string;
  waterResistanceMeters?: number;
  powerReserveHours?: number;
}
