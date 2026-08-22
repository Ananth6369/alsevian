import React from "react";
import { cn } from "@/lib/utils";

interface SurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  variant?: "ivory" | "white" | "aubergine" | "subtle" | "bordered";
  children: React.ReactNode;
  className?: string;
}

export function Surface({
  as: Component = "div",
  variant = "white",
  children,
  className,
  ...props
}: SurfaceProps) {
  const variantClasses = {
    ivory: "bg-[var(--bg-ivory)] text-[var(--fg-charcoal)] border border-[var(--border-neutral)]",
    white: "bg-[var(--bg-white)] text-[var(--fg-charcoal)] border border-[var(--border-neutral)] shadow-[0_2px_12px_rgba(0,0,0,0.02)]",
    aubergine:
      "bg-[var(--bg-aubergine-dark)] text-[var(--fg-on-dark)] border border-[var(--border-dark)]",
    subtle: "bg-[var(--bg-subtle)] text-[var(--fg-charcoal)] border border-transparent",
    bordered:
      "bg-transparent text-[var(--fg-charcoal)] border border-[var(--border-neutral)]",
  };

  return (
    <Component
      className={cn(
        "p-6 md:p-8 transition-all duration-300 rounded-sm",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
