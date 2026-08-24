# Alsevian Commercial Intelligence & Affiliate Architecture

This module implements Alsevian's commercial discovery layer across present and future luxury verticals (`watches`, `clothing`, `bags`, `shoes`, `jewelry`, `beauty`, `travel`, `hotels-experiences`).

---

## 1. Strict Editorial / Commercial Separation

Commercial data (`lib/commerce/`) is completely decoupled from editorial content (`lib/content/`).

- **No Hardcoded Links**: Article components never hardcode retailer URLs directly.
- **No Commission Bias**: Product recommendations are derived strictly from research suitability. Internal commission rates (`commissionRate`) are **NEVER** displayed on the frontend.
- **Commission Independence**: Recommendations work seamlessly even when `commission = 0` or affiliate URLs are unpopulated.

---

## 2. Market & Currency Handling

Supports market-specific offers (`IN`, `US`, `UK`, `EU`, `GLOBAL`) and primary currencies (`INR`, `USD`, `GBP`, `EUR`) without fake conversions.

---

## 3. URL Security & Data Validation

`validateAffiliateUrl(url)` enforces HTTPS protocol and rejects unsafe schemes (`javascript:`, `data:`).
Unverified retailer placeholders (Ashford, Jomashop, Jura Watches) use `status: "unknown"` and `affiliateUrl: undefined`.
