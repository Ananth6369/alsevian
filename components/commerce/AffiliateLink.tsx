"use client";

import React from "react";
import { AffiliateOffer, Retailer } from "@/lib/commerce/types";
import { buildOutboundRetailerUrl, getCommercialRelAttributes } from "@/lib/affiliate/links";
import { trackAffiliateClick } from "@/lib/analytics/events";
import { cn } from "@/lib/utils";

export interface AffiliateLinkProps {
  offer?: AffiliateOffer;
  retailer?: Retailer;
  productSlug: string;
  placement?: string;
  children?: React.ReactNode;
  className?: string;
  fallbackText?: string;
}

/**
 * Reusable, accessible, semantic commercial outbound link component.
 * Opens retailer in new tab with rel="nofollow sponsored noopener noreferrer",
 * fires GA4 affiliate_click event, and displays a safe non-commercial fallback when offer is inactive.
 */
export function AffiliateLink({
  offer,
  retailer,
  productSlug,
  placement = "product-card",
  children,
  className,
  fallbackText = "Retailer information coming soon",
}: AffiliateLinkProps) {
  // Safe non-commercial fallback when offer is not active or missing affiliate URL
  if (!offer || offer.status !== "active" || !offer.destinationUrl) {
    return (
      <span
        className={cn(
          "inline-flex items-center justify-center px-4 py-2 text-xs font-sans font-medium text-neutral-500 bg-neutral-100 border border-neutral-200 cursor-not-allowed rounded-xs",
          className
        )}
        title="Active affiliate offer not yet configured"
      >
        {fallbackText}
      </span>
    );
  }

  const outboundUrl = buildOutboundRetailerUrl(offer, { placement });
  const retailerName = retailer?.name || "Retailer";
  const isActiveAffiliate = Boolean(offer.affiliateUrl);
  const relAttribute = getCommercialRelAttributes(isActiveAffiliate);

  const handleClick = () => {
    trackAffiliateClick({
      retailer: retailerName,
      product: productSlug,
      placement,
      destination_url: outboundUrl,
    });
  };

  return (
    <a
      href={outboundUrl}
      target="_blank"
      rel={relAttribute}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center px-5 py-2.5 text-xs font-sans font-semibold uppercase tracking-wider text-white bg-[var(--accent-aubergine)] hover:bg-[var(--accent-aubergine-dark)] transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]",
        className
      )}
      aria-label={`Visit ${retailerName} for ${productSlug} (opens in a new tab)`}
    >
      {children || `View at ${retailerName} →`}
    </a>
  );
}
