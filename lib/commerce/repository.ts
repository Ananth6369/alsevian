import { CommercialProduct, Retailer, AffiliateOffer, Market } from "./types";
import {
  SAMPLE_COMMERCIAL_PRODUCTS,
  SAMPLE_RETAILERS,
  SAMPLE_AFFILIATE_OFFERS,
} from "./data";

/**
 * URL Security Validator.
 * Enforces HTTPS protocol and blocks malicious/unsafe scheme URLs.
 */
export function validateAffiliateUrl(urlStr?: string): boolean {
  if (!urlStr) return false;
  try {
    const parsed = new URL(urlStr);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

/**
 * Commercial Query API Boundary.
 */

export function getAllCommercialProducts(): CommercialProduct[] {
  return SAMPLE_COMMERCIAL_PRODUCTS.filter((p) => p.status === "published");
}

export function getProductBySlug(slug: string): CommercialProduct | undefined {
  return SAMPLE_COMMERCIAL_PRODUCTS.find(
    (p) => p.slug === slug && p.status === "published"
  );
}

export function getProductByBrandAndSlug(
  brandSlug: string,
  productSlug: string
): CommercialProduct | undefined {
  return SAMPLE_COMMERCIAL_PRODUCTS.find(
    (p) =>
      (p.brandSlug === brandSlug || p.brandId === `brand-${brandSlug}`) &&
      p.slug === productSlug &&
      p.status === "published"
  );
}

export function getAllProductBrandSlugPairs(): Array<{
  brand: string;
  product: string;
}> {
  return getAllCommercialProducts().map((p) => ({
    brand: p.brandSlug || p.brandId.replace("brand-", ""),
    product: p.slug,
  }));
}

export function getRetailerBySlug(slug: string): Retailer | undefined {
  return SAMPLE_RETAILERS.find((r) => r.slug === slug && r.status === "active");
}

export function getRetailerById(id: string): Retailer | undefined {
  return SAMPLE_RETAILERS.find((r) => r.id === id);
}

export function getOffersForProduct(
  productId: string,
  market: Market = "GLOBAL"
): AffiliateOffer[] {
  return SAMPLE_AFFILIATE_OFFERS.filter(
    (off) =>
      off.productId === productId &&
      off.status === "published" &&
      (market === "GLOBAL" || off.market === market || off.market === "GLOBAL")
  );
}

/**
 * Selects best verified in-stock offer for a given market.
 * Does NOT prioritize by affiliate commission.
 */
export function getBestAvailableOffer(
  productId: string,
  market: Market = "US"
): AffiliateOffer | undefined {
  const offers = getOffersForProduct(productId, market);
  const inStock = offers.find((o) => o.availability === "in-stock");
  return inStock || offers[0];
}

export function getCommercialRecommendations(
  category: string,
  limit: number = 4
): CommercialProduct[] {
  return getAllCommercialProducts()
    .filter((p) => p.category === category)
    .slice(0, limit);
}
