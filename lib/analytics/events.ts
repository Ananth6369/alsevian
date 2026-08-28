import { sendGAEvent } from "@next/third-parties/google";

export interface EventBasePayload {
  placement?: string;
  page_path?: string;
}

export interface AffiliateClickPayload extends EventBasePayload {
  retailer: string;
  product: string;
  placement: string;
  destination_url?: string;
}

export interface ProductViewPayload extends EventBasePayload {
  product_slug: string;
  brand_slug?: string;
  category?: string;
}

export interface GuideViewPayload extends EventBasePayload {
  guide_slug: string;
  category?: string;
}

export interface ComparisonViewPayload extends EventBasePayload {
  comparison_slug: string;
  watch_a?: string;
  watch_b?: string;
}

export interface RetailerClickPayload extends EventBasePayload {
  retailer_id: string;
  retailer_name: string;
  placement: string;
}

export interface ContentCtaClickPayload extends EventBasePayload {
  cta_text: string;
  cta_target: string;
  placement: string;
}

/**
 * Track an outbound affiliate click event.
 * Absolutely ZERO personally identifiable information (PII) transmitted.
 */
export function trackAffiliateClick(payload: AffiliateClickPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "affiliate_click", {
      retailer: payload.retailer,
      product_slug: payload.product,
      placement: payload.placement,
      destination_url: payload.destination_url || "",
      page_path: payload.page_path || window.location.pathname,
    });
  }

  if (process.env.NODE_ENV !== "production") {
    console.log("[GA4 Event]: affiliate_click", payload);
  }
}

/**
 * Track individual product profile views.
 */
export function trackProductView(payload: ProductViewPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "product_view", {
      product_slug: payload.product_slug,
      brand_slug: payload.brand_slug || "",
      category: payload.category || "watches",
      page_path: payload.page_path || window.location.pathname,
    });
  }
}

/**
 * Track buying guide engagement views.
 */
export function trackGuideView(payload: GuideViewPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "guide_view", {
      guide_slug: payload.guide_slug,
      category: payload.category || "buying-guide",
      page_path: payload.page_path || window.location.pathname,
    });
  }
}

/**
 * Track comparison page engagement views.
 */
export function trackComparisonView(payload: ComparisonViewPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "comparison_view", {
      comparison_slug: payload.comparison_slug,
      watch_a: payload.watch_a || "",
      watch_b: payload.watch_b || "",
      page_path: payload.page_path || window.location.pathname,
    });
  }
}

/**
 * Track retailer directory or brand link clicks.
 */
export function trackRetailerClick(payload: RetailerClickPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "retailer_click", {
      retailer_id: payload.retailer_id,
      retailer_name: payload.retailer_name,
      placement: payload.placement,
      page_path: payload.page_path || window.location.pathname,
    });
  }
}

/**
 * Track content CTA button clicks.
 */
export function trackContentCtaClick(payload: ContentCtaClickPayload): void {
  if (typeof window !== "undefined") {
    sendGAEvent("event", "content_cta_click", {
      cta_text: payload.cta_text,
      cta_target: payload.cta_target,
      placement: payload.placement,
      page_path: payload.page_path || window.location.pathname,
    });
  }
}
