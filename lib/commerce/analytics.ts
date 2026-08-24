export interface CommercialClickPayload {
  productId: string;
  retailerId: string;
  market: string;
  placement: "article" | "comparison" | "guide" | "product-page" | "discovery-card";
  affiliateUrl?: string;
  timestamp?: string;
}

/**
 * Abstract commercial click event tracker.
 * Insulates codebase from specific analytics vendors while tracking outbound retailer discovery.
 * ZERO personal data collected (no emails, names, IPs, or payment data).
 */
export function trackCommercialClick(payload: CommercialClickPayload): void {
  const eventData: CommercialClickPayload = {
    ...payload,
    timestamp: new Date().toISOString(),
  };

  if (process.env.NODE_ENV !== "production") {
    console.log("[Alsevian Commercial Event]: Outbound Retailer Discovery Click", eventData);
  }

  // Future production analytics (e.g. plausible.trackEvent, posthog.capture) can be wired here
}
