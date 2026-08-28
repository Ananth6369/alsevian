import { AffiliateOffer, Retailer } from "@/lib/commerce/types";
import { getRetailerById } from "./retailers";

export interface AffiliateValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

/**
 * Validate affiliate offer data integrity before rendering commercial links.
 */
export function validateAffiliateOffer(offer: AffiliateOffer): AffiliateValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!offer.id) errors.push("Offer ID is required");
  if (!offer.productId) errors.push("Product ID is required");
  if (!offer.retailerId) errors.push("Retailer ID is required");

  const retailer = getRetailerById(offer.retailerId);
  if (!retailer) {
    errors.push(`Retailer ID '${offer.retailerId}' does not exist in retailer directory`);
  }

  if (!offer.destinationUrl) {
    errors.push("Destination URL is required");
  } else {
    try {
      new URL(offer.destinationUrl);
    } catch {
      errors.push(`Destination URL '${offer.destinationUrl}' is not a valid URL`);
    }
  }

  if (offer.affiliateUrl) {
    try {
      new URL(offer.affiliateUrl);
    } catch {
      errors.push(`Affiliate URL '${offer.affiliateUrl}' is not a valid URL`);
    }
  } else {
    warnings.push(`Offer '${offer.id}' has no active affiliate URL configured`);
  }

  if (offer.price !== undefined && offer.price <= 0) {
    errors.push(`Price must be positive, received: ${offer.price}`);
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}
