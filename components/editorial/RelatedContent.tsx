import React from "react";
import { ArticleContent } from "@/lib/content/types";
import { DisplayHeading, Label } from "@/components/ui/Typography";
import { ArticleCard } from "./ArticleCard";
import { cn } from "@/lib/utils";

interface RelatedContentProps {
  articles: ArticleContent[];
  className?: string;
}

export function RelatedContent({ articles, className }: RelatedContentProps) {
  if (!articles || articles.length === 0) return null;

  return (
    <section className={cn("pt-16 mt-16 border-t border-[var(--border-neutral)]", className)}>
      <div className="mb-8 space-y-2 max-w-3xl mx-auto">
        <Label>Continued Reading</Label>
        <DisplayHeading size="md" as="h2">
          Related Horological Content
        </DisplayHeading>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
