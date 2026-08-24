import React from "react";
import { BodyText } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title?: string;
  description?: string;
  className?: string;
}

export function EmptyState({
  title = "No Articles Published Yet",
  description = "New horological research and editorial features are currently being prepared for this category.",
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "p-12 text-center border border-[var(--border-neutral)] bg-[var(--bg-white)] rounded-xs space-y-4 max-w-xl mx-auto my-12",
        className
      )}
    >
      <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--bg-subtle)] text-[var(--accent-aubergine)] mb-2">
        <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
          />
        </svg>
      </div>

      <h3 className="font-serif font-medium text-xl text-[var(--fg-aubergine)]">{title}</h3>
      <BodyText size="sm" className="text-[var(--fg-muted)] leading-relaxed">
        {description}
      </BodyText>

      <div className="pt-4">
        <Button variant="secondary" size="sm" href="/">
          Return to Home
        </Button>
      </div>
    </div>
  );
}
