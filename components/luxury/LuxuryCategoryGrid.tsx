import React from "react";
import { LuxuryCategory } from "@/lib/categories/types";
import { LuxuryCategoryCard } from "./LuxuryCategoryCard";
import { cn } from "@/lib/utils";

interface LuxuryCategoryGridProps {
  categories: LuxuryCategory[];
  className?: string;
}

export function LuxuryCategoryGrid({ categories, className }: LuxuryCategoryGridProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 my-10", className)}>
      {categories.map((category) => (
        <LuxuryCategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}
