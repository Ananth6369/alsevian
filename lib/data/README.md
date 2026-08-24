# Alsevian Watch & Brand Domain Architecture Developer Guide

This directory manages the structured horological domain data for Alsevian.

---

## Domain Entity Relationships

```
              ┌──────────────┐
              │    BRAND     │
              └──────┬───────┘
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
┌────────────────┐     ┌────────────────┐
│   COLLECTION   │     │     WATCH      │
└────────┬───────┘     └────────┬───────┘
         │                      │
         └───────────┬──────────┘
                     ▼
             ┌──────────────┐
             │   MOVEMENT   │
             └──────────────┘
```

---

## Data Management Instructions

### 1. How to Add a Brand
Open `lib/data/sample-data.ts` and add an entry to `SAMPLE_BRANDS`:

```typescript
{
  id: "brand-seiko",
  slug: "seiko",
  name: "Seiko",
  shortDescription: "Japanese manufacture renowned for mechanical innovation.",
  longDescription: "Founded in 1881 by Kintaro Hattori...",
  country: "Japan",
  foundedYear: 1881,
  headquarters: "Tokyo, Japan",
  categories: ["Everyday", "Dive"],
  movementTypes: ["Automatic", "Spring Drive"],
  status: "published", // "published" | "draft" | "archived"
  dataConfidence: "verified",
  seo: {
    title: "Seiko Watch History & Specifications | Alsevian",
    description: "Explore Seiko watch collections and technical specifications.",
  },
}
```

### 2. How to Add a Movement
Add an entry to `SAMPLE_MOVEMENTS` in `lib/data/sample-data.ts`:

```typescript
{
  id: "mov-seiko-4r36",
  name: "Seiko Calibre 4R36",
  manufacturer: "Seiko Instruments Inc.",
  type: "Automatic",
  calibre: "4R36",
  frequencyVph: 21600,
  powerReserveHours: 41,
  jewels: 24,
  complications: ["Day-Date Display", "Hacking Seconds"],
  description: "Workhorse self-winding mechanical movement.",
}
```

### 3. How to Add a Watch
Add an entry to `SAMPLE_WATCHES` in `lib/data/sample-data.ts`:

```typescript
{
  id: "watch-seiko-srpd55",
  slug: "seiko-5-sports-srpd55",
  reference: "SRPD55",
  name: "Seiko 5 Sports Automatic SRPD55",
  brandId: "brand-seiko",
  collectionId: "coll-seiko-5",
  category: "Everyday",
  movementId: "mov-seiko-4r36",
  case: {
    diameterMm: 42.5,
    thicknessMm: 13.4,
    lugToLugMm: 46.0,
    lugWidthMm: 22.0,
    material: "316L Stainless Steel",
    crystal: "Hardlex Mineral Crystal",
    waterResistanceMeters: 100,
  },
  dial: { color: "Black Matte" },
  bracelet: { material: "Stainless Steel" },
  editorial: {
    introduction: "The Seiko 5 Sports SRPD55 represents a highly accessible entry point...",
    verdict: "An enduring recommendation for daily automatic wearing.",
  },
  images: [
    {
      src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop",
      alt: "Seiko 5 Sports Automatic SRPD55 dial and stainless steel case",
    },
  ],
  priceReference: {
    amount: 295,
    currency: "USD",
    type: "MSRP",
  },
  status: "published",
  dataConfidence: "verified",
  seo: {
    title: "Seiko 5 Sports SRPD55 Reference Specs | Alsevian",
    description: "Detailed specifications for the Seiko 5 Sports SRPD55.",
  },
}
```

---

## Commercial Separation Rule

> [!IMPORTANT]
> **Strict Rule**: The core `Watch` model must **NEVER** contain affiliate URLs, merchant tracking parameters, or commission data. Future affiliate links must exist in a separate commercial lookup layer.
