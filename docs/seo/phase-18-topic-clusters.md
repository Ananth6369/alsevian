# Phase 18: Alsevian Topical Cluster Architecture

This document defines the 12 core topical clusters across **Alsevian** (`https://alsevian-3lsp.vercel.app`), mapping pillar pages, supporting educational articles, commercial product landing pages, side-by-side comparisons, content gaps, and contextual internal linking paths.

---

## Topical Cluster Map Summary

```
                  ┌─────────────────────────────────────────┐
                  │          ALSEVIAN TOPICAL HUB           │
                  └────────────────────┬────────────────────┘
                                       │
      ┌────────────────────────────────┼────────────────────────────────┐
      ▼                                ▼                                ▼
┌───────────┐                    ┌───────────┐                    ┌───────────┐
│ CLUSTER 1 │                    │ CLUSTER 2 │                    │ CLUSTER 3 │
│ AUTOMATIC │                    │ DIVE      │                    │ BRANDS    │
│ WATCHES   │                    │ WATCHES   │                    │ HUB       │
└─────┬─────┘                    └─────┬─────┘                    └─────┬─────┘
      │                                │                                │
      ├► Pillar: /watches              ├► Pillar: /guides/diver-watch   ├► Pillar: /brands
      ├► Guide: /guides/best-first...  ├► Watch: /watches/orient-kama...├► Brand: /brands/seiko
      └► Article: /education/what-is.. └► Comp: /comparisons/seiko-5.. └► Brand: /brands/omega
```

---

## Cluster 1: Automatic Watches

- **Pillar Page**: `/watches` (Watch Discovery & Reference Index)
- **Supporting Buying Guides**: `/guides/best-first-automatic-watch`, `/guides/how-to-choose-your-first-automatic-watch`
- **Educational Content**: `/education/what-is-an-automatic-watch-movement`, `/guides/automatic-vs-quartz-watches`
- **Commercial Intent Pages**: `/watches/seiko/seiko-5-sports-srpd55`, `/watches/orient/orient-kamasu-automatic-diver`, `/watches/tissot/tissot-prx-powermatic-80`
- **Comparison Pages**: `/comparisons/seiko-5-sports-vs-orient-kamasu`
- **Current Content**: Seiko 5 Sports SRPD55, Orient Kamasu, Tissot PRX Powermatic 80.
- **Missing Content**: "How Automatic Watch Rotors Work", "Understanding Power Reserves: 40h vs 80h".
- **Internal Linking Pattern**: Hub (`/watches`) ↔ Buying Guide (`/guides/best-first-automatic-watch`) ↔ Product Pages ↔ Educational Mechanics Article.

---

## Cluster 2: Mechanical Watches

- **Pillar Page**: `/education` (Horological Education & Mechanics)
- **Supporting Buying Guides**: `/guides/automatic-vs-quartz-watches`, `/guides/heritage-vs-modern-watchmaking`
- **Educational Content**: `/education/what-is-an-automatic-watch-movement`
- **Commercial Intent Pages**: `/watches/omega/omega-speedmaster-professional-moonwatch`
- **Comparison Pages**: `/guides/automatic-vs-quartz-watches`
- **Current Content**: Speedmaster 3861 manual-wind, Seiko 4R36, Orient F6922, Tissot Powermatic 80.
- **Missing Content**: "Manual-Wind vs Automatic Mechanical Movements", "What Is Hacking and Hand-Winding?".
- **Internal Linking Pattern**: `/education` → `/education/what-is-an-automatic-watch-movement` → `/guides/automatic-vs-quartz-watches`.

---

## Cluster 3: Luxury Watches

- **Pillar Page**: `/luxury/watches` (Luxury Watches Vertical)
- **Supporting Buying Guides**: `/guides/everyday-luxury-watches`
- **Educational Content**: `/guides/heritage-vs-modern-watchmaking`
- **Commercial Intent Pages**: `/watches/rolex/rolex-submariner-date-126610ln`, `/watches/omega/omega-speedmaster-professional-moonwatch`
- **Comparison Pages**: N/A (Planned: Rolex Submariner vs Omega Seamaster)
- **Current Content**: Rolex Submariner Date 126610LN, Omega Speedmaster Professional Moonwatch.
- **Missing Content**: "Entry-Level Swiss Luxury Watches Under $2,000", "The Definition of Haute Horlogerie".
- **Internal Linking Pattern**: `/luxury/watches` ↔ `/guides/everyday-luxury-watches` ↔ `/watches/rolex/...`.

