import React from "react";
import { EditorialDisclosure as DisclosureType } from "@/lib/content/types";
import { cn } from "@/lib/utils";

interface EditorialDisclosureProps {
  disclosure?: DisclosureType;
  className?: string;
}

export function EditorialDisclosure({ disclosure, className }: EditorialDisclosureProps) {
  const text =
    disclosure?.text ||
    "Published by the Alsevian Editorial Board. Our research, technical evaluations, and reference analyses are produced under strict independence standards.";

  return (
    <aside
      aria-label="Editorial Transparency Standard"
      className={cn(
        "p-4 my-6 bg-[var(--bg-subtle)]/60 border-l-2 border-[var(--accent-champagne)] rounded-r-xs font-sans text-xs text-[var(--fg-muted)] leading-relaxed space-y-1 max-w-3xl mx-auto",
        className
      )}
    >
      <p className="font-serif font-semibold text-[11px] uppercase tracking-wider text-[var(--fg-aubergine)]">
        Editorial Independence Standard
      </p>
      <p>{text}</p>
    </aside>
  );
}
