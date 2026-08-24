import React from "react";
import { ArticleContent } from "@/lib/content/types";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";
import { ArticleMetadata } from "./ArticleMetadata";
import { cn } from "@/lib/utils";

interface ArticleHeaderProps {
  article: ArticleContent;
  breadcrumbs: BreadcrumbItem[];
  className?: string;
}

export function ArticleHeader({ article, breadcrumbs, className }: ArticleHeaderProps) {
  return (
    <header className={cn("space-y-6 max-w-3xl mx-auto", className)}>
      <Breadcrumbs items={breadcrumbs} />

      <div className="space-y-3 pt-2">
        <Badge variant="champagne">{article.category.name}</Badge>
        <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
          {article.title}
        </DisplayHeading>
      </div>

      <EditorialSubhead>{article.description}</EditorialSubhead>

      <ArticleMetadata
        author={article.author}
        publishedAt={article.publishedAt}
        updatedAt={article.updatedAt}
        readingTimeMinutes={article.readingTimeMinutes}
        tags={article.tags}
      />
    </header>
  );
}
