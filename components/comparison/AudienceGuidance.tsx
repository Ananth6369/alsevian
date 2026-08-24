import React from "react";
import { Watch } from "@/lib/data/types";
import { DisplayHeading, BodyText } from "@/components/ui/Typography";
import { Surface } from "@/components/ui/Surface";
import { cn } from "@/lib/utils";

interface AudienceGuidanceProps {
  watchA: Watch;
  watchB: Watch;
  guidanceA: string[];
  guidanceB: string[];
  verdict?: string;
  className?: string;
}

export function AudienceGuidance({
  watchA,
  watchB,
  guidanceA,
  guidanceB,
  verdict,
  className,
}: AudienceGuidanceProps) {
  return (
    <div className={cn("space-y-8 my-12", className)}>
      <div className="space-y-2 border-b border-[var(--border-neutral)] pb-3">
        <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
          Editorial Guidance: Which Timepiece May Suit You Best?
        </h3>
        <BodyText size="sm" className="text-[var(--fg-muted)]">
          Objective alignment matching mechanical characteristics with wearing priorities.
        </BodyText>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Watch A Suitability */}
        <Surface variant="white" className="p-6 border border-[var(--border-neutral)] space-y-4 rounded-xs">
          <div className="border-b border-[var(--border-neutral)]/60 pb-2">
            <span className="text-[11px] uppercase tracking-widest text-[var(--accent-champagne)] font-sans font-semibold">
              Best Suited For
            </span>
            <DisplayHeading size="sm" as="h4" className="text-[var(--fg-aubergine)] mt-1">
              {watchA.name}
            </DisplayHeading>
          </div>

          <ul className="space-y-2.5 text-xs font-sans text-[var(--fg-charcoal)]">
            {guidanceA.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-2.5">
                <span className="text-[var(--accent-aubergine)] font-bold">✓</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Surface>

        {/* Watch B Suitability */}
        <Surface variant="white" className="p-6 border border-[var(--border-neutral)] space-y-4 rounded-xs">
          <div className="border-b border-[var(--border-neutral)]/60 pb-2">
            <span className="text-[11px] uppercase tracking-widest text-[var(--accent-champagne)] font-sans font-semibold">
              Best Suited For
            </span>
            <DisplayHeading size="sm" as="h4" className="text-[var(--fg-aubergine)] mt-1">
              {watchB.name}
            </DisplayHeading>
          </div>

          <ul className="space-y-2.5 text-xs font-sans text-[var(--fg-charcoal)]">
            {guidanceB.map((item, idx) => (
              <li key={idx} className="flex items-start space-x-2.5">
                <span className="text-[var(--accent-aubergine)] font-bold">✓</span>
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </Surface>
      </div>

      {verdict && (
        <div className="p-6 bg-[var(--bg-subtle)]/70 border border-[var(--border-neutral)] rounded-xs space-y-2 font-sans text-sm leading-relaxed text-[var(--fg-charcoal)]">
          <p className="font-serif font-semibold text-base text-[var(--fg-aubergine)] uppercase tracking-wider">
            Alsevian Editorial Verdict
          </p>
          <p>{verdict}</p>
        </div>
      )}
    </div>
  );
}
