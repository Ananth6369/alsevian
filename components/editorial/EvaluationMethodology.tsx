import React from "react";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface EvaluationMethodologyProps {
  className?: string;
}

export function EvaluationMethodology({ className }: EvaluationMethodologyProps) {
  return (
    <Surface
      variant="ivory"
      className={cn(
        "p-6 md:p-8 my-8 border border-[var(--border-neutral)] rounded-xs space-y-4 max-w-3xl mx-auto font-sans text-xs",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-3">
        <h3 className="font-serif font-semibold text-lg text-[var(--fg-aubergine)]">
          Our Research & Evaluation Methodology
        </h3>
        <Badge variant="champagne">INDEPENDENT EVALUATION</Badge>
      </div>

      <p className="text-[var(--fg-charcoal)] leading-relaxed text-sm">
        Alsevian evaluates timepieces based on objective engineering parameters, manufacture provenance, case ergonomics, and daily wear suitability. We explicitly reject artificial 10-point ratings, paid placements, and affiliate-commission rankings.
      </p>

      <div className="pt-2 grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px]">
        <div className="p-3 bg-[var(--bg-white)] rounded-xs border border-[var(--border-neutral)]/60 space-y-1">
          <span className="font-serif font-semibold text-[var(--fg-aubergine)] block">Technical Specifications</span>
          <p className="text-[var(--fg-muted)]">Verified against manufacture calibre archives and crystal hardness standards.</p>
        </div>
        <div className="p-3 bg-[var(--bg-white)] rounded-xs border border-[var(--border-neutral)]/60 space-y-1">
          <span className="font-serif font-semibold text-[var(--fg-aubergine)] block">Contextual Buyer Fit</span>
          <p className="text-[var(--fg-muted)]">Matched against specific wearing needs rather than pushing universal commercial rankings.</p>
        </div>
      </div>
    </Surface>
  );
}
