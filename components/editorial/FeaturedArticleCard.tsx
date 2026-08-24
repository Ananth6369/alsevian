import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArticleContent } from "@/lib/content/types";
import { Badge } from "@/components/ui/Badge";
import { DisplayHeading, BodyText, Caption } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface FeaturedArticleCardProps {
  article: ArticleContent;
  className?: string;
}

export function FeaturedArticleCard({ article, className }: FeaturedArticleCardProps) {
  const href = `/${article.category.slug}/${article.slug}`;

  return (
    <article
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[var(--bg-white)] border border-[var(--border-neutral)] p-6 md:p-10 rounded-xs shadow-xs group mb-12",
        className
      )}
    >
      {/* Featured Image */}
      <div className="lg:col-span-7">
        <Link
          href={href}
          tabIndex={-1}
          className="block relative w-full aspect-[16/10] bg-[var(--bg-subtle)] overflow-hidden rounded-xs focus:outline-none"
        >
          <Image
            src={article.featuredImage.src}
            alt={article.featuredImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </Link>
      </div>

      {/* Content Column */}
      <div className="lg:col-span-5 space-y-5">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="aubergine">{article.category.name}</Badge>
            <span className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)]">
              Featured Spot
            </span>
          </div>
          <DisplayHeading size="lg" as="h2" className="text-[var(--fg-aubergine)] leading-tight">
            <Link
              href={href}
              className="hover:text-[var(--accent-aubergine)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
            >
              {article.title}
            </Link>
          </DisplayHeading>
        </div>

        <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
          {article.excerpt}
        </BodyText>

        <div className="pt-4 border-t border-[var(--border-neutral)] flex items-center justify-between text-xs font-sans text-[var(--fg-muted)]">
          <div className="space-x-2">
            <span className="font-medium text-[var(--fg-aubergine)]">By {article.author.name}</span>
            <span>•</span>
            <Caption>{article.readingTimeMinutes} min read</Caption>
          </div>

          <Link
            href={href}
            className="uppercase tracking-widest font-medium text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-0.5 transition-colors"
          >
            Read Story →
          </Link>
        </div>
      </div>
    </article>
  );
}
