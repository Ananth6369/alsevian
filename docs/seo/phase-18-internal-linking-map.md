# Phase 18: Alsevian Internal Linking Architecture Map

This document establishes the exhaustive, hierarchical internal-linking matrix for **Alsevian** (`https://alsevian-3lsp.vercel.app`), mapping links out, links in, anchor text conventions, and topic cluster connectivity across all 56 prerendered routes.

---

## Hierarchical Internal Linking Flow

```
                      ┌───────────────────────────┐
                      │    HOMEPAGE (/) [P0]      │
                      └─────────────┬─────────────┘
                                    │
         ┌──────────────────────────┼──────────────────────────┐
         ▼                          ▼                          ▼
┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
│ WATCHES HUB      │       │ GUIDES HUB       │       │ BRANDS HUB       │
│ (/watches) [P0]  │       │ (/guides) [P0]   │       │ (/brands) [P0]   │
└────────┬─────────┘       └────────┬─────────┘       └────────┬─────────┘
         │                          │                          │
         ├──────────────────────────┼──────────────────────────┤
         ▼                          ▼                          ▼
┌──────────────────┐       ┌──────────────────┐       ┌──────────────────┐
│ WATCH PROFILES   │◄──────┤ COMPARISONS      │──────►│ MANUFACTURE      │
│ (/watches/[slug])│       │ (/comparisons/..)│       │ PAGES (/brands/.)│
└────────┬─────────┘       └──────────────────┘       └────────┬─────────┘
         │                                                     │
         └──────────────────────────┬──────────────────────────┘
                                    ▼
                       ┌──────────────────────────┐
                       │ COMMERCIAL PRODUCT PAGES │
                       │ (/watches/[brand]/[prod])│
                       └──────────────────────────┘
```

---

## Internal Linking Matrix (Top 25 Core Routes)

