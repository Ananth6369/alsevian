import React from "react";
import { cn } from "@/lib/utils";

interface EditorialBlockquoteProps {
  quote: string;
  attribution?: string;
  source?: string;
  className?: string;
}

export function EditorialBlockquote({
  quote,
  attribution,
  source,
  className,
}: EditorialBlockquoteProps) {
  return (
    <figure
      className={cn(
        "my-8 md:my-12 pl-6 md:pl-8 border-l-2 border-[var(--accent-champagne)] bg-[var(--accent-champagne-subtle)]/40 p-6 md:p-8 rounded-r-sm",
        className
      )}
    >
      <blockquote className="font-serif italic text-xl md:text-2xl text-[var(--fg-aubergine)] leading-relaxed">
        “{quote}”
      </blockquote>
      {(attribution || source) && (
        <figcaption className="mt-4 text-xs font-sans uppercase tracking-widest text-[var(--fg-muted)]">
          {attribution && <span className="font-medium text-[var(--fg-aubergine)]">{attribution}</span>}
          {attribution && source && <span> — </span>}
          {source && <cite className="not-italic text-[var(--accent-aubergine)]">{source}</cite>}
        </figcaption>
      )}
    </figure>
  );
}
