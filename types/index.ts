/**
 * Alsevian Digital Publication - Domain Core Type Definitions
 * Scalable architecture for future content, watches, brands, articles, and SEO.
 */

// Brand & Luxury Category Types
export type WatchCategory =
  | "chronograph"
  | "diver"
  | "dress-watch"
  | "pilot"
  | "haute-horlogerie"
  | "grand-complication"
  | "everyday-luxury"
  | "vintage-heritage";

export type WatchMovementType =
  | "automatic"
  | "manual-wind"
  | "quartz"
  | "spring-drive"
  | "tourbillon";

export interface WatchSpec {
  caseDiameterMm: number;
  caseThicknessMm?: number;
  caseMaterial: string;
  waterResistanceMeters?: number;
  movement: WatchMovementType;
  calibre?: string;
  powerReserveHours?: number;
  dialColor: string;
  strapMaterial: string;
  referenceNumber: string;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  originCountry: string;
  foundedYear: number;
  description: string;
  logoUrl?: string;
  heroImageUrl?: string;
  isLuxuryTier: boolean;
}

export interface WatchItem {
  id: string;
  slug: string;
  name: string;
  brand: Brand;
  category: WatchCategory;
  priceMSRP: {
    amount: number;
    currency: "USD" | "EUR" | "GBP" | "CHF" | "JPY" | "INR";
  };
  specs: WatchSpec;
  summary: string;
  editorialVerdict?: string;
  featuredImageUrl: string;
  galleryImageUrls?: string[];
  retailerAffiliateUrl?: string; // Prepared for future phase monetization
}

// Editorial Content Architecture
export type ArticleCategory =
  | "editorial"
  | "watch-guide"
  | "buying-guide"
  | "comparison"
  | "industry-insight"
  | "collector-profile";

export interface Author {
  id: string;
  slug: string;
  name: string;
  title: string;
  bio: string;
  avatarUrl?: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  category: ArticleCategory;
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  featuredImageUrl: string;
  imageAltText: string;
  tags: string[];
  featuredWatches?: WatchItem[];
  isFeatured?: boolean;
}

// SEO & Meta Structure
export interface SEOProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: "website" | "article" | "product";
  publishedTime?: string;
  authors?: string[];
  noIndex?: boolean;
  verification?: {
    google?: string;
    yandex?: string;
    yahoo?: string;
    other?: Record<string, string | number | (string | number)[]>;
  };
}

// Layout & Navigation Architecture
export interface NavItem {
  label: string;
  href: string;
  isExternal?: boolean;
  badgeText?: string;
  children?: NavItem[];
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  publisher: {
    name: string;
    logoUrl: string;
  };
  social: {
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}
