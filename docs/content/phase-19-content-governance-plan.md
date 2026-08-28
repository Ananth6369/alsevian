# Phase 19: Alsevian Content Governance Plan & Strategic Deliverables

This document provides the complete Content Governance Plan, Risk Analysis, E-E-A-T Framework, and Implementation Roadmap for **Alsevian** (`https://alsevian-3lsp.vercel.app`).

---

## 1. Content Clusters Overview

Alsevian's content is organized into 12 core topic clusters to ensure structured authority and zero keyword cannibalization:

1. **Automatic Watches** (Pillar: `/watches`; Key Guides: `/guides/best-first-automatic-watch`, `/guides/how-to-choose-your-first-automatic-watch`)
2. **Mechanical Watches** (Pillar: `/education`; Key Guides: `/guides/automatic-vs-quartz-watches`, `/education/what-is-an-automatic-watch-movement`)
3. **Luxury Watches** (Pillar: `/luxury/watches`; Key Guides: `/guides/everyday-luxury-watches`, `/guides/heritage-vs-modern-watchmaking`)
4. **Dive Watches** (Pillar: `/watches`; Profiles: `/watches/orient-kamasu...`, `/watches/seiko-5-sports...`, `/watches/rolex...`)
5. **Chronographs** (Pillar: `/watches`; Profiles: `/watches/omega-speedmaster...`)
6. **Watch Movements** (Pillar: `/education`; Guides: `/guides/understanding-seiko-watchmaking`, `/education/what-is-an-automatic-watch-movement`)
7. **First-Time Buyers** (Pillar: `/guides`; Guides: `/guides/best-first-automatic-watch`, `/guides/how-to-choose-your-first-automatic-watch`)
8. **Watch Brands** (Pillar: `/brands`; Brand Hubs: `/brands/seiko`, `/brands/orient`, `/brands/tissot`, `/brands/omega`)
9. **Watch Comparisons** (Pillar: `/comparisons`; Profiles: `/comparisons/seiko-5-sports-vs-orient-kamasu`)
10. **Watch Collections** (Pillar: `/brands`; Collection Hubs: `/collections/seiko-5-sports`, `/collections/orient-kamasu`, `/collections/omega-speedmaster`)
11. **Horology Education** (Pillar: `/education`; Articles: `/education/what-is-an-automatic-watch-movement`, `/guides/the-mechanics-of-perpetual-calendars`)
12. **Watchmaking / Craftsmanship** (Pillar: `/editorial`; Articles: `/guides/heritage-vs-modern-watchmaking`, `/editorial/the-mechanics-of-perpetual-calendars`)

---

## 2. Content Cannibalization Prevention Report

| Topic / Keyword | Competing Route A | Competing Route B | Intent Conflict Analysis | Required Differentiation Rule |
|---|---|---|---|---|
| Seiko 5 Sports SRPD55 | `/watches/seiko-5-sports-srpd55` (Technical Reference Profile) | `/watches/seiko/seiko-5-sports-srpd55` (Commercial Presentation) | Both mention SRPD55, but Route A focuses on lab spec specs & calibre 4R36 analysis, while Route B presents price options & buyer persona alignment. | Keep Route A canonical for entity queries (`Seiko SRPD55 specs`); keep Route B canonical for buyer queries (`buy Seiko SRPD55`). |
| First Automatic Watch | `/guides/best-first-automatic-watch` (Buying Guide) | `/guides/how-to-choose-your-first-automatic-watch` (Educational Guide) | Route A provides persona recommendations & decision table; Route B provides step-by-step sizing & care rules. | Keep Route A focused on product recommendations; keep Route B focused on mechanical education steps. |
| Seiko Watchmaking | `/brands/seiko` (Brand Hub) | `/guides/understanding-seiko-watchmaking` (Educational Deep-Dive) | Route A provides manufacture history, founding dates, and collections; Route B details 4R vs 6R calibre progression. | Keep `/brands/seiko` focused on history & manufacture directory; keep `/guides/understanding-seiko-watchmaking` focused on calibre mechanics. |
| Perpetual Calendars | `/editorial/the-mechanics-of-perpetual-calendars` (Editorial Essay) | `/guides/the-mechanics-of-perpetual-calendars` (Educational Guide) | Identical underlying essay topic in two route structures. | Point canonical tag of `/guides/...` to `/editorial/the-mechanics-of-perpetual-calendars` as primary essay URL. |

---

## 3. E-E-A-T & Trust Improvement Plan

- **Editorial Methodology**: Preserve and reference `/about/editorial-methodology` on all product spec sheets and guide pages.
- **Zero-Sponsorship Disclosure**: Maintain explicit FTC disclosure notices and non-sponsored editorial pledges across all commercial pages.
- **Fact-Checked Calibre Data**: All calibre frequencies (vph), jewel counts, power reserves, and dimensional calipers are cross-referenced with official manufacture data sheets.
- **Author Bylines & Masthead**: Maintain named author attribution and publishing credentials on editorial essays.

---

## 4. Image Content & Asset Plan

- **Optimization Standard**: All images served via Next.js `<Image>` with explicit width/height to eliminate Cumulative Layout Shift (CLS).
- **Descriptive Alt-Text**: No generic alt tags. Use exact watch reference numbers and visual descriptions (e.g., *"Seiko 5 Sports SRPD55 dial and bezel close-up"*).
- **Performance Budget**: Maximum 150KB per WebP/AVIF asset. Preload hero image on homepage only.

