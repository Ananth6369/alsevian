"use client";

import React from "react";
import { StructuredBodyBlock } from "@/lib/content/types";
import { slugify, cn } from "@/lib/utils";

interface HeadingItem {
  id: string;
  text: string;
  level: 2 | 3;
}

interface TableOfContentsProps {
  blocks: StructuredBodyBlock[];
  className?: string;
}

export function TableOfContents({ blocks, className }: TableOfContentsProps) {
  const headings: HeadingItem[] = blocks
    .filter(
      (block): block is Extract<StructuredBodyBlock, { type: "heading" }> =>
        block.type === "heading"
    )
    .map((block) => ({
      id: slugify(block.content),
      text: block.content,
      level: block.level,
    }));

  // Hide TOC if fewer than 2 headings exist
  if (headings.length < 2) return null;

  const handleScrollTo = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100; // Account for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <nav
      aria-label="Table of Contents"
      className={cn(
        "p-6 my-8 bg-[var(--bg-subtle)]/70 border border-[var(--border-neutral)] rounded-xs max-w-3xl mx-auto",
        className
      )}
    >
      <p className="font-serif font-semibold text-sm uppercase tracking-widest text-[var(--fg-aubergine)] mb-4 pb-2 border-b border-[var(--border-neutral)]">
        Article Contents
      </p>
      <ol className="space-y-2 text-xs font-sans text-[var(--fg-muted)]">
        {headings.map((h) => (
          <li
            key={h.id}
            className={cn(
              "transition-colors hover:text-[var(--fg-aubergine)]",
              h.level === 3 && "pl-4 text-[11px]"
            )}
          >
            <a
              href={`#${h.id}`}
              onClick={(e) => handleScrollTo(h.id, e)}
              className="inline-block py-0.5 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
            >
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export { slugify };
