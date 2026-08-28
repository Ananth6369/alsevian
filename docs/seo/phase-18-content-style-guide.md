# Phase 18: Alsevian Global Content Style Guide & Template Library

This document provides the official editorial writing style guide and structural template library for all content published across **Alsevian** (`https://alsevian-3lsp.vercel.app`).

---

## 1. Editorial Voice & Brand Identity

Alsevian is an independent luxury publication dedicated to horology, design architecture, and objective comparative research.

### Core Persona Principles
- **Calm & Restrained**: Never shout, hype, or exaggerate. Avoid exclamation marks in editorial copy.
- **Factually Grounded**: Base horological claims on verified laboratory measurements, manufacturer specifications, and peer-reviewed horological history.
- **Horologically Precise**: Use correct industry terminology (calibre, escapement, power reserve, lug-to-lug, anglage, perlage, hacking).
- **Independent & Unbiased**: State limitations and trade-offs clearly without commercial fluff.

### Phrases & Formulas to Eliminate
- NO `"In today's fast-paced world..."`
- NO `"Whether you're a seasoned collector or a beginner..."`
- NO `"10 BEST WATCHES THAT WILL BLOW YOUR MIND!!!"`
- NO `"Number one secret to buying a luxury watch"`
- NO AI filler words (`testament`, `beacon`, `delve`, `tapestry`, `game-changer`, `unparalleled`, `seamless blend`).

---

## 2. Horological Vocabulary Standard

When writing watch content, use precise terminology:

| Term | Preferred Usage | Avoid / Incorrect |
|---|---|---|
| Movement / Calibre | Calibre 4R36, in-house movement | Engine, motor, clockwork |
| Winding Mechanism | Automatic self-winding rotor, manual-wind mainspring | Battery spinner, self-charger |
| Escapement | Swiss lever escapement, Co-Axial escapement | Ticking clicker |
| Frequency | 21,600 vph (3 Hz), 28,800 vph (4 Hz) | Speed rating |
| Crystal | Hardlex mineral crystal, Synthetic sapphire crystal | Glass cover |
| Case Finishing | Brushed lug tops, mirror-polished bevels | Shiny sides |
| Dimensions | 42.5mm case diameter, 13.4mm thickness, 46.0mm lug-to-lug | Size measurements |

---

## 3. Page Template Library

### Template A: Individual Watch Reference Profile (`/watches/[slug]`)
- **Purpose**: Definitive technical reference profile detailing movement engineering, case dimensions, and wearing ergonomics.
- **Search Intent**: Entity / Product Investigation
- **Recommended Structure**:
  1. `H1`: [Brand] [Model Name] [Reference Number]
  2. `H2`: Overview & Horological Context
  3. `H2`: Technical Specification Matrix
  4. `H2`: Movement Architecture & Calibre Analysis
  5. `H2`: Case Dimensions & Ergonomics
  6. `H2`: Dial, Hands & Legibility
  7. `H2`: Bracelet & Clasp Construction
  8. `H2`: Strengths & Technical Considerations
  9. `H2`: Editorial Verdict
  10. `H2`: Related Timepiece Profiles
- **Required Schema**: `Product`, `BreadcrumbList`

---

### Template B: Commercial Product Detail (`/watches/[brand]/[product]`)
- **Purpose**: Commercial presentation with fact sheet, buyer considerations, and verified retailer offers.
- **Search Intent**: Commercial / Transactional
- **Recommended Structure**:
  1. `H1`: [Brand] [Model Name]
  2. `H2`: Commercial Presentation & Retailer Options
  3. `H2`: Factual Specification Sheet
  4. `H2`: Defensible Buyer Considerations
  5. `H2`: Target Buyer Profile Alignment
  6. `H2`: Explore Related Timepieces
- **Required Schema**: `Product`, `BreadcrumbList`

---

### Template C: Brand Hub (`/brands/[slug]`)
- **Purpose**: Brand authority hub covering manufacture history, founding year, HQ, movement calibres, and collections.
- **Search Intent**: Brand / Entity Investigation
- **Recommended Structure**:
  1. `H1`: [Brand Name]
  2. `H2`: Manufacture History & Founding Heritage
  3. `H2`: Horological Innovations & Movement Calibres
  4. `H2`: Landmark Watch Collections
  5. `H2`: Published [Brand] Watch Profiles
  6. `H2`: Related Brand Articles & Research
- **Required Schema**: `Brand`, `BreadcrumbList`

---

### Template D: Side-by-Side Comparison (`/comparisons/[slug]`)
- **Purpose**: Head-to-head objective comparison evaluating two competing watches on technical specs, crystal, movement, and value.
- **Search Intent**: Comparative / Commercial Investigation
- **Recommended Structure**:
  1. `H1`: [Watch A] vs. [Watch B]: [Category] Comparison
  2. `H2`: Executive Takeaway & Key Differences
  3. `H2`: Head-to-Head Specification Matrix
  4. `H2`: Movement Calibre Comparison (Calibre A vs Calibre B)
  5. `H2`: Case Ergonomics & Finishing Evaluation
  6. `H2`: Target Buyer Suitability & Editorial Verdict
  7. `H2`: Interactive Comparison Selector
- **Required Schema**: `ItemPage`, `BreadcrumbList`

---

### Template E: Intent Buying Guide (`/guides/[slug]`)
- **Purpose**: Structured decision framework helping consumers make informed watch buying decisions.
- **Search Intent**: Commercial Investigation
- **Recommended Structure**:
  1. `H1`: [Guide Topic]: Buyer Decision Framework
  2. `H2`: Executive Takeaway & Quick Answer
  3. `H2`: Evaluation Methodology & Criteria
  4. `H2`: Key Buying Considerations (Movement, Crystal, Sizing)
  5. `H2`: Recommended Timepieces Grid
  6. `H2`: Decision Matrix Table
  7. `H2`: Frequently Asked Questions (Accordion)
- **Required Schema**: `Article`, `FAQPage`, `BreadcrumbList`