---

## Cluster 4: Dive Watches

- **Pillar Page**: `/watches` (Filtered by Diver category)
- **Supporting Buying Guides**: `/guides/best-first-automatic-watch`
- **Educational Content**: N/A (Planned: "ISO 6425 Dive Watch Standards Explained")
- **Commercial Intent Pages**: `/watches/seiko/seiko-5-sports-srpd55`, `/watches/orient/orient-kamasu-automatic-diver`, `/watches/rolex/rolex-submariner-date-126610ln`
- **Comparison Pages**: `/comparisons/seiko-5-sports-vs-orient-kamasu`
- **Current Content**: Seiko SRPD55 (100m diver-style), Orient Kamasu (200m ISO diver), Rolex Submariner (300m professional diver).
- **Missing Content**: "Best Automatic Dive Watches Under $500", "Understanding Water Resistance Ratings (100m vs 200m vs 300m)".
- **Internal Linking Pattern**: `/comparisons/seiko-5-sports-vs-orient-kamasu` → `/watches/seiko-5-sports-srpd55` & `/watches/orient-kamasu-automatic-diver-ra-aa0001b`.

---

## Cluster 5: Chronographs

- **Pillar Page**: `/watches` (Filtered by Chronograph category)
- **Supporting Buying Guides**: N/A (Planned: "The Complete Guide to Mechanical Chronographs")
- **Educational Content**: N/A (Planned: "Column Wheel vs Cam-Actuated Chronographs")
- **Commercial Intent Pages**: `/watches/omega/omega-speedmaster-professional-moonwatch`
- **Comparison Pages**: N/A (Planned: Omega Speedmaster vs Zenith El Primero)
- **Current Content**: Omega Speedmaster Professional Moonwatch (calibre 3861 manual-wind chronograph).
- **Missing Content**: "Best Mechanical Chronographs", "How to Use a Tachymeter Bezel".
- **Internal Linking Pattern**: `/collections/omega-speedmaster` ↔ `/watches/omega-speedmaster-professional-moonwatch-31030425001001`.

---

## Cluster 6: Watch Movements

- **Pillar Page**: `/education` (Horological Education & Mechanics)
- **Supporting Buying Guides**: `/guides/understanding-seiko-watchmaking`, `/guides/automatic-vs-quartz-watches`
- **Educational Content**: `/education/what-is-an-automatic-watch-movement`, `/guides/the-mechanics-of-perpetual-calendars`
- **Commercial Intent Pages**: `/watches/tissot/tissot-prx-powermatic-80`
- **Comparison Pages**: `/guides/automatic-vs-quartz-watches`
- **Current Content**: Calibre breakdowns for Seiko 4R36, Orient F6922, Tissot Powermatic 80, Omega 3861, Rolex 3235.
- **Missing Content**: "In-House Movements vs ETA/Sellita Ebauches", "What Is a Silicon Balance Spring?".
- **Internal Linking Pattern**: `/education/what-is-an-automatic-watch-movement` ↔ Calibre sections on `/watches/[slug]` reference profiles.

---

## Cluster 7: First-Time Buyers

- **Pillar Page**: `/guides` (Watch & Luxury Buying Guides Hub)
- **Supporting Buying Guides**: `/guides/best-first-automatic-watch`, `/guides/how-to-choose-your-first-automatic-watch`
- **Educational Content**: `/education/what-is-an-automatic-watch-movement`
- **Commercial Intent Pages**: `/watches/seiko/seiko-5-sports-srpd55`, `/watches/orient/orient-kamasu-automatic-diver`, `/watches/casio/casio-g-shock-ga-2100-1a1`
- **Comparison Pages**: `/comparisons/seiko-5-sports-vs-orient-kamasu`
- **Current Content**: "Best First Automatic Watch", "How to Choose Your First Automatic Watch".
- **Missing Content**: "Mechanical Watch Maintenance & Servicing Costs for Beginners", "Watch Sizing: Case Diameter vs Wrist Circumference".
- **Internal Linking Pattern**: `/guides/best-first-automatic-watch` → `/comparisons/seiko-5-sports-vs-orient-kamasu` → `/watches/seiko/seiko-5-sports-srpd55`.

