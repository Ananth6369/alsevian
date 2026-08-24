import { ImageModel, SEOModel } from "@/lib/content/types";

export type LuxuryCategoryStatus = "active" | "coming_soon";

export type LuxuryContentType =
  | "editorial"
  | "guide"
  | "comparison"
  | "brand"
  | "product"
  | "destination"
  | "experience";

export interface LuxuryCategory {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  editorialDescription: string;
  heroImage?: ImageModel;
  status: LuxuryCategoryStatus;
  featured: boolean;
  sortOrder: number;
  subcategories: string[];
  contentTypes: LuxuryContentType[];
  seo: SEOModel;
}
