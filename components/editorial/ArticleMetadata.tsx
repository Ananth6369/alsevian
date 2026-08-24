import React from "react";
import { Author } from "@/lib/content/types";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface ArticleMetadataProps {
  author: Author;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  tags?: string[];
  className?: string;
}

export function ArticleMetadata({
  author,
  publishedAt,
  updatedAt,
  readingTimeMinutes,
  tags = [],
  className,
}: ArticleMetadataProps) {
  const formattedDate = new Date(publishedAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 border-y border-[var(--border-neutral)] py-4 my-6 text-xs font-sans text-[var(--fg-muted)]",
        className
      )}
    >
      {/* Author & Publication Info */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-semibold text-[var(--fg-aubergine)]">
          By {author.name}
        </span>
        <span className="text-[var(--fg-subtle)]">({author.role})</span>
        <span className="text-[var(--border-neutral)]">•</span>
        <time dateTime={publishedAt}>{formattedDate}</time>
        {updatedAt && (
          <>
            <span className="text-[var(--border-neutral)]">•</span>
            <span className="italic">Updated {new Date(updatedAt).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span>
          </>
        )}
        <span className="text-[var(--border-neutral)]">•</span>
        <span>{readingTimeMinutes} min read</span>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {tags.map((tag) => (
            <Badge key={tag} variant="neutral" className="text-[10px]">
              {tag}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
