import React from "react";
import { WatchEditorial } from "@/lib/data/types";
import { BodyText, DisplayHeading } from "@/components/ui/Typography";
import { Surface } from "@/components/ui/Surface";
import { EditorialBlockquote } from "@/components/editorial/EditorialBlockquote";
import { cn } from "@/lib/utils";

interface WatchEditorialSectionProps {
  editorial: WatchEditorial;
  className?: string;
}

export function WatchEditorialSection({ editorial, className }: WatchEditorialSectionProps) {
  return (
    <div className={cn("space-y-8 my-12", className)}>
      <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
        Editorial Analysis & Verdict
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Analysis Column */}
        <div className="lg:col-span-8 space-y-6">
          {editorial.designNotes && (
            <div className="space-y-2">
              <DisplayHeading size="sm" as="h4">
                Case & Dial Design Notes
              </DisplayHeading>
              <BodyText size="base" className="text-[var(--fg-charcoal)] leading-relaxed">
                {editorial.designNotes}
              </BodyText>
            </div>
          )}

          {editorial.movementNotes && (
            <div className="space-y-2 pt-4 border-t border-[var(--border-neutral)]/40">
              <DisplayHeading size="sm" as="h4">
                Calibre & Movement Architecture
              </DisplayHeading>
              <BodyText size="base" className="text-[var(--fg-charcoal)] leading-relaxed">
                {editorial.movementNotes}
              </BodyText>
            </div>
          )}

          {editorial.wearingExperience && (
            <div className="space-y-2 pt-4 border-t border-[var(--border-neutral)]/40">
              <DisplayHeading size="sm" as="h4">
                Daily Wearing Experience & Wrist Ergonomics
              </DisplayHeading>
              <BodyText size="base" className="text-[var(--fg-charcoal)] leading-relaxed">
                {editorial.wearingExperience}
              </BodyText>
            </div>
          )}

          {editorial.verdict && (
            <EditorialBlockquote
              quote={editorial.verdict}
              attribution="Alsevian Editorial Verdict"
            />
          )}
        </div>

        {/* Strengths & Considerations Sidebar */}
        <div className="lg:col-span-4 space-y-6">
          {editorial.strengths && editorial.strengths.length > 0 && (
            <Surface variant="ivory" className="p-6 space-y-3 border border-[var(--border-neutral)]">
              <h4 className="font-serif font-semibold text-base text-[var(--accent-aubergine)] uppercase tracking-wider">
                Editorial Strengths
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[var(--fg-charcoal)]">
                {editorial.strengths.map((str, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-emerald-700 font-bold">✓</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </Surface>
          )}

          {editorial.considerations && editorial.considerations.length > 0 && (
            <Surface variant="ivory" className="p-6 space-y-3 border border-[var(--border-neutral)]">
              <h4 className="font-serif font-semibold text-base text-[var(--fg-muted)] uppercase tracking-wider">
                Wearing Considerations
              </h4>
              <ul className="space-y-2 text-xs font-sans text-[var(--fg-muted)]">
                {editorial.considerations.map((con, idx) => (
                  <li key={idx} className="flex items-start space-x-2">
                    <span className="text-amber-700 font-bold">•</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </Surface>
          )}
        </div>
      </div>
    </div>
  );
}
