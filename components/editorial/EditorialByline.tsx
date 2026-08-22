import React from "react";
import { Author } from "@/types";
import { Caption } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface EditorialBylineProps {
  author: Partial<Author>;
  publishedAt?: string;
  readingTimeMinutes?: number;
  className?: string;
}

export function EditorialByline({
  author,
  publishedAt = "August 2026",
  readingTimeMinutes = 6,
  className,
}: EditorialBylineProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-sans text-[var(--fg-muted)] border-y border-[var(--border-neutral)] py-3 my-6",
        className
      )}
    >
      <div className="flex items-center space-x-2">
        <span className="font-medium text-[var(--fg-aubergine)]">
          By {author.name || "Editorial Board"}
        </span>
        {author.title && <span className="text-[var(--fg-subtle)]">({author.title})</span>}
      </div>

      <span className="text-[var(--border-neutral)]">•</span>

      <Caption>{publishedAt}</Caption>

      <span className="text-[var(--border-neutral)]">•</span>

      <Caption>{readingTimeMinutes} min read</Caption>
    </div>
  );
}
