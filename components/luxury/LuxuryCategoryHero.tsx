import React from "react";
import { LuxuryCategory } from "@/lib/categories/types";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { CategoryStatusBadge } from "./CategoryStatusBadge";
import { cn } from "@/lib/utils";

interface LuxuryCategoryHeroProps {
  category: LuxuryCategory;
  className?: string;
}

export function LuxuryCategoryHero({ category, className }: LuxuryCategoryHeroProps) {
  const breadcrumbs = [
    { label: "Luxury Discovery", href: "/luxury" },
    { label: category.shortName, href: `/luxury/${category.slug}` },
  ];

  return (
    <header className={cn("space-y-6 max-w-4xl", className)}>
      <Breadcrumbs items={breadcrumbs} />

      <div className="space-y-3">
        <CategoryStatusBadge status={category.status} />
        <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
          {category.name}
        </DisplayHeading>
      </div>

      <EditorialSubhead>{category.editorialDescription}</EditorialSubhead>
    </header>
  );
}
