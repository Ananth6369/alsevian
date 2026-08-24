import React from "react";
import { ArticleContent } from "@/lib/content/types";
import { BreadcrumbItem } from "./Breadcrumbs";
import { ArticleHeader } from "./ArticleHeader";
import { AspectRatioImage } from "@/components/ui/AspectRatioImage";
import { TableOfContents } from "./TableOfContents";
import { ArticleBody } from "./ArticleBody";
import { EditorialDisclosure } from "./EditorialDisclosure";
import { AuthorBio } from "./AuthorBio";
import { RelatedContent } from "./RelatedContent";
import { EditorialContinuationCTA } from "./EditorialContinuationCTA";
import { getAuthorBySlug } from "@/lib/content/authors";
import { cn } from "@/lib/utils";

interface ArticleReadingLayoutProps {
  article: ArticleContent;
  breadcrumbs: BreadcrumbItem[];
  relatedArticles?: ArticleContent[];
  className?: string;
}

export function ArticleReadingLayout({
  article,
  breadcrumbs,
  relatedArticles = [],
  className,
}: ArticleReadingLayoutProps) {
  const authorRecord = getAuthorBySlug(article.author.slug || "alsevian-editorial");

  return (
    <article className={cn("w-full py-8 md:py-12", className)}>
      {/* 1. Article Header & Metadata */}
      <ArticleHeader article={article} breadcrumbs={breadcrumbs} />

      {/* 2. Editorial Transparency Disclosure */}
      <EditorialDisclosure disclosure={article.disclosure} />

      {/* 3. Hero Featured Image */}
      <div className="max-w-4xl mx-auto my-8">
        <AspectRatioImage
          src={article.featuredImage.src}
          alt={article.featuredImage.alt}
          aspectRatio="16/9"
          priority={true}
          caption={article.featuredImage.caption || article.featuredImage.credit}
        />
      </div>

      {/* 4. Table of Contents (Auto-renders if >= 2 headings exist) */}
      <TableOfContents blocks={article.body} />

      {/* 5. Article Body (Controlled 680px - 780px / max-w-3xl reading width) */}
      <ArticleBody blocks={article.body} />

      {/* 6. Author Bio Card */}
      {authorRecord && <AuthorBio author={authorRecord} />}

      {/* 7. Editorial Continuation CTA */}
      <EditorialContinuationCTA
        categoryName={article.category.name}
        categorySlug={article.category.slug}
      />

      {/* 8. Related Content Discovery Grid */}
      {relatedArticles.length > 0 && <RelatedContent articles={relatedArticles} />}
    </article>
  );
}
