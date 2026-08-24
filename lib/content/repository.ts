import { ArticleContent, ContentType } from "./types";
import {
  getAllPublishedArticles,
  getPublishedContentBySlug,
  getArticlesByCategory,
  getArticlesByType,
  getRelatedContent,
  getAllPublishedSlugs as engineGetAllPublishedSlugs,
} from "./engine";

/**
 * Editorial Content Query Repository Layer.
 * Delegates to lib/content/engine.ts for 100% backward compatibility and draft protection.
 */

export {
  getAllPublishedArticles,
  getPublishedContentBySlug,
  getRelatedContent,
};

export function getPublishedContentByCategory(categorySlug: string): ArticleContent[] {
  return getArticlesByCategory(categorySlug);
}

export function getPublishedContentByType(contentType: ContentType): ArticleContent[] {
  return getArticlesByType(contentType);
}

export function getAllPublishedSlugs(): Array<{
  slug: string;
  categorySlug: string;
  contentType: ContentType;
}> {
  return getAllPublishedArticles().map((item) => ({
    slug: item.slug,
    categorySlug: item.category.slug,
    contentType: (item.type || "article") as ContentType,
  }));
}
