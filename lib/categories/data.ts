import { LuxuryCategory } from "./types";

export const LUXURY_CATEGORIES: LuxuryCategory[] = [
  {
    id: "cat-watches",
    slug: "watches",
    name: "Luxury Watches",
    shortName: "Watches",
    description: "Independent research, movement specifications, and thoughtful guidance for discovering timepieces worth knowing.",
    editorialDescription:
      "Our flagship horological vertical exploring fine mechanical timepieces, manufacture calibres, case ergonomics, and comparative research.",
    heroImage: {
      src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
      alt: "Intricate mechanical watch movement architecture",
      caption: "Alsevian Horological Research Index",
    },
    status: "active",
    featured: true,
    sortOrder: 1,
    subcategories: ["Chronographs", "Divers", "Dress Watches", "Everyday Luxury", "Haute Horlogerie"],
    contentTypes: ["editorial", "guide", "comparison", "brand", "product"],
    seo: {
      title: "Luxury Watches & Horological Discovery | Alsevian",
      description: "Explore luxury mechanical timepieces, movement specifications, and objective buying guides.",
    },
  },

  {
    id: "cat-clothing",
    slug: "clothing",
    name: "Luxury Clothing & Tailoring",
    shortName: "Clothing",
    description: "Architectural tailoring, artisan textiles, and enduring wardrobing principles.",
    editorialDescription:
      "Thoughtful research into bespoke tailoring, high-performance natural fibers, and timeless luxury apparel.",
    status: "coming_soon",
    featured: false,
    sortOrder: 2,
    subcategories: ["Designer Apparel", "Bespoke Tailoring", "Luxury Outerwear", "Artisan Cashmere"],
    contentTypes: ["editorial", "guide", "brand", "product"],
    seo: {
      title: "Luxury Clothing & Tailoring Research | Alsevian",
      description: "Artisan textiles, bespoke tailoring, and wardrobing principles.",
    },
  },

  {
    id: "cat-bags",
    slug: "bags",
    name: "Leather Goods & Luxury Bags",
    shortName: "Bags",
    description: "Master leathercraft, saddle stitching, and classic handbag architecture.",
    editorialDescription:
      "Analytical evaluations of full-grain leather heritage houses, construction methods, and iconic handbag references.",
    status: "coming_soon",
    featured: false,
    sortOrder: 3,
    subcategories: ["Handbags", "Tote Bags", "Travel Luggage", "Crossbody Bags"],
    contentTypes: ["editorial", "guide", "comparison", "brand", "product"],
    seo: {
      title: "Luxury Leather Goods & Handbag Architecture | Alsevian",
      description: "Master leathercraft, saddle stitching, and iconic handbag discovery.",
    },
  },

  {
    id: "cat-shoes",
    slug: "shoes",
    name: "Artisan Footwear & Shoes",
    shortName: "Shoes",
    description: "Goodyear-welted footwear, artisan lasts, and luxury cordwainer heritage.",
    editorialDescription:
      "Technical guidance covering Goodyear welting, leather patinas, and artisan shoe manufacture.",
    status: "coming_soon",
    featured: false,
    sortOrder: 4,
    subcategories: ["Loafers", "Goodyear-Welted Dress Shoes", "Designer Footwear", "Luxury Boots"],
    contentTypes: ["editorial", "guide", "brand", "product"],
    seo: {
      title: "Artisan Footwear & Goodyear-Welted Shoes | Alsevian",
      description: "Goodyear-welted footwear, artisan lasts, and cordwainer craftsmanship.",
    },
  },

  {
    id: "cat-jewelry",
    slug: "jewelry",
    name: "Fine Jewelry & High Horology",
    shortName: "Jewelry",
    description: "Precious metals, gemstone origin, and master goldsmithing techniques.",
    editorialDescription:
      "Independent editorial analysis evaluating high jewelry craftsmanship, precious metals, and solitaire settings.",
    status: "coming_soon",
    featured: false,
    sortOrder: 5,
    subcategories: ["High Jewelry", "Rings", "Necklaces", "Bracelets", "Gemology"],
    contentTypes: ["editorial", "guide", "brand", "product"],
    seo: {
      title: "Fine Jewelry & High Horology Research | Alsevian",
      description: "Precious metals, gemology research, and high jewelry craftsmanship.",
    },
  },

  {
    id: "cat-beauty",
    slug: "beauty",
    name: "Haute Parfumerie & Skincare",
    shortName: "Beauty",
    description: "Artisan perfumery, rare olfactory notes, and advanced dermatological formulation.",
    editorialDescription:
      "Explorations into niche perfume houses, botanical extraction methods, and luxury skincare formulation.",
    status: "coming_soon",
    featured: false,
    sortOrder: 6,
    subcategories: ["Haute Parfumerie", "Niche Fragrance", "Advanced Skincare", "Luxury Grooming"],
    contentTypes: ["editorial", "guide", "brand", "product"],
    seo: {
      title: "Haute Parfumerie & Advanced Skincare | Alsevian",
      description: "Niche fragrance houses, rare olfactory notes, and formulation science.",
    },
  },

  {
    id: "cat-travel",
    slug: "travel",
    name: "Luxury Travel & Destinations",
    shortName: "Travel",
    description: "Curated journeys, private aviation, and secluded cultural sanctuaries.",
    editorialDescription:
      "Editorial travel guides exploring remote natural reserves, cultural itineraries, and private expeditions.",
    status: "coming_soon",
    featured: false,
    sortOrder: 7,
    subcategories: ["Private Journeys", "Cultural Expeditions", "Island Sanctuaries", "Alpine Retreats"],
    contentTypes: ["editorial", "guide", "destination", "experience"],
    seo: {
      title: "Luxury Travel & Secluded Destinations | Alsevian",
      description: "Curated journeys, private expeditions, and cultural sanctuaries.",
    },
  },

  {
    id: "cat-hotels",
    slug: "hotels-experiences",
    name: "Hotels & Unique Experiences",
    shortName: "Hotels",
    description: "Architectural hospitality, historic estates, and bespoke culinary retreats.",
    editorialDescription:
      "Thoughtful evaluations of historic grand hotels, architectural villas, and Michelin-starred dining sanctuaries.",
    status: "coming_soon",
    featured: false,
    sortOrder: 8,
    subcategories: ["Historic Grand Hotels", "Architectural Villas", "Bespoke Resorts", "Private Dining"],
    contentTypes: ["editorial", "guide", "experience"],
    seo: {
      title: "Luxury Hotels & Architectural Hospitality | Alsevian",
      description: "Historic grand hotels, private villas, and bespoke hospitality experiences.",
    },
  },
];
