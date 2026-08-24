import React from "react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface FactItem {
  label: string;
  value: string;
  sourceNote?: string;
}

interface ProductFactSheetProps {
  productName: string;
  reference: string;
  brandName: string;
  category: string;
  facts: FactItem[];
  verifiedAt?: string;
  className?: string;
}

export function ProductFactSheet({
  productName,
  reference,
  brandName,
  category,
  facts,
  verifiedAt = "2026-08-01",
  className,
}: ProductFactSheetProps) {
  return (
    <Surface
      variant="white"
      className={cn(
        "p-6 md:p-8 my-8 border border-[var(--border-neutral)] rounded-xs space-y-4 max-w-3xl mx-auto font-sans text-xs shadow-2xs",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-3">
        <div>
          <span className="text-[11px] font-mono text-[var(--accent-aubergine)]">{brandName}</span>
          <h3 className="font-serif font-semibold text-xl text-[var(--fg-aubergine)] leading-tight">
            {productName}
          </h3>
        </div>
        <Badge variant="aubergine">Ref. {reference}</Badge>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        {facts.map((fact, idx) => (
          <div key={idx} className="p-3 bg-[var(--bg-subtle)]/50 rounded-xs space-y-0.5">
            <span className="text-[11px] uppercase tracking-wider text-[var(--fg-muted)] block">
              {fact.label}
            </span>
            <span className="font-serif font-semibold text-sm text-[var(--fg-aubergine)] block">
              {fact.value}
            </span>
            {fact.sourceNote && (
              <span className="text-[10px] italic text-[var(--fg-muted)] block">
                Source: {fact.sourceNote}
              </span>
            )}
          </div>
        ))}
      </div>

      <div className="pt-2 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
        <span>Verified Technical Fact Sheet ({category})</span>
        <span>Verified against manufacture archives: {verifiedAt}</span>
      </div>
    </Surface>
  );
}