---

## Cluster 8: Watch Brands

- **Pillar Page**: `/brands` (Luxury Watch Brands Hub)
- **Supporting Buying Guides**: `/guides/understanding-seiko-watchmaking`
- **Educational Content**: N/A
- **Commercial Intent Pages**: `/brands/seiko`, `/brands/orient`, `/brands/tissot`, `/brands/omega`
- **Comparison Pages**: N/A
- **Current Content**: Seiko, Orient, Tissot, Omega brand guides.
- **Missing Content**: Rolex Manufacture Profile, Casio Brand Profile, Tudor Brand Profile, Hamilton Brand Profile.
- **Internal Linking Pattern**: `/brands` → `/brands/[slug]` → `/collections/[slug]` → `/watches/[slug]`.

---

## Cluster 9: Watch Comparisons

- **Pillar Page**: `/comparisons` (Watch Comparisons Hub)
- **Supporting Buying Guides**: `/guides/best-first-automatic-watch`, `/guides/everyday-luxury-watches`
- **Educational Content**: `/guides/automatic-vs-quartz-watches`
- **Commercial Intent Pages**: `/comparisons/seiko-5-sports-vs-orient-kamasu`
- **Comparison Pages**: `/comparisons/seiko-5-sports-vs-orient-kamasu`
- **Current Content**: Seiko 5 Sports vs Orient Kamasu.
- **Missing Content**: "Tissot PRX vs Casio CasiOak", "Rolex Submariner vs Omega Speedmaster", "Seiko 5 Sports vs Tissot PRX".
- **Internal Linking Pattern**: `/comparisons` → `/comparisons/[slug]` ↔ Product Detail Pages of compared watches.

---

## Cluster 10: Watch Collections

- **Pillar Page**: `/brands` (or `/watches`)
- **Supporting Buying Guides**: `/guides/understanding-seiko-watchmaking`
- **Educational Content**: N/A
- **Commercial Intent Pages**: `/collections/seiko-5-sports`, `/collections/orient-kamasu`, `/collections/omega-speedmaster`
- **Comparison Pages**: N/A
- **Current Content**: Seiko 5 Sports, Orient Kamasu, Omega Speedmaster collections.
- **Missing Content**: Tissot PRX Collection, Rolex Submariner Collection, Casio G-Shock GA-2100 Collection.
- **Internal Linking Pattern**: `/brands/[brand]` → `/collections/[collection]` → `/watches/[slug]`.

---

## Cluster 11: Horology Education

- **Pillar Page**: `/education` (Luxury & Horology Education Hub)
- **Supporting Buying Guides**: `/guides/automatic-vs-quartz-watches`, `/guides/how-to-choose-your-first-automatic-watch`
- **Educational Content**: `/education/what-is-an-automatic-watch-movement`, `/guides/the-mechanics-of-perpetual-calendars`
- **Commercial Intent Pages**: N/A
- **Comparison Pages**: `/guides/automatic-vs-quartz-watches`
- **Current Content**: Automatic movement mechanics, perpetual calendar mechanics.
- **Missing Content**: "Understanding Watch Complications: Chronograph, GMT, Moonphase", "What Is a Tourbillon?".
- **Internal Linking Pattern**: `/education` → `/education/[slug]` ↔ Technical sections of reference profiles.

---

## Cluster 12: Watchmaking / Craftsmanship

- **Pillar Page**: `/editorial` (Editorial Stories & Horological Essays)
- **Supporting Buying Guides**: `/guides/heritage-vs-modern-watchmaking`
- **Educational Content**: `/guides/the-mechanics-of-perpetual-calendars`
- **Commercial Intent Pages**: N/A
- **Comparison Pages**: `/guides/heritage-vs-modern-watchmaking`
- **Current Content**: Heritage vs Modern Watchmaking, Mechanics of Perpetual Calendars.
- **Missing Content**: "The Art of Dial Finishing: Guilloché, Enamel, and Sunburst", "Movement Decoration: Anglage, Perlage, and Geneva Stripes".
- **Internal Linking Pattern**: `/editorial` → `/editorial/[slug]` → `/about/editorial-methodology`.