---

## 5. Performance Protection & Risk Report

- **PERFORMANCE RISK**: **NONE**.
- **No Unnecessary Packages**: Zero third-party analytics, UI, or SEO libraries added.
- **Server Components Preserved**: All page components remain 100% Server Components. Zero unnecessary `"use client"` conversions.
- **Static Generation Preserved**: All 56 prerendered routes compile statically in ~18.7s with zero runtime overhead.

---

## 6. Files Matrix: Modified vs. Unmodified

### Files That Must NOT Be Modified
- `app/layout.tsx` (Contains GA4 `G-4QEFEHYZLE`, fonts, Search Console verification, AppShell).
- `app/globals.css` (Contains established ivory/aubergine color tokens and typography).
- `components/layout/AppShell.tsx` (Core layout shell).
- `lib/seo/metadata.ts` & `lib/seo/jsonld.ts` (Core SEO utilities).
- `package.json` & `package-lock.json` (Dependencies locked).

### Files That May Be Refined in Future Phases
- `lib/data/sample-data.ts` (Data expansion for future watch profiles).
- `lib/content/homepage.ts` (Editorial messaging polish).
- `lib/content/seed.ts` (Addition of new educational/editorial articles).

---

## 7. Validation Checklist & Command Results

1. **TypeScript Type Check (`npx --no-install tsc --noEmit`)**:
   - **Result**: **Passed** with **0 errors**.

2. **Production Build Check (`npm run build`)**:
   - **Result**: **Passed** cleanly. All **56/56 static pages** compiled in **18.7s**.

3. **Analytics Integrity**:
   - **Measurement ID**: `G-4QEFEHYZLE` preserved in `app/layout.tsx`.

4. **Search Console Verification Integrity**:
   - **Verification Token**: `9JYehPx1-4EesJEe5pKZSE2GsPAOrgtVJGmc0zrAfWY` preserved.

---

## 8. Pages That Should Remain Unchanged

The following 56 routes have been audited and verified to be structurally sound, performant, and correctly aligned with Alsevian's brand identity. They **must remain unchanged**:

1. `/` (Homepage)
2. `/watches` (Watch Reference Index)
3. `/guides` (Watch Buying Guides Hub)
4. `/brands` (Watch Brand Hub)
5. `/comparisons` (Watch Comparisons Hub)
6. `/luxury` (Luxury Discovery Hub)
7. `/education` (Horology Education Hub)
8. `/editorial` (Editorial Stories Hub)
9. `/about` (About Alsevian)
10. `/about/editorial-methodology` (Research Methodology)
11. `/contact` (Contact & Inquiries)
12. `/affiliate-disclosure` (Affiliate Disclosure)
13. `/privacy` (Privacy Policy)
14. `/terms` (Terms of Service)
15. `/luxury/watches` (Active Vertical)
16–22. `/luxury/[clothing,bags,shoes,jewelry,beauty,travel,hotels]` (Vertical Previews)
23. `/watches/seiko-5-sports-srpd55` (Reference Profile)
24. `/watches/orient-kamasu-automatic-diver-ra-aa0001b` (Reference Profile)
25. `/watches/omega-speedmaster-professional-moonwatch-31030425001001` (Reference Profile)
26. `/watches/seiko/seiko-5-sports-srpd55` (Product Detail)
27. `/watches/orient/orient-kamasu-automatic-diver` (Product Detail)
28. `/watches/tissot/tissot-prx-powermatic-80` (Product Detail)
29. `/watches/casio/casio-g-shock-ga-2100-1a1` (Product Detail)
30. `/watches/rolex/rolex-submariner-date-126610ln` (Product Detail)
31. `/watches/omega/omega-speedmaster-professional-moonwatch` (Product Detail)
32–37. `/watches/product/[slug]` (Flat Product Aliases)
38. `/brands/seiko` (Brand Hub)
39. `/brands/orient` (Brand Hub)
40. `/brands/tissot` (Brand Hub)
41. `/brands/omega` (Brand Hub)
42. `/collections/seiko-5-sports` (Collection Hub)
43. `/collections/orient-kamasu` (Collection Hub)
44. `/collections/omega-speedmaster` (Collection Hub)
45. `/comparisons/seiko-5-sports-vs-orient-kamasu` (Comparison Page)
46. `/guides/best-first-automatic-watch` (Buying Guide)
47. `/guides/everyday-luxury-watches` (Buying Guide)
48. `/guides/how-to-choose-your-first-automatic-watch` (Buying Guide)
49. `/guides/understanding-seiko-watchmaking` (Buying Guide)
50. `/guides/automatic-vs-quartz-watches` (Buying Guide)
51. `/guides/the-mechanics-of-perpetual-calendars` (Buying Guide)
52. `/guides/heritage-vs-modern-watchmaking` (Buying Guide)
53. `/education/what-is-an-automatic-watch-movement` (Educational Article)
54. `/editorial/the-mechanics-of-perpetual-calendars` (Editorial Essay)
55. `/editorial-standards` (Trust Page)
56. `/_not-found` (404 Fallback)
