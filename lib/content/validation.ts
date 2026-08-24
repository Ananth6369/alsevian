import { ArticleContent } from "./types";

interface ContentValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Pre-publication integrity validator ensuring complete metadata before rendering publicly.
 */
export function validateArticleData(article: ArticleContent): ContentValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!article.id) errors.push("Missing required field: id");
  if (!article.slug) errors.push("Missing required field: slug");
  if (!article.title) errors.push("Missing required field: title");
  if (!article.description) errors.push("Missing required field: description");
  if (!article.category) errors.push("Missing required field: category");
  if (!article.author || !article.author.name) errors.push("Missing required field: author");
  if (!article.featuredImage || !article.featuredImage.src) errors.push("Missing required field: featuredImage");
  if (!article.publishedAt) errors.push("Missing required field: publishedAt");
  if (!article.body || article.body.length === 0) errors.push("Article body contains 0 blocks");

  if (!article.seo || !article.seo.title) {
    warnings.push(`Article "${article.title}" is missing explicit SEO title.`);
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}
