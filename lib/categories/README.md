# Alsevian Multi-Category Luxury Platform Developer Guide

This module manages the 8 core luxury discovery verticals of Alsevian:

1. **Watches** (`status: "active"`) — First market-entry vertical.
2. **Clothing** (`status: "coming_soon"`)
3. **Bags** (`status: "coming_soon"`)
4. **Shoes** (`status: "coming_soon"`)
5. **Jewelry** (`status: "coming_soon"`)
6. **Beauty** (`status: "coming_soon"`)
7. **Travel** (`status: "coming_soon"`)
8. **Hotels & Experiences** (`status: "coming_soon"`)

---

## How to Activate a New Luxury Vertical

To populate and launch a new category (e.g., `bags` or `clothing`):

1. **Update Category Status in `lib/categories/data.ts`**:
   Change `status: "coming_soon"` to `status: "active"`.

2. **Add Domain Models in `lib/data/`**:
   Create category specification models extending `LuxuryEntity` (e.g. `BagEntity`, `FashionEntity`).

3. **Add Content & Seed Data**:
   Populate domain entities and articles with `categoryId: "<category-slug>"`.

4. **Category Routing**:
   `/luxury/[slug]` automatically routes active categories to their full discovery experience and coming soon categories to their elegant editorial preview. No core platform changes are required!
