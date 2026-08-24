import React from "react";
import { cn } from "@/lib/utils";

interface KeyDifferencesProps {
  differences: string[];
  className?: string;
}

export function KeyDifferences({ differences, className }: KeyDifferencesProps) {
  if (!differences || differences.length === 0) return null;

  return (
    <div
      className={cn(
        "p-6 md:p-8 my-10 bg-[var(--bg-subtle)]/70 border border-[var(--border-neutral)] rounded-xs space-y-4 max-w-4xl mx-auto",
        className
      )}
    >
      <div className="flex items-center space-x-2 border-b border-[var(--border-neutral)] pb-3">
        <span className="text-[var(--accent-champagne)] font-bold text-lg">•</span>
        <h3 className="font-serif font-medium text-xl text-[var(--fg-aubergine)]">
          Factually Derived Key Differences
        </h3>
      </div>

      <ul className="space-y-3 font-sans text-sm text-[var(--fg-charcoal)] leading-relaxed">
        {differences.map((diff, idx) => (
          <li key={idx} className="flex items-start space-x-3">
            <span className="text-[var(--accent-aubergine)] font-medium mt-0.5">•</span>
            <span>{diff}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
