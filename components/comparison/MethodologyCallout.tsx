import React from "react";
import { BodyText } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface MethodologyCalloutProps {
  className?: string;
}

export function MethodologyCallout({ className }: MethodologyCalloutProps) {
  return (
    <aside
      aria-label="Alsevian Editorial Methodology"
      className={cn(
        "p-6 my-10 border border-[var(--border-neutral)] bg-[var(--bg-white)] rounded-xs space-y-3 font-sans text-xs text-[var(--fg-muted)]",
        className
      )}
    >
      <p className="font-serif font-semibold text-sm uppercase tracking-widest text-[var(--fg-aubergine)]">
        Alsevian Comparison Methodology
      </p>
      <BodyText size="sm" className="leading-relaxed">
        Our comparative research evaluates timepieces across objective parameters (case dimensions, crystal hardness, water resistance rating, calibre frequency, power reserve) and editorial observations (dial legibility, wearing comfort, finishing standards). We do not assign arbitrary numerical scores or declare commercial winners.
      </BodyText>
    </aside>
  );
}
