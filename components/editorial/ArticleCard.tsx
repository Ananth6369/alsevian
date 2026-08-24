import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArticleContent } from "@/lib/content/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { Caption, BodyText } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: ArticleContent;
  className?: string;
}

export function ArticleCard({ article, className }: ArticleCardProps) {
  const href = `/${article.category.slug}/${article.slug}`;

  return (
    <Link
      href={href}
      className={cn(
        "group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs h-full",
        className
      )}
    >
      <Surface
        variant="white"
        className="h-full flex flex-col p-6 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
      >
        {/* Featured Image Thumbnail */}
        <figure className="relative w-full aspect-[16/10] bg-[var(--bg-subtle)] overflow-hidden rounded-xs">
          <Image
            src={article.featuredImage.src}
            alt={article.featuredImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </figure>

        {/* Category Badge & Reading Time */}
        <div className="flex items-center justify-between pt-1">
          <Badge variant="champagne">{article.category.name}</Badge>
          <Caption>{article.readingTimeMinutes} min read</Caption>
        </div>

        {/* Headline */}
        <h3 className="font-serif text-xl md:text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-tight">
          {article.title}
        </h3>

        {/* Excerpt */}
        <BodyText size="sm" className="text-[var(--fg-muted)] line-clamp-2 mt-auto">
          {article.excerpt}
        </BodyText>

        {/* Author Byline */}
        <div className="pt-3 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-xs text-[var(--fg-muted)] font-sans">
          <span>By {article.author.name}</span>
          <span className="text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform">
            Read Story →
          </span>
        </div>
      </Surface>
    </Link>
  );
}
