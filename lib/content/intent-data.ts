import { ContentIntent } from "./intent-types";

export const SAMPLE_INTENT_GUIDES: ContentIntent[] = [
  {
    id: "guide-first-automatic",
    slug: "best-first-automatic-watch",
    title: "Best First Automatic Watches: A Complete Buying Guide",
    description: "An independent research guide evaluating in-house mechanical movements, sapphire crystal hardness, and everyday wearing balance for first-time automatic watch buyers.",
    intent: "commercial-research",
    category: "watches",
    audience: "beginner",
    priceContext: "Under $500 / ₹40,000",
    productIds: ["prod-seiko-srpd55", "prod-orient-kamasu", "prod-citizen-tsuyosa"],
    relatedGuides: ["everyday-luxury-watches"],
    relatedComparisons: ["seiko-vs-orient"],
    priority: 1,
    status: "published",
    updatedAt: "2026-08-15",
    quickAnswer: "For a first automatic watch, prioritize a manufacture with proven in-house movement reliability (such as Seiko's 4R36 or Orient's F6922), at least 100m water resistance, and a case diameter that matches your wrist size.",
    buyingConsiderations: [
      "In-House Automatic Movement: Ensures long-term serviceability and power reserve stability.",
      "Crystal Hardness: Sapphire crystal offers maximum scratch protection compared to standard mineral glass.",
      "Water Resistance Rating: 100m to 200m water resistance with screw-down crown protection provides peace of mind for daily wear.",
      "Versatile Dial & Case Aesthetics: Neutral dial colors (black, blue, silver) transition easily from casual wear to office settings.",
    ],
    faq: [
      {
        question: "What is an automatic watch movement?",
        answer: "An automatic watch is a mechanical timepiece that winds itself automatically through the kinetic motion of the wearer's wrist, using an internal weighted rotor.",
      },
      {
        question: "How long will an automatic watch run when not worn?",
        answer: "Most entry-level automatic movements feature a power reserve of 40 to 41 hours. Higher-efficiency Swiss calibres (like the Powermatic 80) run up to 80 hours.",
      },
      {
        question: "Do automatic watches need battery replacements?",
        answer: "No. Automatic watches do not contain batteries; they rely entirely on mechanical mainspring tension for energy storage.",
      },
    ],
  },
  {
    id: "guide-everyday-luxury",
    slug: "everyday-luxury-watches",
    title: "Best Everyday Luxury Watches for Versatile Wear",
    description: "Objective evaluations of versatile everyday mechanical timepieces that combine integrated design, sapphire crystals, and reliable manufacture calibres.",
    intent: "commercial-research",
    category: "watches",
    audience: "everydayWearer",
    priceContext: "$500 – $1,500",
    productIds: ["prod-tissot-prx", "prod-hamilton-khaki-field", "prod-seiko-presage-cocktail"],
    relatedGuides: ["best-first-automatic-watch"],
    relatedComparisons: ["seiko-vs-orient"],
    priority: 2,
    status: "published",
    updatedAt: "2026-08-15",
    quickAnswer: "An ideal everyday luxury watch pairs versatile design with robust engineering—featuring 100m water resistance, anti-reflective sapphire glass, and a comfortable bracelet or strap.",
    buyingConsiderations: [
      "Integrated vs Traditional Case Design",
      "Calibre Power Reserve & Anti-Magnetic Hairsprings",
      "Ergonomic Case Thickness and Lug-to-Lug Span",
    ],
    faq: [
      {
        question: "What defines an everyday luxury watch?",
        answer: "An everyday luxury timepiece features high-grade finishing, reliable mechanical engineering, and a versatile design that transitions seamlessly between casual and formal occasions.",
      },
    ],
  },
];
