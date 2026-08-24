import { ArticleContent, StructuredBodyBlock } from "./types";
import { SEED_ARTICLES } from "./seed";
import { validateArticleData } from "./validation";

// Validate seed content in development
if (process.env.NODE_ENV !== "production") {
  SEED_ARTICLES.forEach((article: ArticleContent) => {
    const validation = validateArticleData(article);
    if (!validation.isValid) {
      console.error(`Article Data Integrity Error (${article.slug}):`, validation.errors);
    }
  });
}

/**
 * Dynamic Reading Time Algorithm (~200 WPM).
 * Derives exact reading time dynamically from word count across structured body blocks.
 */
export function calculateReadingTimeMinutes(blocks: StructuredBodyBlock[]): number {
  if (!blocks || blocks.length === 0) return 3;

  let totalWords = 0;

  blocks.forEach((block) => {
    switch (block.type) {
      case "paragraph":
      case "heading":
        totalWords += block.content.trim().split(/\s+/).length;
        break;
      case "quote":
        totalWords += block.quote.trim().split(/\s+/).length;
        break;
      case "callout":
        totalWords += block.text.trim().split(/\s+/).length;
        break;
      case "bulletList":
      case "numberedList":
        block.items.forEach((item) => {
          totalWords += item.trim().split(/\s+/).length;
        });
        break;
      case "table":
        block.headers.forEach((h) => (totalWords += h.trim().split(/\s+/).length));
        block.rows.forEach((row) =>
          row.forEach((cell) => (totalWords += cell.trim().split(/\s+/).length))
        );
        break;
    }
  });

  const minutes = Math.ceil(totalWords / 200);
  return Math.max(minutes, 2); // Minimum 2 minutes
}

/**
 * CMS-Ready Content Engine API Boundary.
 * Insulates React UI components from raw data storage arrays.
 */

export function getAllPublishedArticles(): ArticleContent[] {
  return SEED_ARTICLES.filter((a: ArticleContent) => a.status === "published").map((article: ArticleContent) => ({
    ...article,
    readingTimeMinutes: calculateReadingTimeMinutes(article.body),
  }));
}

export function getPublishedContentBySlug(slug: string): ArticleContent | undefined {
  const article = SEED_ARTICLES.find((a: ArticleContent) => a.slug === slug);
  if (!article || article.status !== "published") return undefined;

  return {
    ...article,
    readingTimeMinutes: calculateReadingTimeMinutes(article.body),
  };
}

export function getArticlesByCategory(categorySlug: string): ArticleContent[] {
  return getAllPublishedArticles().filter((a: ArticleContent) => a.category.slug === categorySlug);
}

export function getArticlesByType(contentType: string): ArticleContent[] {
  return getAllPublishedArticles().filter((a: ArticleContent) => a.contentType === contentType || a.type === contentType);
}

export function getRelatedContent(currentArticle: ArticleContent, limit: number = 3): ArticleContent[] {
  const allOther = getAllPublishedArticles().filter((a: ArticleContent) => a.id !== currentArticle.id);

  // 1. Match same category
  const sameCategory = allOther.filter((a: ArticleContent) => a.category.id === currentArticle.category.id);
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);

  // 2. Match tags or fallback
  const fallback = Array.from(new Set([...sameCategory, ...allOther]));
  return fallback.slice(0, limit);
}

export function getAllPublishedSlugs(): string[] {
  return getAllPublishedArticles().map((a: ArticleContent) => a.slug);
}
