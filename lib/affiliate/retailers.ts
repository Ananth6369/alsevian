import { Retailer } from "@/lib/commerce/types";

export const RETAILER_DIRECTORY: Record<string, Retailer> = {
  "retailer-jomashop": {
    id: "retailer-jomashop",
    slug: "jomashop",
    name: "Jomashop",
    website: "https://www.jomashop.com",
    description: "Verified grey-market and luxury watch retailer providing brand-new timepieces.",
    markets: ["US", "GLOBAL"],
    categories: ["watches", "luxury"],
    trustAttributes: ["Independent Warranty", "Authenticity Guaranteed", "Global Express Shipping"],
    status: "active",
  },
  "retailer-ashford": {
    id: "retailer-ashford",
    slug: "ashford",
    name: "Ashford",
    website: "https://www.ashford.com",
    description: "Established luxury watch merchant specializing in Swiss and Japanese brands.",
    markets: ["US", "GLOBAL"],
    categories: ["watches"],
    trustAttributes: ["Official Warranty Options", "30-Day Returns", "Verified Merchant"],
    status: "active",
  },
  "retailer-jura-watches": {
    id: "retailer-jura-watches",
    slug: "jura-watches",
    name: "Jura Watches",
    website: "https://www.jurawatches.co.uk",
    description: "Premier UK authorized luxury watch specialist and official brand dealer.",
    markets: ["UK", "EU", "GLOBAL"],
    categories: ["watches", "haute-horlogerie"],
    trustAttributes: ["Authorized Dealer", "Official Manufacturer Warranty", "Tax-Free Shipping"],
    status: "active",
  },
  "retailer-official-manufacture": {
    id: "retailer-official-manufacture",
    slug: "official-boutique",
    name: "Official Brand Boutique",
    website: "https://www.alsevian.com",
    description: "Direct official manufacture boutique or authorized brand flagship.",
    markets: ["GLOBAL"],
    categories: ["watches", "haute-horlogerie"],
    trustAttributes: ["Direct Manufacture Origin", "Full Manufacturer Warranty", "Concierge Service"],
    status: "active",
  },
};

export function getRetailerById(id: string): Retailer | undefined {
  return RETAILER_DIRECTORY[id];
}

export function getRetailerBySlug(slug: string): Retailer | undefined {
  return Object.values(RETAILER_DIRECTORY).find((r) => r.slug === slug);
}

export function getAllRetailers(): Retailer[] {
  return Object.values(RETAILER_DIRECTORY);
}
