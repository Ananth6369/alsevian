/**
 * Strongly Typed Homepage Content Data Model for Alsevian.
 * Decouples presentation from content data, preparing the application for Phase 4+ editorial CMS integration.
 */

export interface HeroData {
  eyebrow: string;
  headline: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  heroImage: {
    src: string;
    alt: string;
    aspectRatio: "16/9" | "4/3" | "3/2";
  };
}

export interface EditorialIntroductionData {
  heading: string;
  subheading: string;
  pillars: {
    title: string;
    description: string;
    icon: string;
  }[];
}

export interface WatchDiscoveryCategory {
  id: string;
  slug: string;
  title: string;
  description: string;
  tag: string;
  href: string;
}

export interface FeaturedStoryData {
  category: string;
  title: string;
  excerpt: string;
  readingTimeMinutes: number;
  publishedDate: string;
  author: string;
  href: string;
  imageUrl: string;
  imageAlt: string;
}

export interface BuyingGuideCardData {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  href: string;
}

export interface BrandDiscoveryItemData {
  id: string;
  slug: string;
  name: string;
  origin: string;
  founded: number;
  specialty: string;
  href: string;
}

export interface EditorialCTAData {
  heading: string;
  description: string;
  ctaText: string;
  ctaHref: string;
}

export const HOMEPAGE_DATA: {
  hero: HeroData;
  introduction: EditorialIntroductionData;
  categories: WatchDiscoveryCategory[];
  featuredStory: FeaturedStoryData;
  buyingGuides: BuyingGuideCardData[];
  brands: BrandDiscoveryItemData[];
  cta: EditorialCTAData;
} = {
  hero: {
    eyebrow: "Independent Horological Editorial",
    headline: "Discover the Watch Worth Wearing.",
    description:
      "Alsevian helps readers discover, research, and compare fine timepieces across mechanical movements, heritage brands, and architectural styles.",
    primaryCta: {
      label: "Explore Watches",
      href: "/watches",
    },
    secondaryCta: {
      label: "Read the Guides",
      href: "/guides",
    },
    heroImage: {
      src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop",
      alt: "Close-up detail of a fine luxury mechanical watch dial and case architecture",
      aspectRatio: "16/9",
    },
  },
  introduction: {
    heading: "Thoughtful guidance for choosing your next watch.",
    subheading:
      "Navigating fine horology requires clarity. We evaluate timepieces through technical precision, case proportion, historical significance, and long-term wearing comfort.",
    pillars: [
      {
        title: "Curated Discovery",
        description:
          "Explore timepieces categorized by mechanical movement, case architecture, and design era.",
        icon: "compass",
      },
      {
        title: "Objective Research",
        description:
          "Technical movement breakdowns and finishing evaluations written with calm editorial independence.",
        icon: "microscope",
      },
      {
        title: "Comparative Analysis",
        description:
          "Side-by-side comparative models evaluating craftsmanship, ergonomics, and horological value.",
        icon: "scale",
      },
    ],
  },
  categories: [
    {
      id: "cat-1",
      slug: "luxury-watches",
      title: "Luxury Timepieces",
      description: "Haute horlogerie, manufacture movements, and high-complication references.",
      tag: "Haute Horlogerie",
      href: "/watches",
    },
    {
      id: "cat-2",
      slug: "automatic-movements",
      title: "Automatic Movements",
      description: "Self-winding mechanical movements, power reserve dynamics, and caliber mechanics.",
      tag: "Calibre Mechanics",
      href: "/watches",
    },
    {
      id: "cat-3",
      slug: "vintage-heritage",
      title: "Vintage & Heritage",
      description: "Historical watch designs, archival re-issues, and mid-century aesthetic icons.",
      tag: "Heritage Archive",
      href: "/watches",
    },
    {
      id: "cat-4",
      slug: "swiss-manufactures",
      title: "Swiss Manufactures",
      description: "Traditional Swiss watchmaking houses, Geneva seal finishing, and valley history.",
      tag: "Swiss Manufacture",
      href: "/brands",
    },
    {
      id: "cat-5",
      slug: "everyday-luxury",
      title: "Everyday Luxury",
      description: "Versatile timepieces engineered for daily wearability, ergonomics, and durability.",
      tag: "Everyday Wear",
      href: "/watches",
    },
    {
      id: "cat-6",
      slug: "comparative-research",
      title: "Comparative Research",
      description: "Side-by-side analytical frameworks comparing competing watch references.",
      tag: "Analytical Specs",
      href: "/comparisons",
    },
  ],
  featuredStory: {
    category: "Horological Research",
    title: "The Mechanics of Perpetual Calendars: Architecture & Power Reserve Dynamics",
    excerpt:
      "An analytical examination into how modern manufacture watchmakers solve four-year mechanical leap year calculations within ultra-thin case profiles.",
    readingTimeMinutes: 7,
    publishedDate: "August 2026",
    author: "Julian Vance",
    href: "/editorial/the-mechanics-of-perpetual-calendars",
    imageUrl: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Detailed view of an intricate perpetual calendar wristwatch dial",
  },
  buyingGuides: [
    {
      id: "bg-1",
      slug: "how-to-choose-your-first-automatic-watch",
      title: "Selecting Your First Mechanical Automatic Watch",
      category: "Buying Guide",
      summary:
        "Key considerations when entering mechanical watchmaking: movement origin, case sizing, and maintenance expectations.",
      href: "/guides/how-to-choose-your-first-automatic-watch",
    },
    {
      id: "bg-2",
      slug: "what-is-an-automatic-watch-movement",
      title: "What Is an Automatic Watch Movement?",
      category: "Educational Guide",
      summary:
        "An analytical breakdown of self-winding rotor dynamics, mainspring energy storage, and balance wheel escapements.",
      href: "/education/what-is-an-automatic-watch-movement",
    },
    {
      id: "bg-3",
      slug: "understanding-seiko-watchmaking",
      title: "Swiss Horology & Manufacture History",
      category: "Brand Guide",
      summary:
        "Understanding heritage watchmaking, in-house manufacture calibres, and classic finishing standards.",
      href: "/brands/understanding-seiko-watchmaking",
    },
    {
      id: "bg-4",
      slug: "automatic-vs-quartz-watches",
      title: "Quartz Precision vs. Mechanical Craftsmanship",
      category: "Comparative Study",
      summary:
        "Comparing high-frequency quartz resonators with traditional balance wheel mechanical escapements.",
      href: "/comparisons/automatic-vs-quartz-watches",
    },
  ],
  brands: [
    {
      id: "b-1",
      slug: "seiko",
      name: "Seiko",
      origin: "Japan",
      founded: 1881,
      specialty: "In-house mechanical & Spring Drive calibres",
      href: "/brands",
    },
    {
      id: "b-2",
      slug: "citizen",
      name: "Citizen",
      origin: "Japan",
      founded: 1918,
      specialty: "High-accuracy quartz & Eco-Drive solar",
      href: "/brands",
    },
    {
      id: "b-3",
      slug: "tissot",
      name: "Tissot",
      origin: "Switzerland",
      founded: 1853,
      specialty: "Powermatic 80 movements & heritage sports",
      href: "/brands",
    },
    {
      id: "b-4",
      slug: "hamilton",
      name: "Hamilton",
      origin: "Switzerland / USA",
      founded: 1892,
      specialty: "Field watches & aviation horology",
      href: "/brands",
    },
    {
      id: "b-5",
      slug: "longines",
      name: "Longines",
      origin: "Switzerland",
      founded: 1832,
      specialty: "High-frequency chronographs & classic elegance",
      href: "/brands",
    },
    {
      id: "b-6",
      slug: "orient",
      name: "Orient",
      origin: "Japan",
      founded: 1950,
      specialty: "In-house mechanical movements & diver watches",
      href: "/brands",
    },
    {
      id: "b-7",
      slug: "omega",
      name: "Omega",
      origin: "Switzerland",
      founded: 1848,
      specialty: "Co-Axial escapements & chronometer precision",
      href: "/brands",
    },
    {
      id: "b-8",
      slug: "rolex",
      name: "Rolex",
      origin: "Switzerland",
      founded: 1905,
      specialty: "Oyster cases & perpetual movement reliability",
      href: "/brands",
    },
  ],
  cta: {
    heading: "Find Your Next Timepiece",
    description:
      "Explore our comprehensive horological guides, mechanical breakdowns, and objective comparative research.",
    ctaText: "Explore the Guides",
    ctaHref: "/guides",
  },
};
