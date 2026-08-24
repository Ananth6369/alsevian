import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DisplayHeading, BodyText, Label } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface EditorialContinuationCTAProps {
  categoryName?: string;
  categorySlug?: string;
  className?: string;
}

export function EditorialContinuationCTA({
  categoryName = "Horological Research",
  categorySlug = "guides",
  className,
}: EditorialContinuationCTAProps) {
  return (
    <div
      className={cn(
        "my-16 p-8 md:p-12 bg-[var(--bg-subtle)]/70 border border-[var(--border-neutral)] rounded-xs text-center space-y-6 max-w-3xl mx-auto",
        className
      )}
    >
      <div className="space-y-2">
        <Label>Continue Discovery</Label>
        <DisplayHeading size="md" as="h3">
          Explore More {categoryName}
        </DisplayHeading>
      </div>

      <BodyText size="base" className="text-[var(--fg-muted)] max-w-lg mx-auto">
        Delve deeper into mechanical movement breakdowns, manufacture histories, and objective comparative research.
      </BodyText>

      <div className="pt-2 flex justify-center">
        <Button variant="secondary" size="md" href={`/${categorySlug}`}>
          Explore All {categoryName} →
        </Button>
      </div>
    </div>
  );
}
