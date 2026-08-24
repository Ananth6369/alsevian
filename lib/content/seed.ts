import { ArticleContent, Author, Category } from "./types";

export const SEED_AUTHORS: Record<string, Author> = {
  julian: {
    id: "author-julian-vance",
    name: "Julian Vance",
    slug: "julian-vance",
    role: "Horological Research Writer",
    bio: "Focuses on mechanical movement architecture, manufacture histories, and objective comparative analysis for Alsevian.",
  },
  editorialBoard: {
    id: "author-editorial-board",
    name: "Alsevian Editorial Board",
    slug: "editorial-board",
    role: "Editorial Group",
    bio: "Collaborative research and analytical reviews produced by Alsevian editors.",
  },
};

export const SEED_CATEGORIES: Record<string, Category> = {
  guides: {
    id: "cat-guides",
    name: "Buying Guides",
    slug: "guides",
    description: "Objective research and structured purchasing considerations for collectors and enthusiasts.",
  },
  education: {
    id: "cat-education",
    name: "Horological Education",
    slug: "education",
    description: "Clear explanations of mechanical movements, complications, finishing standards, and terminology.",
  },
  comparisons: {
    id: "cat-comparisons",
    name: "Comparisons",
    slug: "comparisons",
    description: "Analytical side-by-side evaluations comparing competing timepieces, calibres, and technologies.",
  },
  brands: {
    id: "cat-brands",
    name: "Watch Brands",
    slug: "brands",
    description: "Histories, manufacture capabilities, landmark references, and philosophies of watchmaking houses.",
  },
  editorial: {
    id: "cat-editorial",
    name: "Editorial Stories",
    slug: "editorial",
    description: "In-depth horological research, design architecture essays, and historical spotlight features.",
  },
};

