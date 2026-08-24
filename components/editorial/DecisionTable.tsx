import React from "react";
import Link from "next/link";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface DecisionRow {
  watchName: string;
  reference: string;
  bestFor: string;
  movement: string;
  priceContext: string;
  whyConsider: string;
  slug: string;
  brandSlug: string;
}

interface DecisionTableProps {
  rows: DecisionRow[];
  title?: string;
  className?: string;
}

export function DecisionTable({
  rows,
  title = "Quick Decision Framework Matrix",
  className,
}: DecisionTableProps) {
  if (!rows || rows.length === 0) return null;

  return (
    <div className={cn("my-10 space-y-4 max-w-4xl mx-auto", className)}>
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)] pb-3">
        <h3 className="font-serif font-semibold text-xl text-[var(--fg-aubergine)]">{title}</h3>
        <Badge variant="champagne">DECISION MATRIX</Badge>
      </div>

      {/* Desktop Table View (768px+) */}
      <div className="hidden md:block overflow-x-auto border border-[var(--border-neutral)] rounded-xs bg-[var(--bg-white)] shadow-2xs">
        <table className="w-full text-left font-sans text-xs border-collapse">
          <thead>
            <tr className="bg-[var(--bg-subtle)] border-b border-[var(--border-neutral)] text-[var(--fg-aubergine)] font-serif">
              <th className="p-4 font-semibold">Timepiece</th>
              <th className="p-4 font-semibold">Best Suited For</th>
              <th className="p-4 font-semibold">Movement</th>
              <th className="p-4 font-semibold">Price Range</th>
              <th className="p-4 font-semibold">Why Consider</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-neutral)]/60 text-[var(--fg-charcoal)]">
            {rows.map((row, idx) => (
              <tr key={idx} className="hover:bg-[var(--bg-subtle)]/30 transition-colors">
                <td className="p-4 font-serif font-semibold text-[var(--fg-aubergine)]">
                  <Link
                    href={`/watches/${row.brandSlug}/${row.slug}`}
                    className="hover:text-[var(--accent-aubergine)] underline decoration-[var(--border-neutral)]"
                  >
                    {row.watchName}
                  </Link>
                  <span className="block text-[10px] font-mono text-[var(--fg-muted)]">
                    Ref. {row.reference}
                  </span>
                </td>
                <td className="p-4 font-medium text-[var(--accent-aubergine)]">{row.bestFor}</td>
                <td className="p-4 text-[var(--fg-muted)]">{row.movement}</td>
                <td className="p-4 font-mono font-medium">{row.priceContext}</td>
                <td className="p-4 text-[var(--fg-muted)] leading-relaxed">{row.whyConsider}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View (< 768px) */}
      <div className="block md:hidden space-y-4">
        {rows.map((row, idx) => (
          <Surface
            key={idx}
            variant="white"
            className="p-5 border border-[var(--border-neutral)] rounded-xs space-y-3 font-sans text-xs"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-2">
              <div>
                <h4 className="font-serif font-semibold text-base text-[var(--fg-aubergine)]">
                  {row.watchName}
                </h4>
                <span className="text-[10px] font-mono text-[var(--fg-muted)]">Ref. {row.reference}</span>
              </div>
              <Badge variant="aubergine">{row.bestFor}</Badge>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[11px]">
              <div>
                <span className="text-[var(--fg-muted)] block">Movement:</span>
                <span className="font-medium text-[var(--fg-aubergine)] block">{row.movement}</span>
              </div>
              <div>
                <span className="text-[var(--fg-muted)] block">Price Range:</span>
                <span className="font-mono font-medium text-[var(--fg-aubergine)] block">{row.priceContext}</span>
              </div>
            </div>

            <p className="text-[var(--fg-muted)] text-[11px] leading-relaxed pt-1">
              {row.whyConsider}
            </p>

            <div className="pt-2 border-t border-[var(--border-neutral)]/60 text-right">
              <Link
                href={`/watches/${row.brandSlug}/${row.slug}`}
                className="text-[var(--accent-aubergine)] font-semibold text-[11px]"
              >
                View Full Product Specs →
              </Link>
            </div>
          </Surface>
        ))}
      </div>
    </div>
  );
}
