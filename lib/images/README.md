# Alsevian High-Quality Editorial Image System

This document outlines the image architecture and performance rules for Alsevian across all present and future luxury categories (`watches`, `clothing`, `bags`, `shoes`, `jewelry`, `beauty`, `travel`, `hotels-experiences`).

---

## 1. Centralized Image Component: `EditorialImage`

Always use `EditorialImage` from `@/components/ui/EditorialImage`:

```tsx
import { EditorialImage } from "@/components/ui/EditorialImage";

<EditorialImage
  image={{
    src: "https://images.unsplash.com/...",
    alt: "Stainless steel automatic watch photographed against a dark architectural background",
    caption: "Seiko 5 Sports SRPD55 Reference Detail",
    credit: "Alsevian Horological Archives",
    aspectRatio: "16/9",
    priority: true, // Only for above-the-fold heroes
  }}
  sizes="(max-width: 768px) 100vw, 50vw"
/>
```

---

## 2. Standardized Aspect Ratios

- **Hero Visuals (`hero`)**: `16/9` or `21/9`
- **Editorial Features (`feature`)**: `16/9` or `3/2`
- **Article Body (`editorial`)**: `16/9` or `4/3`
- **Cards & Thumbnails (`card`)**: `16/10` or `4/3`
- **Portraits & Tailoring (`portrait`)**: `3/4`

---

## 3. Responsive Art Direction & Optimization Rules

- **Priority Loading**: Set `priority: true` **ONLY** on the primary above-the-fold hero image.
- **Lazy Loading**: All below-the-fold images lazy load automatically.
- **Responsive `sizes`**: Always supply layout-accurate `sizes` attributes (e.g. `(max-width: 1024px) 100vw, 50vw`) to prevent mobile browsers from fetching oversized desktop assets.
- **Neutral Error Fallback**: If an image fails to load, `EditorialImage` renders a clean, neutral editorial surface preserving page layout without broken browser icons.

---

## 4. Accessibility & Alt Text

- **No SEO Keyword Stuffing**: Alt text must accurately describe the image's visual subject.
  - **Good**: `"Black sunburst dial of the Orient Kamasu diver showing sapphire crystal and dolphin caseback"`
  - **Bad**: `"best cheap watch buy now luxury watch"`
