import { AffiliateOffer } from "@/lib/commerce/types";
import { getRetailerById } from "./retailers";

/**
 * Centralized Commercial Affiliate Offers Repository.
 *
 * NOTE: Offers remain in a safe non-commercial state (`status: "inactive"` or `status: "pending"`)
 * until verified affiliate parameters from CJ/Awin accounts are approved and configured.
 */
export const AFFILIATE_OFFERS: AffiliateOffer[] = [
  {
    id: "offer-seiko-srpd55-jomashop",
    productId: "product-seiko-5-sports-srpd55",
    retailerId: "retailer-jomashop",
    programId: "program-cj-jomashop",
    destinationUrl: "https://www.jomashop.com/seiko-series-5-watch-srpd55.html",
    affiliateUrl: undefined, // Safe unpopulated state until CJ link provided
    market: "US",
    currency: "USD",
    price: 295,
    priceUpdatedAt: "2026-08-28T00:00:00Z",
    availability: "in-stock",
    status: "inactive", // Inactive until CJ/Awin approval
    lastVerified: "2026-08-28T00:00:00Z",
  },
  {
    id: "offer-orient-kamasu-ashford",
    productId: "product-orient-kamasu-automatic-diver",
    retailerId: "retailer-ashford",
    programId: "program-cj-ashford",
    destinationUrl: "https://www.ashford.com/orient-ra-aa0001b19b.html",
    affiliateUrl: undefined,
    market: "US",
    currency: "USD",
    price: 280,
    priceUpdatedAt: "2026-08-28T00:00:00Z",
    availability: "in-stock",
    status: "inactive",
    lastVerified: "2026-08-28T00:00:00Z",
  },
  {
    id: "offer-tissot-prx-jura",
    productId: "product-tissot-prx-powermatic-80",
    retailerId: "retailer-jura-watches",
    programId: "program-awin-jura",
    destinationUrl: "https://www.jurawatches.co.uk/products/tissot-prx-powermatic-80",
    affiliateUrl: undefined,
    market: "UK",
    currency: "GBP",
    price: 610,
    priceUpdatedAt: "2026-08-28T00:00:00Z",
    availability: "in-stock",
    status: "inactive",
    lastVerified: "2026-08-28T00:00:00Z",
  },
];

export function getOffersForProduct(productId: string): AffiliateOffer[] {
  return AFFILIATE_OFFERS.filter((o) => o.productId === productId);
}

export function getActiveOffersForProduct(productId: string): AffiliateOffer[] {
  return AFFILIATE_OFFERS.filter((o) => o.productId === productId && o.status === "active" && o.affiliateUrl);
}

export function getOfferById(id: string): AffiliateOffer | undefined {
  return AFFILIATE_OFFERS.find((o) => o.id === id);
}

export function hasActiveCommercialOffers(productId: string): boolean {
  return getActiveOffersForProduct(productId).length > 0;
}
