import { AffiliateOffer } from "@/lib/commerce/types";
import { getRetailerById } from "./retailers";

export interface OutboundLinkOptions {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  placement?: string;
}

/**
 * Construct safe outbound commercial link with proper rel attributes and tracking query params.
 */
export function buildOutboundRetailerUrl(offer: AffiliateOffer, options: OutboundLinkOptions = {}): string {
  const targetUrl = offer.affiliateUrl || offer.destinationUrl;
  if (!targetUrl) return "#";

  try {
    const url = new URL(targetUrl);
    url.searchParams.set("utm_source", options.utmSource || "alsevian");
    url.searchParams.set("utm_medium", options.utmMedium || "editorial-referral");
    url.searchParams.set("utm_campaign", options.utmCampaign || "watch-discovery");
    if (options.placement) {
      url.searchParams.set("utm_content", options.placement);
    }
    return url.toString();
  } catch {
    return targetUrl;
  }
}

/**
 * Return strict rel attribute for external commercial/affiliate links.
 * Complies with Google Search Quality Guidelines (rel="nofollow sponsored noopener noreferrer").
 */
export function getCommercialRelAttributes(isActiveAffiliate: boolean = false): string {
  return isActiveAffiliate
    ? "nofollow sponsored noopener noreferrer"
    : "nofollow noopener noreferrer";
}
