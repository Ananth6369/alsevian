"use client";

import React from "react";
import Link from "next/link";
import { trackContentCtaClick } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export type CTAVariant =
  | "primary-aubergine"
  | "secondary-outline"
  | "champagne-accent"
  | "dark-footer";

export type CTATextVariant =
  | "check-availability"
  | "explore-retailers"
  | "view-retailer"
  | "compare-options"
  | "read-analysis";

export interface CommercialCTAProps {
  href: string;
  variant?: CTAVariant;
  ctaText?: CTATextVariant | string;
  placement?: string;
  isExternal?: boolean;
  className?: string;
  children?: React.ReactNode;
}

const DEFAULT_CTA_LABELS: Record<CTATextVariant, string> = {
  "check-availability": "Check Availability",
  "explore-retailers": "Explore Retailers",
  "view-retailer": "View Retailer",
  "compare-options": "Compare Options",
  "read-analysis": "Read Our Analysis",
};

/**
 * Reusable, restrained commercial CTA component conforming strictly to Alsevian design tokens.
 * Prohibits aggressive/hyped sales copy (e.g. "BUY NOW!!!", "BEST PRICE GUARANTEED").
 */
export function CommercialCTA({
  href,
  variant = "primary-aubergine",
  ctaText = "check-availability",
  placement = "content-body",
  isExternal = false,
  className,
  children,
}: CommercialCTAProps) {
  const displayText =
    typeof ctaText === "string" && DEFAULT_CTA_LABELS[ctaText as CTATextVariant]
      ? DEFAULT_CTA_LABELS[ctaText as CTATextVariant]
      : ctaText;

  const handleClick = () => {
    trackContentCtaClick({
      cta_text: String(displayText),
      cta_target: href,
      placement,
    });
  };

  const baseStyles =
    "inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider transition-all rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]";

  const variantStyles: Record<CTAVariant, string> = {
    "primary-aubergine":
      "text-white bg-[var(--accent-aubergine)] hover:bg-[var(--accent-aubergine-dark)]",
    "secondary-outline":
      "text-[var(--fg-charcoal)] border border-[var(--border-neutral)] bg-transparent hover:bg-neutral-100/70",
    "champagne-accent":
      "text-[var(--bg-aubergine-dark)] bg-[var(--accent-champagne)] hover:bg-[var(--accent-champagne-light)] font-bold",
    "dark-footer":
      "text-white border border-[var(--border-dark)] bg-transparent hover:bg-white/10",
  };

  const combinedClasses = cn(baseStyles, variantStyles[variant], className);

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="nofollow sponsored noopener noreferrer"
        onClick={handleClick}
        className={combinedClasses}
      >
        {children || `${displayText} →`}
      </a>
    );
  }

  return (
    <Link href={href} onClick={handleClick} className={combinedClasses}>
      {children || `${displayText} →`}
    </Link>
  );
}