| Source URL | Source Page Title | Primary Links OUT (Target URLs) | Primary Links IN (Source URLs) | Recommended Anchor Text | Strategic Purpose |
|---|---|---|---|---|---|
| `/` | Homepage | `/watches`, `/guides`, `/brands`, `/comparisons`, `/luxury`, `/about` | Logo, Footer across all 56 pages | `Luxury Watches`, `Watch Buying Guides`, `Watch Brands`, `Watch Comparisons` | Pass homepage authority to 5 primary pillar hubs. |
| `/watches` | Watch Discovery Index | `/watches/seiko-5-sports-srpd55`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b`, `/watches/omega-speedmaster-professional-moonwatch-31030425001001`, `/brands` | Header, Footer, Homepage, `/guides` | `Seiko 5 Sports SRPD55`, `Orient Kamasu Diver`, `Omega Speedmaster Moonwatch` | Route discovery traffic to specific timepiece profiles. |
| `/guides` | Watch Buying Guides Hub | `/guides/best-first-automatic-watch`, `/guides/everyday-luxury-watches`, `/guides/how-to-choose-your-first-automatic-watch` | Header, Footer, Homepage | `Best First Automatic Watch`, `Everyday Luxury Watches Guide` | Channel intent traffic to decision frameworks. |
| `/brands` | Luxury Watch Brands Hub | `/brands/seiko`, `/brands/orient`, `/brands/tissot`, `/brands/omega` | Header, Footer, Homepage | `Seiko Watch Brand Guide`, `Orient Manufacture`, `Tissot Swiss Watches`, `Omega Watchmaker` | Transfer category authority to individual manufacture pages. |
| `/comparisons` | Watch Comparisons Hub | `/comparisons/seiko-5-sports-vs-orient-kamasu`, `/watches/seiko-5-sports-srpd55`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b` | Header, Footer, Homepage, `/guides/best-first-automatic-watch` | `Seiko 5 Sports vs Orient Kamasu Comparison` | Direct comparative search intent to head-to-head articles. |
| `/watches/seiko-5-sports-srpd55` | Seiko 5 Sports Profile | `/brands/seiko`, `/collections/seiko-5-sports`, `/comparisons/seiko-5-sports-vs-orient-kamasu`, `/watches/seiko/seiko-5-sports-srpd55` | `/watches`, `/brands/seiko`, `/collections/seiko-5-sports`, `/comparisons/...` | `Seiko Manufacture History`, `Seiko 5 Sports Collection`, `Seiko 5 vs Orient Kamasu`, `SRPD55 Commercial Presentation` | Connect reference specs with brand history, comparison, and commercial offer. |
| `/watches/orient-kamasu-automatic-diver-ra-aa0001b` | Orient Kamasu Profile | `/brands/orient`, `/collections/orient-kamasu`, `/comparisons/seiko-5-sports-vs-orient-kamasu`, `/watches/orient/orient-kamasu-automatic-diver` | `/watches`, `/brands/orient`, `/collections/orient-kamasu`, `/comparisons/...` | `Orient Manufacture History`, `Orient Kamasu Lineage`, `Seiko 5 vs Orient Kamasu`, `Kamasu Commercial Offer` | Link technical reference specs with manufacture origin and commercial page. |
| `/watches/omega-speedmaster-professional-moonwatch-31030425001001` | Omega Speedmaster Profile | `/brands/omega`, `/collections/omega-speedmaster`, `/watches/omega/omega-speedmaster-professional-moonwatch` | `/watches`, `/brands/omega`, `/collections/omega-speedmaster` | `Omega Manufacture History`, `Omega Speedmaster Collection`, `Speedmaster Commercial Intelligence` | Link haute horlogerie specs to brand history and commercial offer. |
| `/watches/seiko/seiko-5-sports-srpd55` | Seiko 5 Sports Product | `/watches/seiko-5-sports-srpd55`, `/brands/seiko`, `/guides/best-first-automatic-watch` | `/guides/best-first-automatic-watch`, `/watches` | `SRPD55 Reference Profile`, `Seiko Brand Guide`, `First Automatic Watch Buying Guide` | Provide commercial page exit routes back to reference profile and buying guide. |
| `/watches/orient/orient-kamasu-automatic-diver` | Orient Kamasu Product | `/watches/orient-kamasu-automatic-diver-ra-aa0001b`, `/brands/orient`, `/comparisons/seiko-5-sports-vs-orient-kamasu` | `/comparisons/seiko-5-sports-vs-orient-kamasu`, `/watches` | `Kamasu Reference Profile`, `Orient Brand Guide`, `Seiko 5 vs Orient Kamasu Comparison` | Provide commercial page exit routes back to reference specs and comparison. |
| `/watches/tissot/tissot-prx-powermatic-80` | Tissot PRX Product | `/brands/tissot`, `/guides/everyday-luxury-watches` | `/guides/everyday-luxury-watches`, `/watches` | `Tissot Manufacture History`, `Everyday Luxury Watches Guide` | Connect integrated bracelet product page to everyday watch guide. |
| `/watches/casio/casio-g-shock-ga-2100-1a1` | Casio CasiOak Product | `/watches`, `/guides/everyday-luxury-watches` | `/guides/everyday-luxury-watches`, `/watches` | `Watch Discovery Index`, `Everyday Luxury Watches Guide` | Connect durable quartz product page to everyday watch guide. |
| `/watches/rolex/rolex-submariner-date-126610ln` | Rolex Submariner Product | `/watches`, `/luxury/watches` | `/watches`, `/luxury/watches` | `Watch Discovery Index`, `Luxury Watches Vertical` | Connect luxury diver product page to haute horlogerie vertical. |
| `/watches/omega/omega-speedmaster-professional-moonwatch` | Omega Speedmaster Product | `/watches/omega-speedmaster-professional-moonwatch-31030425001001`, `/brands/omega`, `/collections/omega-speedmaster` | `/watches`, `/brands/omega` | `Speedmaster Reference Profile`, `Omega Brand Guide`, `Omega Speedmaster Line` | Connect commercial Moonwatch page to technical profile and collection hub. |
| `/brands/seiko` | Seiko Brand Hub | `/collections/seiko-5-sports`, `/watches/seiko-5-sports-srpd55`, `/watches/seiko/seiko-5-sports-srpd55` | `/brands`, `/watches/seiko-5-sports-srpd55` | `Seiko 5 Sports Collection`, `Seiko 5 Sports SRPD55 Reference`, `SRPD55 Commercial Page` | Direct brand traffic into collection hubs and individual watch profiles. |
| `/brands/orient` | Orient Brand Hub | `/collections/orient-kamasu`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b` | `/brands`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b` | `Orient Kamasu Collection`, `Orient Kamasu Diver Reference` | Direct brand traffic to Kamasu collection and watch profile. |
| `/brands/tissot` | Tissot Brand Hub | `/watches/tissot/tissot-prx-powermatic-80`, `/guides/everyday-luxury-watches` | `/brands`, `/watches/tissot/tissot-prx-powermatic-80` | `Tissot PRX Powermatic 80`, `Everyday Luxury Watches Guide` | Direct brand traffic to PRX product page and everyday guide. |
| `/brands/omega` | Omega Brand Hub | `/collections/omega-speedmaster`, `/watches/omega-speedmaster-professional-moonwatch-31030425001001` | `/brands`, `/watches/omega-speedmaster-professional-moonwatch-31030425001001` | `Omega Speedmaster Collection`, `Speedmaster Moonwatch Reference` | Direct brand traffic to Speedmaster collection and Moonwatch profile. |
| `/collections/seiko-5-sports` | Seiko 5 Sports Collection | `/watches/seiko-5-sports-srpd55`, `/brands/seiko` | `/brands/seiko`, `/watches/seiko-5-sports-srpd55` | `Seiko 5 Sports SRPD55 Profile`, `Seiko Manufacture History` | Connect collection page to specific watch profile and brand page. |
| `/collections/orient-kamasu` | Orient Kamasu Collection | `/watches/orient-kamasu-automatic-diver-ra-aa0001b`, `/brands/orient` | `/brands/orient`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b` | `Orient Kamasu Diver Profile`, `Orient Manufacture History` | Connect collection page to Kamasu watch profile and brand page. |
| `/collections/omega-speedmaster` | Omega Speedmaster Collection | `/watches/omega-speedmaster-professional-moonwatch-31030425001001`, `/brands/omega` | `/brands/omega`, `/watches/omega-speedmaster-professional-moonwatch-31030425001001` | `Omega Speedmaster Moonwatch Profile`, `Omega Manufacture History` | Connect collection page to Moonwatch reference profile and brand page. |
| `/comparisons/seiko-5-sports-vs-orient-kamasu` | Seiko 5 vs Kamasu Comp | `/watches/seiko-5-sports-srpd55`, `/watches/orient-kamasu-automatic-diver-ra-aa0001b`, `/guides/best-first-automatic-watch` | `/guides/best-first-automatic-watch`, `/comparisons` | `Seiko 5 Sports Profile`, `Orient Kamasu Profile`, `Best First Automatic Watch Guide` | Direct comparison readers to individual watch profiles and beginner guide. |
| `/guides/best-first-automatic-watch` | Best First Automatic Guide | `/watches/seiko/seiko-5-sports-srpd55`, `/watches/orient/orient-kamasu-automatic-diver`, `/comparisons/seiko-5-sports-vs-orient-kamasu` | `/guides`, Homepage | `Seiko 5 Sports SRPD55`, `Orient Kamasu Diver`, `Seiko 5 vs Orient Kamasu Comparison` | Direct buying guide traffic into commercial product pages and comparison article. |
| `/guides/everyday-luxury-watches` | Everyday Luxury Guide | `/watches/tissot/tissot-prx-powermatic-80`, `/watches/casio/casio-g-shock-ga-2100-1a1` | `/guides`, Homepage | `Tissot PRX Powermatic 80`, `Casio G-Shock CasiOak` | Direct everyday luxury guide traffic to Tissot PRX and CasiOak product pages. |
| `/education/what-is-an-automatic-watch-movement` | Automatic Movement Edu | `/guides/automatic-vs-quartz-watches`, `/watches/seiko-5-sports-srpd55` | `/education`, `/guides` | `Automatic vs Quartz Comparison`, `Seiko 4R36 Movement Profile` | Link educational mechanics content to comparison guide and watch calibre profile. |

---

## Anchor Text Guidelines & Rules

1. **Descriptive & Topic-Specific**: Always use clear, contextual anchor text such as `"Seiko 5 Sports SRPD55 Reference Profile"` or `"Orient Manufacture History"`.
2. **Never Use Generic Text**: Absolutely NO `"click here"`, `"learn more"`, `"this link"`, or `"read this"`.
3. **Exact Brand Names**: Preserve original manufacture spelling (e.g. `Seiko`, `Orient`, `Tissot`, `Omega`, `Rolex`).
4. **Natural Context**: Embed links within surrounding editorial sentences rather than isolated bullet lists where possible.
