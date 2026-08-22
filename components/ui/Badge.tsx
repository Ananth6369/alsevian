import React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "aubergine" | "champagne" | "neutral" | "dark";
  children: React.ReactNode;
  className?: string;
}

export function Badge({
  variant = "aubergine",
  children,
  className,
  ...props
}: BadgeProps) {
  const variantClasses = {
    aubergine:
      "bg-[var(--bg-subtle)] text-[var(--accent-aubergine)] border border-[var(--accent-aubergine)]/20",
    champagne:
      "bg-[var(--accent-champagne-subtle)] text-[var(--fg-aubergine)] border border-[var(--border-champagne)]",
    neutral:
      "bg-[var(--bg-subtle)] text-[var(--fg-muted)] border border-[var(--border-neutral)]",
    dark: "bg-[var(--bg-aubergine-dark)] text-white border border-[var(--border-dark)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 text-[10px] sm:text-[11px] font-sans font-medium tracking-widest uppercase rounded-none transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
