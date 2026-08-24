/**
 * Alsevian Content Platform - Taxonomy & Content Models
 * Strongly-typed editorial content definitions.
 */

export type ContentType =
  | "ARTICLE"
  | "BUYING_GUIDE"
  | "COMPARISON"
  | "BRAND_GUIDE"
  | "EDUCATION"
  | "EDITORIAL_STORY"
  | "WATCH_GUIDE"
  | "article"
  | "guide"
  | "comparison"
  | "brand-guide"
  | "category-guide"
  | "editorial";

export type ContentStatus = "draft" | "published" | "archived";

export interface Author {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio: string;
  avatarUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
}

export interface ImageModel {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
  credit?: string;
}

export interface SEOModel {
  title: string;
  description: string;
  canonicalUrl?: string;
  ogImage?: string;
  noIndex?: boolean;
}

export interface EditorialDisclosure {
  type: "none" | "editorial" | "affiliate";
  text: string;
}

// Structured Editorial Body Blocks
export type StructuredBodyBlock =
  | { type: "paragraph"; content: string }
  | { type: "heading"; level: 2 | 3; content: string }
  | { type: "image"; image: ImageModel }
  | { type: "quote"; quote: string; attribution?: string; source?: string }
  | { type: "callout"; title?: string; text: string; variant?: "aubergine" | "champagne" | "neutral" }
  | { type: "bulletList"; items: string[] }
  | { type: "numberedList"; items: string[] }
  | { type: "divider" }
  | { type: "table"; headers: string[]; rows: string[][] };

export interface ArticleContent {
  id: string;
  slug: string;
  title: string;
  description: string;
  excerpt: string;
  contentType: ContentType;
  type?: ContentType;
  category: Category;
  tags: string[];
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  status: ContentStatus;
  featuredImage: ImageModel;
  readingTimeMinutes: number;
  body: StructuredBodyBlock[];
  seo: SEOModel;
  disclosure?: EditorialDisclosure;
  relatedContentIds?: string[];
}
