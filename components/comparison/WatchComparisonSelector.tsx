"use client";

import React, { useState } from "react";
import { Watch } from "@/lib/data/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface WatchComparisonSelectorProps {
  publishedWatches: Watch[];
  className?: string;
}

export function WatchComparisonSelector({
  publishedWatches,
  className,
}: WatchComparisonSelectorProps) {
  const [selectedA, setSelectedA] = useState<string>(publishedWatches[0]?.id || "");
  const [selectedB, setSelectedB] = useState<string>(publishedWatches[1]?.id || publishedWatches[0]?.id || "");

  const watchA = publishedWatches.find((w) => w.id === selectedA);
  const watchB = publishedWatches.find((w) => w.id === selectedB);

  return (
    <Surface
      variant="white"
      className={cn(
        "p-6 md:p-8 my-12 border border-[var(--border-neutral)] rounded-xs space-y-6 max-w-4xl mx-auto shadow-2xs",
        className
      )}
    >
      <div className="space-y-1">
        <span className="text-[11px] uppercase tracking-widest text-[var(--accent-champagne)] font-sans font-semibold">
          Interactive Comparison Reference
        </span>
        <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
          Select Timepieces to Compare Specifications
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Watch A Selector */}
        <div className="space-y-2">
          <label htmlFor="watch-a-select" className="block text-xs font-serif font-semibold text-[var(--fg-aubergine)]">
            Primary Timepiece (Watch A)
          </label>
          <select
            id="watch-a-select"
            value={selectedA}
            onChange={(e) => setSelectedA(e.target.value)}
            className="w-full p-3 text-xs md:text-sm font-sans bg-[var(--bg-subtle)] border border-[var(--border-neutral)] rounded-xs focus:outline-none focus:ring-1 focus:ring-[var(--accent-aubergine)] text-[var(--fg-charcoal)]"
          >
            {publishedWatches.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} (Ref. {w.reference})
              </option>
            ))}
          </select>
        </div>

        {/* Watch B Selector */}
        <div className="space-y-2">
          <label htmlFor="watch-b-select" className="block text-xs font-serif font-semibold text-[var(--fg-aubergine)]">
            Comparative Timepiece (Watch B)
          </label>
          <select
            id="watch-b-select"
            value={selectedB}
            onChange={(e) => setSelectedB(e.target.value)}
            className="w-full p-3 text-xs md:text-sm font-sans bg-[var(--bg-subtle)] border border-[var(--border-neutral)] rounded-xs focus:outline-none focus:ring-1 focus:ring-[var(--accent-aubergine)] text-[var(--fg-charcoal)]"
          >
            {publishedWatches.map((w) => (
              <option key={w.id} value={w.id}>
                {w.name} (Ref. {w.reference})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Selected Watch Quick Comparison Summary */}
      {watchA && watchB && (
        <div className="pt-4 border-t border-[var(--border-neutral)]/60 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-[var(--bg-subtle)]/50 rounded-xs space-y-2 text-xs font-sans">
            <div className="flex items-center justify-between">
              <span className="font-serif font-semibold text-[var(--fg-aubergine)]">{watchA.name}</span>
              <Badge variant="champagne">Ref. {watchA.reference}</Badge>
            </div>
            <p className="text-[var(--fg-muted)]">
              Case: {watchA.case.diameterMm}mm • Crystal: {watchA.case.crystal} • Water Resistance: {watchA.case.waterResistanceMeters}m
            </p>
            <div className="pt-1">
              <Button variant="secondary" size="sm" href={`/watches/${watchA.slug}`}>
                View Watch A Profile →
              </Button>
            </div>
          </div>

          <div className="p-4 bg-[var(--bg-subtle)]/50 rounded-xs space-y-2 text-xs font-sans">
            <div className="flex items-center justify-between">
              <span className="font-serif font-semibold text-[var(--fg-aubergine)]">{watchB.name}</span>
              <Badge variant="champagne">Ref. {watchB.reference}</Badge>
            </div>
            <p className="text-[var(--fg-muted)]">
              Case: {watchB.case.diameterMm}mm • Crystal: {watchB.case.crystal} • Water Resistance: {watchB.case.waterResistanceMeters}m
            </p>
            <div className="pt-1">
              <Button variant="secondary" size="sm" href={`/watches/${watchB.slug}`}>
                View Watch B Profile →
              </Button>
            </div>
          </div>
        </div>
      )}
    </Surface>
  );
}
