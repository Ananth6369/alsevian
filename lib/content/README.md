# Alsevian Editorial Content Engine & CMS Migration Architecture

This module implements Alsevian's production-ready, category-agnostic **Editorial Content Engine**.

---

## 1. CMS-Ready Data Boundary Architecture

The UI components and page routes **NEVER** manipulate raw data storage arrays directly. Instead, all data retrieval is abstracted through `lib/content/engine.ts`:

```
┌───────────────────────────────┐
│     React UI Components       │
│ (ArticleReadingLayout, etc.)  │
└───────────────┬───────────────┘
                │
                ▼
┌───────────────────────────────┐
│   lib/content/engine.ts API   │
│  (getPublishedContentBySlug)  │
└───────────────┬───────────────┘
                │
        ┌───────┴───────┐
        ▼               ▼
┌───────────────┐ ┌───────────────┐
│ Static Data   │ │  Future CMS   │
│ (seed.ts)     │ │ (Sanity API)  │
└───────────────┘ └───────────────┘
```

When Alsevian transitions to a Headless CMS (Sanity, Strapi, Contentful) or PostgreSQL database in the future, only `lib/content/engine.ts` needs to fetch from the remote API. **Zero React components or route handlers will need to be rewritten.**

---

## 2. Dynamic Reading Time Calculation

Reading time is calculated dynamically at runtime using word-count parsing across structured body blocks:

$$\text{Reading Time (minutes)} = \max\left(2, \left\lceil \frac{\text{Total Words}}{200 \text{ WPM}} \right\rceil\right)$$

---

## 3. Pre-Publication Data Validation

`validateArticleData(article)` ensures required fields (`title`, `slug`, `description`, `category`, `author`, `featuredImage`, `publishedAt`, `body`) exist before publishing to public listings or sitemaps.
