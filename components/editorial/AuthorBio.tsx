import React from "react";
import { EditorialAuthor } from "@/lib/content/authors";
import { Surface } from "@/components/ui/Surface";
import { cn } from "@/lib/utils";

interface AuthorBioProps {
  author: EditorialAuthor;
  className?: string;
}

export function AuthorBio({ author, className }: AuthorBioProps) {
  return (
    <Surface
      variant="ivory"
      className={cn(
        "p-6 my-8 border border-[var(--border-neutral)] rounded-xs space-y-3 max-w-3xl mx-auto font-sans text-xs",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-2">
        <div>
          <h4 className="font-serif font-semibold text-base text-[var(--fg-aubergine)]">{author.name}</h4>
          <p className="text-[var(--accent-aubergine)] font-medium">{author.role}</p>
        </div>
        {author.publishedArticleCount && (
          <span className="text-[11px] font-mono text-[var(--fg-muted)]">
            {author.publishedArticleCount} Editorial Features
          </span>
        )}
      </div>

      <p className="text-[var(--fg-charcoal)] leading-relaxed">{author.bio}</p>
    </Surface>
  );
}