export const SEED_ARTICLES: ArticleContent[] = [
  // 1. BUYING GUIDE SEED RECORD
  {
    id: "article-bg-001",
    slug: "how-to-choose-your-first-automatic-watch",
    title: "How to Choose Your First Automatic Watch",
    description:
      "A structured guide detailing key considerations when selecting your first mechanical automatic timepiece, including movement origin, case proportion, and maintenance.",
    excerpt:
      "Entering mechanical watchmaking requires understanding key factors: movement origin, case ergonomics, power reserve, and long-term service expectations.",
    contentType: "BUYING_GUIDE",
    category: SEED_CATEGORIES.guides,
    tags: ["Automatic", "Mechanical", "Swiss", "Japanese", "Everyday"],
    author: SEED_AUTHORS.julian,
    publishedAt: "2026-08-15T09:00:00Z",
    status: "published",
    readingTimeMinutes: 6,
    featuredImage: {
      src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop",
      alt: "Close-up detail of an automatic mechanical wristwatch dial and stainless steel case",
      credit: "Unsplash Horology Reference",
    },
    seo: {
      title: "How to Choose Your First Automatic Watch | Alsevian Guide",
      description:
        "Learn how to select your first mechanical automatic watch. Key considerations on movement types, case sizing, and maintenance.",
    },
    relatedContentIds: ["article-edu-001", "article-comp-001"],
    body: [
      {
        type: "paragraph",
        content:
          "Selecting your first automatic mechanical watch is an engaging step into horology. Unlike battery-powered quartz watches, an automatic timepiece relies on a self-winding mechanical movement powered by the natural motion of your wrist.",
      },
      {
        type: "heading",
        level: 2,
        content: "1. Understand Movement Origin & Calibre Architecture",
      },
      {
        type: "paragraph",
        content:
          "The heart of any automatic watch is its movement (or calibre). Broadly speaking, entry-to-mid-tier mechanical watches utilize established, highly reliable self-winding engines manufactured in Japan or Switzerland.",
      },
      {
        type: "callout",
        title: "Key Rule of Wrist Ergonomics",
        text: "Always consider luggage lug-to-lug distance rather than case diameter alone. A 40mm case with short curved lugs often wears smaller than a 38mm case with straight extended lugs.",
        variant: "aubergine",
      },
      {
        type: "heading",
        level: 2,
        content: "Core Parameters to Compare",
      },
      {
        type: "table",
        headers: ["Parameter", "Entry Mechanical Standard", "Mid-Tier Luxury Standard"],
        rows: [
          ["Power Reserve", "38 to 41 Hours", "70 to 80 Hours"],
          ["Frequency", "21,600 vph (3 Hz)", "28,800 vph (4 Hz)"],
          ["Winding Mechanism", "Bi-directional or Uni-directional Rotor", "Optimized Rotor with Ball Bearings"],
          ["Crystal", "Hardlex or Mineral Glass", "Synthetic Sapphire with AR Coating"],
        ],
      },
      {
        type: "heading",
        level: 2,
        content: "2. Case Sizing & Daily Ergonomics",
      },
      {
        type: "paragraph",
        content:
          "Proportion defines long-term wearing satisfaction. When reviewing watch dimensions, evaluate case diameter, case thickness, and lug-to-lug distance against your wrist size.",
      },
      {
        type: "bulletList",
        items: [
          "Case Diameter: 36mm to 40mm is widely considered the versatile classic sweet spot.",
          "Case Thickness: Sub-12mm profiles slip comfortably under dress shirt cuffs.",
          "Water Resistance: Look for 50m to 100m water resistance for daily peace of mind.",
        ],
      },
      {
        type: "quote",
        quote: "Proportion and mechanical reliability are the true marks of an enduring timepiece.",
        attribution: "Alsevian Horological Research",
      },
    ],
  },

  // 2. EDUCATION SEED RECORD
  {
    id: "article-edu-001",
    slug: "what-is-an-automatic-watch-movement",
    title: "What Is an Automatic Watch Movement?",
    description:
      "A technical explanation of how self-winding mechanical watch movements store energy, regulate timekeeping, and operate without batteries.",
    excerpt:
      "An automatic watch movement utilizes an oscillating weighted rotor to continuously wind a mainspring through the wearer's daily kinetic motion.",
    contentType: "EDUCATION",
    category: SEED_CATEGORIES.education,
    tags: ["Automatic", "Mechanical", "Swiss", "Japanese"],
    author: SEED_AUTHORS.editorialBoard,
    publishedAt: "2026-08-10T10:00:00Z",
    status: "published",
    readingTimeMinutes: 5,
    featuredImage: {
      src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
      alt: "Intricate mechanical watch balance wheel and movement bridge detail",
      credit: "Unsplash Horology Reference",
    },
    seo: {
      title: "What Is an Automatic Watch Movement? | Alsevian Education",
      description:
        "Learn how automatic watch movements work. Technical breakdown of rotors, mainsprings, gear trains, and balance wheel escapements.",
    },
    relatedContentIds: ["article-bg-001", "article-comp-001"],
    body: [
      {
        type: "paragraph",
        content:
          "An automatic watch movement (also known as a self-winding movement) is a mechanical engine that generates operational power from the natural kinetic motion of the wearer's wrist.",
      },
      {
        type: "heading",
        level: 2,
        content: "The Five Core Mechanical Systems",
      },
      {
        type: "numberedList",
        items: [
          "The Oscillating Weight (Rotor): A weighted semi-circular rotor that pivots freely as your wrist moves.",
          "The Mainspring Barrel: A coiled spring container that stores potential mechanical energy.",
          "The Gear Train: A sequence of gears that transmits rotational power from the mainspring to the escapement.",
          "The Escapement: The regulator mechanism (pallet fork and escape wheel) that meters energy into precise pulses.",
          "The Balance Wheel & Hairspring: The regulating heart that oscillates at a fixed frequency (e.g., 28,800 beats per hour) to drive timekeeping.",
        ],
      },
      {
        type: "callout",
        title: "Did You Know?",
        text: "The first self-winding pocket watch mechanisms were invented in the 18th century by Abraham-Louis Perrelet, later adapted for wristwatches in the 1920s by John Harwood.",
        variant: "champagne",
      },
    ],
  },

  // 3. COMPARISON SEED RECORD
  {
    id: "article-comp-001",
    slug: "automatic-vs-quartz-watches",
    title: "Automatic vs. Quartz Watches: A Comparative Study",
    description:
      "An analytical comparison examining accuracy, mechanical longevity, maintenance, craftsmanship, and wearing philosophy between automatic and quartz timepieces.",
    excerpt:
      "Comparing high-frequency quartz electronic precision against traditional mechanical balance wheel craftsmanship across daily wearing scenarios.",
    contentType: "COMPARISON",
    category: SEED_CATEGORIES.comparisons,
    tags: ["Automatic", "Quartz", "Swiss", "Japanese", "Everyday"],
    author: SEED_AUTHORS.julian,
    publishedAt: "2026-08-12T14:30:00Z",
    status: "published",
    readingTimeMinutes: 7,
    featuredImage: {
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
      alt: "Side-by-side aesthetic representation of fine watch dials and case finishing",
      credit: "Unsplash Horology Reference",
    },
    seo: {
      title: "Automatic vs. Quartz Watches: Comparative Study | Alsevian",
      description:
        "Side-by-side comparative analysis of automatic mechanical watches versus electronic quartz precision.",
    },
    relatedContentIds: ["article-bg-001", "article-edu-001"],
    body: [
      {
        type: "paragraph",
        content:
          "Choosing between an automatic mechanical watch and a quartz timepiece represents two distinct approaches to timekeeping: traditional mechanical artistry versus high-frequency electronic accuracy.",
      },
      {
        type: "heading",
        level: 2,
        content: "Side-by-Side Analytical Comparison",
      },
      {
        type: "table",
        headers: ["Feature Factor", "Automatic Mechanical", "Quartz Electronic"],
        rows: [
          ["Power Source", "Kinetic motion / Wound mainspring", "Battery / Solar cell"],
          ["Timekeeping Accuracy", "-4 to +15 seconds per day", "±15 seconds per month"],
          ["Seconds Hand Motion", "Sweeping motion (6 to 8 ticks/sec)", "Stepping motion (1 tick/sec)"],
          ["Service Interval", "Every 5 to 7 years", "Battery change every 2 to 5 years"],
          ["Heritage & Artistry", "High mechanical craftsmanship", "High precision & durability"],
        ],
      },
      {
        type: "heading",
        level: 2,
        content: "Verdict Summary",
      },
      {
        type: "paragraph",
        content:
          "Quartz timepieces deliver unmatched grab-and-go precision and low maintenance. Automatic watches offer mechanical soul, sweeping second hands, and micro-engineering that can last generations when properly serviced.",
      },
    ],
  },

  // 4. BRAND GUIDE SEED RECORD
  {
    id: "article-brand-001",
    slug: "understanding-seiko-watchmaking",
    title: "Understanding Seiko Watchmaking & History",
    description:
      "An overview of Seiko's horological origins, in-house manufacture capabilities, landmark innovations, and mechanical movement lines.",
    excerpt:
      "From Kintaro Hattori's 1881 Tokyo workshop to modern Spring Drive innovation, Seiko stands as one of the world's few fully integrated watch manufactures.",
    contentType: "BRAND_GUIDE",
    category: SEED_CATEGORIES.brands,
    tags: ["Japanese", "Automatic", "Quartz", "Everyday", "Diver"],
    author: SEED_AUTHORS.editorialBoard,
    publishedAt: "2026-08-08T11:15:00Z",
    status: "published",
    readingTimeMinutes: 6,
    featuredImage: {
      src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
      alt: "Manufacture watch dial details and case finishing",
      credit: "Unsplash Horology Reference",
    },
    seo: {
      title: "Understanding Seiko Watchmaking & History | Alsevian Brand Guide",
      description:
        "Discover Seiko's watchmaking heritage, in-house manufacture calibres, and landmark achievements from 1881 to today.",
    },
    relatedContentIds: ["article-bg-001", "article-comp-001"],
    body: [
      {
        type: "paragraph",
        content:
          "Founded in 1881 by Kintaro Hattori in Tokyo, Seiko occupies a unique position in global horology as a vertically integrated manufacture capable of producing every watch component in-house.",
      },
      {
        type: "heading",
        level: 2,
        content: "Landmark Milestones in Seiko History",
      },
      {
        type: "bulletList",
        items: [
          "1913: Release of the Laurel, Japan's first wrist watch.",
          "1960: Introduction of Grand Seiko, dedicated to extreme accuracy and hand finishing.",
          "1969: Launch of the Astron 35SQ, the world's first commercial quartz wristwatch.",
          "1999: Introduction of Spring Drive, combining mechanical mainspring power with quartz-regulated electromagnetic braking.",
        ],
      },
    ],
  },

  // 5. EDITORIAL STORY SEED RECORD
  {
    id: "article-edit-001",
    slug: "the-mechanics-of-perpetual-calendars",
    title: "The Mechanics of Perpetual Calendars: Architecture & Power Reserve Dynamics",
    description:
      "An analytical examination into how modern manufacture watchmakers solve four-year mechanical leap year calculations within ultra-thin case profiles.",
    excerpt:
      "Solving four-year calendar variations mechanically requires complex mechanical levers, program wheels, and hairspring regulation.",
    contentType: "EDITORIAL_STORY",
    category: SEED_CATEGORIES.editorial,
    tags: ["Swiss", "Mechanical", "Luxury"],
    author: SEED_AUTHORS.julian,
    publishedAt: "2026-08-18T16:00:00Z",
    status: "published",
    readingTimeMinutes: 7,
    featuredImage: {
      src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
      alt: "Detailed view of an intricate perpetual calendar wristwatch dial",
      credit: "Unsplash Horology Reference",
    },
    seo: {
      title: "The Mechanics of Perpetual Calendars | Alsevian Editorial",
      description:
        "An in-depth horological study into perpetual calendar complications, program wheels, and mechanical leap-year calculation.",
    },
    relatedContentIds: ["article-edu-001", "article-comp-001"],
    body: [
      {
        type: "paragraph",
        content:
          "The perpetual calendar stands among the most revered grand complications in haute horlogerie. It mechanically accounts for 30-day and 31-day months, February's 28 days, and leap year cycles without requiring manual correction until the year 2100.",
      },
      {
        type: "heading",
        level: 2,
        content: "The 48-Month Program Wheel",
      },
      {
        type: "paragraph",
        content:
          "At the core of the perpetual calendar mechanism is a program wheel revolving once every four years (48 months). Deep notches on the wheel dictate shorter months, allowing a mechanical jumper feeler to skip 29th, 30th, or 31st days automatically at midnight.",
      },
      {
        type: "quote",
        quote: "A perpetual calendar is a mechanical computer rendered in steel, gold, and sapphire.",
        attribution: "Alsevian Editorial Board",
      },
    ],
  },
];
