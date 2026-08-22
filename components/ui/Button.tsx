import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "luxury" | "ghost" | "link";
  size?: "sm" | "md" | "lg";
  href?: string;
  isExternal?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  isExternal,
  children,
  className,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-sans font-medium text-xs tracking-wider uppercase transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none min-h-[44px] select-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-[11px]",
    md: "px-6 py-3 text-xs",
    lg: "px-8 py-4 text-xs tracking-widest",
  };

  const variantStyles = {
    primary:
      "bg-[var(--accent-aubergine)] text-white hover:bg-[var(--accent-aubergine-hover)] border border-transparent shadow-sm",
    secondary:
      "bg-[var(--bg-white)] text-[var(--fg-charcoal)] border border-[var(--border-neutral)] hover:border-[var(--accent-aubergine)] hover:bg-[var(--bg-subtle)]",
    luxury:
      "bg-transparent text-[var(--fg-aubergine)] border border-[var(--border-champagne)] hover:bg-[var(--accent-champagne-subtle)] hover:border-[var(--accent-champagne)]",
    ghost:
      "bg-transparent text-[var(--fg-charcoal)] hover:bg-[var(--bg-subtle)] hover:text-[var(--fg-aubergine)]",
    link: "bg-transparent text-[var(--fg-aubergine)] border-b border-[var(--accent-champagne)] hover:border-[var(--accent-aubergine)] px-0 py-1 min-h-0 lowercase first-letter:uppercase tracking-normal font-normal text-sm",
  };

  const combinedClasses = cn(
    baseStyles,
    sizeStyles[size],
    variantStyles[variant],
    className
  );

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={combinedClasses}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={combinedClasses} {...props}>
      {children}
    </button>
  );
}
