import React from "react";
import Link from "next/link";
import { LuxuryCategory } from "@/lib/categories/types";
import { Surface } from "@/components/ui/Surface";
import { CategoryStatusBadge } from "./CategoryStatusBadge";
import { BodyText } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface LuxuryCategoryCardProps {
  category: LuxuryCategory;
  className?: string;
}

export function LuxuryCategoryCard({ category, className }: LuxuryCategoryCardProps) {
  const href = `/luxury/${category.slug}`;
  const isActive = category.status === "active";

  return (
    <Link
      href={href}
      className={cn(
        "group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs h-full",
        className
      )}
    >
      <Surface
        variant="white"
        className="h-full flex flex-col p-6 md:p-8 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
      >
        <div className="flex items-center justify-between">
          <CategoryStatusBadge status={category.status} />
          <span className="font-mono text-xs text-[var(--fg-muted)]">0{category.sortOrder}</span>
        </div>

        <h3 className="font-serif text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-tight">
          {category.name}
        </h3>

        <BodyText size="sm" className="text-[var(--fg-muted)] leading-relaxed">
          {category.description}
        </BodyText>

        {category.subcategories.length > 0 && (
          <div className="pt-3 flex flex-wrap gap-1.5 text-[11px] font-sans text-[var(--fg-muted)]">
            {category.subcategories.slice(0, 3).map((sub, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-[var(--bg-subtle)] rounded-xs">
                {sub}
              </span>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-xs font-sans text-[var(--fg-muted)] mt-auto">
          <span>{isActive ? "Browse Category" : "Editorial Preview"}</span>
          <span className="text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform">
            {isActive ? "Explore Vertical →" : "View Preview →"}
          </span>
        </div>
      </Surface>
    </Link>
  );
}
