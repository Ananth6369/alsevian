import React from "react";
import { cn } from "@/lib/utils";

interface CalloutBlockProps {
  title?: string;
  text: string;
  variant?: "aubergine" | "champagne" | "neutral";
  className?: string;
}

export function CalloutBlock({
  title,
  text,
  variant = "aubergine",
  className,
}: CalloutBlockProps) {
  const variantClasses = {
    aubergine:
      "border-l-4 border-[var(--accent-aubergine)] bg-[var(--bg-subtle)] text-[var(--fg-charcoal)]",
    champagne:
      "border-l-4 border-[var(--accent-champagne)] bg-[var(--accent-champagne-subtle)] text-[var(--fg-aubergine)]",
    neutral:
      "border-l-4 border-[var(--border-neutral)] bg-[var(--bg-white)] text-[var(--fg-charcoal)] border border-[var(--border-neutral)]",
  };

  return (
    <div
      className={cn("p-6 my-6 rounded-r-xs space-y-2 font-sans text-sm leading-relaxed", variantClasses[variant], className)}
    >
      {title && (
        <p className="font-serif font-semibold text-base text-[var(--fg-aubergine)] uppercase tracking-wider">
          {title}
        </p>
      )}
      <p>{text}</p>
    </div>
  );
}
