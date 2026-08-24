/**
 * Alsevian Commercial Data Governance & Freshness Engine
 */

export function isPriceStale(priceUpdatedAt?: string, thresholdDays: number = 30): boolean {
  if (!priceUpdatedAt) return true;
  const priceDate = new Date(priceUpdatedAt).getTime();
  const now = new Date().getTime();
  return (now - priceDate) / (1000 * 3600 * 24) > thresholdDays;
}

export function isAvailabilityStale(availabilityUpdatedAt?: string, thresholdDays: number = 14): boolean {
  if (!availabilityUpdatedAt) return true;
  const availDate = new Date(availabilityUpdatedAt).getTime();
  const now = new Date().getTime();
  return (now - availDate) / (1000 * 3600 * 24) > thresholdDays;
}

export function isOfferStale(lastVerified?: string, thresholdDays: number = 30): boolean {
  if (!lastVerified) return true;
  const verifiedDate = new Date(lastVerified).getTime();
  const now = new Date().getTime();
  return (now - verifiedDate) / (1000 * 3600 * 24) > thresholdDays;
}
