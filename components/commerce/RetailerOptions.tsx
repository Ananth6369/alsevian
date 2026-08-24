"use client";

import React from "react";
import { AffiliateOffer } from "@/lib/commerce/types";
import { getRetailerById, validateAffiliateUrl } from "@/lib/commerce/repository";
import { trackCommercialClick } from "@/lib/commerce/analytics";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface RetailerOptionsProps {
  offers: AffiliateOffer[];
  productName: string;
  productId: string;
  className?: string;
}

export function RetailerOptions({
  offers,
  productName,
  productId,
  className,
}: RetailerOptionsProps) {
  if (!offers || offers.length === 0) {
    return (
      <Surface
        variant="white"
        className={cn(
          "p-6 border border-[var(--border-neutral)] rounded-xs space-y-2 text-xs font-sans text-[var(--fg-muted)]",
          className
        )}
      >
        <p className="font-serif font-semibold text-sm text-[var(--fg-aubergine)]">
          Retailer Availability Note
        </p>
        <p>
          Verified commercial offers for {productName} are currently being updated by our editorial team. Please check back for verified retailer listings.
        </p>
      </Surface>
    );
  }

  return (
    <Surface
      variant="white"
      className={cn(
        "p-6 border border-[var(--border-neutral)] rounded-xs space-y-4 shadow-2xs font-sans text-xs max-w-3xl mx-auto",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-3">
        <h4 className="font-serif font-semibold text-lg text-[var(--fg-aubergine)]">
          Where to Explore Retailer Availability
        </h4>
        <Badge variant="champagne">Verified Discovery</Badge>
      </div>

      <div className="space-y-3">
        {offers.map((offer) => {
          const retailer = getRetailerById(offer.retailerId);
          const targetUrl = offer.affiliateUrl || offer.destinationUrl;
          const isValidUrl = validateAffiliateUrl(targetUrl);

          const handleClick = () => {
            trackCommercialClick({
              productId,
              retailerId: offer.retailerId,
              market: offer.market,
              placement: "product-page",
              affiliateUrl: targetUrl,
            });
          };

          return (
            <div
              key={offer.id}
              className="p-4 bg-[var(--bg-subtle)]/60 border border-[var(--border-neutral)]/60 rounded-xs flex flex-wrap items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <span className="font-serif font-semibold text-base text-[var(--fg-aubergine)] block">
                  {retailer?.name || "Verified Luxury Retailer"}
                </span>
                <span className="text-[11px] text-[var(--fg-muted)] block">
                  Market: {offer.market} • Status: {offer.availability.replace("-", " ")}
                </span>
                {retailer?.trustAttributes && (
                  <span className="text-[10px] text-[var(--accent-aubergine)] italic block">
                    {retailer.trustAttributes.join(" • ")}
                  </span>
                )}
              </div>

              <div className="flex items-center space-x-4">
                {offer.price && (
                  <div className="text-right">
                    <span className="font-serif font-semibold text-lg text-[var(--fg-aubergine)] block">
                      ${offer.price} {offer.currency}
                    </span>
                    <span className="text-[10px] text-[var(--fg-muted)] block">
                      Verified {offer.priceUpdatedAt}
                    </span>
                  </div>
                )}

                {isValidUrl ? (
                  <a
                    href={targetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleClick}
                    className="inline-flex items-center px-4 py-2 bg-[var(--accent-aubergine)] hover:bg-[var(--accent-aubergine-hover)] text-[var(--bg-white)] rounded-xs font-sans text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)]"
                  >
                    Explore Retailer ↗
                  </a>
                ) : (
                  <span className="px-3 py-1.5 bg-[var(--bg-subtle)] text-[var(--fg-muted)] text-[11px] rounded-xs border border-[var(--border-neutral)]">
                    Listing Pending
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Surface>
  );
}
