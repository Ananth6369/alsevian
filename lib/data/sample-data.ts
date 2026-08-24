import { Brand, Collection, Movement, Watch } from "./types";

export const SAMPLE_BRANDS: Brand[] = [
  {
    id: "brand-seiko",
    slug: "seiko",
    name: "Seiko",
    shortDescription: "Japanese manufacture renowned for mechanical innovation, Spring Drive, and high-value horology.",
    longDescription:
      "Founded in 1881 by Kintaro Hattori in Tokyo, Seiko is one of the world's few fully integrated watch manufactures. From pioneering the world's first commercial quartz watch in 1969 to developing electromagnetic Spring Drive regulation, Seiko remains an enduring force in watchmaking.",
    country: "Japan",
    foundedYear: 1881,
    headquarters: "Tokyo, Japan",
    website: "https://www.seikowatches.com",
    categories: ["Everyday", "Dive", "Dress", "Vintage"],
    movementTypes: ["Automatic", "Mechanical", "Spring Drive", "Solar Quartz"],
    featured: true,
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Seiko Watch History, Collections & Specifications | Alsevian",
      description: "Explore Seiko watch collections, manufacture calibres, and technical specifications.",
    },
  },
  {
    id: "brand-orient",
    slug: "orient",
    name: "Orient",
    shortDescription: "Historic Japanese watch manufacture established in 1950, celebrated for mechanical divers and in-house calibres.",
    longDescription:
      "Founded in Tokyo in 1950 by Shogoro Yoshida, Orient Watch Co. has consistently specialized in manufacturing in-house mechanical watch movements offering exceptional value, craftsmanship, and robust tool-watch engineering.",
    country: "Japan",
    foundedYear: 1950,
    headquarters: "Tokyo, Japan",
    website: "https://orient-watch.com",
    categories: ["Everyday", "Dive", "Dress", "Sports"],
    movementTypes: ["Automatic", "Mechanical"],
    featured: true,
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Orient Watch History & Specifications | Alsevian Brand Index",
      description: "Discover Orient Japanese mechanical timepieces, in-house calibres, and dive watch reference specifications.",
    },
  },
  {
    id: "brand-tissot",
    slug: "tissot",
    name: "Tissot",
    shortDescription: "Swiss watchmaker established in 1853, celebrated for Powermatic 80 movements and heritage designs.",
    longDescription:
      "Established in Le Locle, Switzerland in 1853 by Charles-Félicien Tissot and his son Charles-Émile, Tissot combines classic Swiss watchmaking heritage with contemporary movement innovation such as the 80-hour Powermatic movement.",
    country: "Switzerland",
    foundedYear: 1853,
    headquarters: "Le Locle, Switzerland",
    website: "https://www.tissotwatches.com",
    categories: ["Everyday", "Sports", "Dress", "Integrated Bracelet"],
    movementTypes: ["Automatic", "Quartz"],
    featured: true,
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Tissot Swiss Watches & Specifications | Alsevian Brand Index",
      description: "Discover Tissot Swiss timepieces, Powermatic 80 calibres, and collection specs.",
    },
  },
  {
    id: "brand-omega",
    slug: "omega",
    name: "Omega",
    shortDescription: "Swiss luxury manufacture famous for Co-Axial escapements, Speedmaster Moonwatch, and Seamaster divers.",
    longDescription:
      "Founded in La Chaux-de-Fonds in 1848 by Louis Brandt, Omega stands among the premier Swiss luxury watchmakers. Renowned for Master Chronometer anti-magnetic standards, space exploration heritage, and Co-Axial escapement technology.",
    country: "Switzerland",
    foundedYear: 1848,
    headquarters: "Biel/Bienne, Switzerland",
    website: "https://www.omegawatches.com",
    categories: ["Luxury", "Chronograph", "Dive", "Everyday"],
    movementTypes: ["Automatic", "Manual Wind"],
    featured: true,
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Omega Luxury Watches & Specifications | Alsevian Brand Index",
      description: "Technical specifications and editorial research for Omega Co-Axial timepieces.",
    },
  },
];

export const SAMPLE_COLLECTIONS: Collection[] = [
  {
    id: "coll-seiko-5",
    slug: "seiko-5-sports",
    name: "Seiko 5 Sports",
    brandId: "brand-seiko",
    description: "Versatile automatic sports watches built around 5 core parameters: automatic movement, day-date display, water resistance, recessed crown, and durable case construction.",
    category: "Everyday",
    featured: true,
    status: "published",
    seo: {
      title: "Seiko 5 Sports Collection & Reference Specs | Alsevian",
      description: "Explore the Seiko 5 Sports automatic collection specifications and reference guides.",
    },
  },
  {
    id: "coll-orient-kamasu",
    slug: "orient-kamasu",
    name: "Orient Kamasu Diver",
    brandId: "brand-orient",
    description: "Popular ISO-style mechanical dive watch series featuring sapphire crystal, 200m water resistance, and in-house F6922 automatic calibre.",
    category: "Dive",
    featured: true,
    status: "published",
    seo: {
      title: "Orient Kamasu Diver Collection & Reference Specs | Alsevian",
      description: "Technical reference data for the Orient Kamasu automatic dive watch series.",
    },
  },
  {
    id: "coll-omega-speedmaster",
    slug: "omega-speedmaster",
    name: "Speedmaster Professional",
    brandId: "brand-omega",
    description: "Iconic manual-wind chronograph engineered for aerospace testing, spaceflight, and precision timing.",
    category: "Chronograph",
    featured: true,
    status: "published",
    seo: {
      title: "Omega Speedmaster Professional Collection | Alsevian",
      description: "Technical reference data for the Omega Speedmaster Professional Moonwatch.",
    },
  },
];

export const SAMPLE_MOVEMENTS: Movement[] = [
  {
    id: "mov-seiko-4r36",
    name: "Seiko Calibre 4R36",
    manufacturer: "Seiko Instruments Inc.",
    type: "Automatic",
    calibre: "4R36",
    frequencyVph: 21600,
    powerReserveHours: 41,
    jewels: 24,
    complications: ["Day-Date Display", "Hacking Seconds", "Manual Winding"],
    description: "Workhorse self-winding mechanical movement operating at 3 Hz with bi-directional Magic Lever rotor winding.",
  },
  {
    id: "mov-orient-f6922",
    name: "Orient In-House Calibre F6922",
    manufacturer: "Orient Watch Co. / Epson",
    type: "Automatic",
    calibre: "F6922",
    frequencyVph: 21600,
    powerReserveHours: 40,
    jewels: 22,
    complications: ["Day-Date Display", "Hacking Seconds", "Hand Winding"],
    description: "In-house self-winding mechanical calibre operating at 21,600 vph with hand-winding and second-hand hacking.",
  },
  {
    id: "mov-omega-3861",
    name: "Omega Co-Axial Master Chronometer Calibre 3861",
    manufacturer: "Omega SA",
    type: "Manual Wind",
    calibre: "3861",
    frequencyVph: 21600,
    powerReserveHours: 50,
    jewels: 26,
    complications: ["Chronograph", "Co-Axial Escapement", "15,000 Gauss Anti-Magnetic"],
    description: "Manual-wind chronograph calibre featuring George Daniels' Co-Axial escapement and silicon balance spring.",
  },
];

export const SAMPLE_WATCHES: Watch[] = [
  {
    id: "watch-seiko-srpd55",
    slug: "seiko-5-sports-srpd55",
    reference: "SRPD55",
    name: "Seiko 5 Sports Automatic SRPD55",
    brandId: "brand-seiko",
    collectionId: "coll-seiko-5",
    modelYear: 2019,
    category: "Everyday",
    subcategory: "Sports Diver Style",
    movementId: "mov-seiko-4r36",
    case: {
      diameterMm: 42.5,
      thicknessMm: 13.4,
      lugToLugMm: 46.0,
      lugWidthMm: 22.0,
      material: "316L Stainless Steel",
      shape: "Round",
      waterResistanceMeters: 100,
      crystal: "Hardlex Mineral Crystal",
      caseback: "Exhibition Screw-down Caseback",
    },
    dial: {
      color: "Black Matte",
      indices: "LumiBrite Applied Round Markers",
      hands: "LumiBrite Broad Sword Hands",
    },
    bracelet: {
      material: "Stainless Steel Three-link Bracelet",
      clasp: "Three-fold Clasp with Push Button Release",
      color: "Silver Brushed",
    },
    functions: ["Hours", "Minutes", "Center Seconds", "Day-Date Window"],
    editorial: {
      introduction:
        "The Seiko 5 Sports SRPD55 represents a highly accessible entry point into self-winding mechanical horology, pairing robust case architecture with an established in-house automatic calibre.",
      designNotes:
        "Featuring a classic black dial with bold LumiBrite indices, a unidirectional 120-click timing bezel, and a 4 o'clock recessed crown guard.",
      movementNotes:
        "Powered by the 4R36 automatic calibre, offering hand-winding capability and hacking seconds for precise time setting.",
      wearingExperience:
        "Despite its 42.5mm case diameter, the compact 46mm lug-to-lug proportion allows the SRPD55 to sit comfortably on wrists down to 6.5 inches.",
      strengths: [
        "Reliable in-house 4R36 automatic movement",
        "Short lug-to-lug ergonomics for wrist comfort",
        "Exceptional LumiBrite low-light legibility",
      ],
      considerations: [
        "Push-pull crown limits extreme deep diving use",
        "Hardlex crystal is less scratch-resistant than synthetic sapphire",
      ],
      verdict:
        "An enduring recommendation for readers seeking a versatile daily automatic watch built on authentic Japanese manufacture heritage.",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?q=80&w=1200&auto=format&fit=crop",
        alt: "Seiko 5 Sports Automatic SRPD55 dial and stainless steel case",
        caption: "Seiko 5 Sports SRPD55 Reference Detail",
      },
    ],
    priceReference: {
      amount: 295,
      currency: "USD",
      type: "MSRP",
      asOf: "2026",
    },
    comparisonReference: {
      watchId: "watch-seiko-srpd55",
      comparisonGroup: "entry-automatic-sports",
      comparableFields: ["movement", "caseDiameter", "thickness", "waterResistance", "powerReserve", "crystal"],
    },
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Seiko 5 Sports SRPD55 Reference Specs & Editorial Profile | Alsevian",
      description: "Detailed specifications, movement notes, and editorial profile for the Seiko 5 Sports SRPD55 automatic watch.",
    },
  },

  {
    id: "watch-orient-kamasu-ra-aa0001b",
    slug: "orient-kamasu-automatic-diver-ra-aa0001b",
    reference: "RA-AA0001B",
    name: "Orient Kamasu Automatic Diver RA-AA0001B",
    brandId: "brand-orient",
    collectionId: "coll-orient-kamasu",
    modelYear: 2019,
    category: "Dive",
    subcategory: "Mechanical Diver",
    movementId: "mov-orient-f6922",
    case: {
      diameterMm: 41.8,
      thicknessMm: 12.8,
      lugToLugMm: 46.8,
      lugWidthMm: 22.0,
      material: "316L Stainless Steel",
      shape: "Round",
      waterResistanceMeters: 200,
      crystal: "Scratch-Resistant Synthetic Sapphire Crystal",
      caseback: "Solid Screw-down Caseback with Dolphin Emblem",
    },
    dial: {
      color: "Black Sunburst",
      indices: "Luminous Tooth-shaped Applied Indices",
      hands: "Luminous Arrow Hour & Sword Minute Hands",
    },
    bracelet: {
      material: "Stainless Steel Oyster-style Bracelet",
      clasp: "Fold-over Double Push Button Safety Clasp",
      color: "Silver Brushed",
    },
    functions: ["Hours", "Minutes", "Center Seconds", "Day-Date Window", "Screw-down Crown"],
    editorial: {
      introduction:
        "The Orient Kamasu RA-AA0001B stands as a hallmark of value in mechanical dive watchmaking, pairing 200m water resistance with a factory scratch-resistant sapphire crystal.",
      designNotes:
        "Distinctive tooth-shaped indices reminiscent of a barracuda ('Kamasu' in Japanese), paired with a 120-click unidirectional dive bezel.",
      movementNotes:
        "Powered by Orient's in-house Calibre F6922 automatic movement featuring bi-directional rotor winding, hand-winding, and hacking seconds.",
      wearingExperience:
        "The 41.8mm diameter and 12.8mm thickness afford slender ergonomics that fit smoothly under long sleeves.",
      strengths: [
        "Flat sapphire crystal included at an entry price point",
        "True 200m water resistance with screw-down crown",
        "In-house Orient F6922 automatic calibre",
      ],
      considerations: [
        "Stamped metal fold-over clasp links",
        "Narrow bezel knurling requires firm grip",
      ],
      verdict:
        "One of the strongest value propositions in automatic dive watchmaking for readers prioritizing sapphire durability and 200m water resistance.",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
        alt: "Orient Kamasu Automatic Diver RA-AA0001B black dial and stainless steel case",
        caption: "Orient Kamasu RA-AA0001B Reference Detail",
      },
    ],
    priceReference: {
      amount: 300,
      currency: "USD",
      type: "MSRP",
      asOf: "2026",
    },
    comparisonReference: {
      watchId: "watch-orient-kamasu-ra-aa0001b",
      comparisonGroup: "entry-automatic-sports",
      comparableFields: ["movement", "caseDiameter", "thickness", "waterResistance", "powerReserve", "crystal"],
    },
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Orient Kamasu RA-AA0001B Specs & Editorial Profile | Alsevian",
      description: "Detailed specifications, Calibre F6922 analysis, and editorial profile for the Orient Kamasu automatic diver.",
    },
  },

  {
    id: "watch-omega-speedmaster-31030425001001",
    slug: "omega-speedmaster-professional-moonwatch-31030425001001",
    reference: "310.30.42.50.01.001",
    name: "Omega Speedmaster Professional Moonwatch Hesalite",
    brandId: "brand-omega",
    collectionId: "coll-omega-speedmaster",
    modelYear: 2021,
    category: "Chronograph",
    subcategory: "Aerospace Chronograph",
    movementId: "mov-omega-3861",
    case: {
      diameterMm: 42.0,
      thicknessMm: 13.2,
      lugToLugMm: 47.5,
      lugWidthMm: 20.0,
      material: "Stainless Steel",
      shape: "Asymmetric Round",
      waterResistanceMeters: 50,
      crystal: "Hesalite Crystal with Logo Embossing",
      caseback: "Solid Stamped Seahorse Medallion Caseback",
    },
    dial: {
      color: "Step Black Dial",
      indices: "Painted Luminous Baton Markers",
      hands: "White Moonwatch Baton Hands",
    },
    bracelet: {
      material: "Stainless Steel Five-arched-links Bracelet",
      clasp: "Comfort Setting Clasp",
      color: "Silver",
    },
    functions: ["Hours", "Minutes", "Small Seconds", "Chronograph 12-Hour Subdials", "Tachymeter Scale"],
    editorial: {
      introduction:
        "The Speedmaster Professional Moonwatch reference 310.30.42.50.01.001 represents the modern evolution of NASA's flight-qualified space chronograph, updated with the Master Chronometer Calibre 3861.",
      designNotes:
        "Retains the vintage step dial architecture, dot-over-ninety (DON) anodized aluminum bezel ring, and classic hesalite crystal profile.",
      movementNotes:
        "Equipped with the manual-wind Calibre 3861 featuring Co-Axial escapement, METAS certification, and 15,000 Gauss anti-magnetic immunity.",
      wearingExperience:
        "The updated tapered bracelet (20mm down to 15mm at the clasp) significantly enhances wearing ergonomics compared to legacy references.",
      strengths: [
        "Co-Axial Master Chronometer Calibre 3861 precision",
        "Historic spaceflight heritage and step dial design",
        "Exceptional bracelet taper and clasp ergonomics",
      ],
      considerations: [
        "Manual winding required every 50 hours",
        "Hesalite crystal requires acrylic polish care for surface scuffs",
      ],
      verdict:
        "An essential reference in luxury horology that seamlessly bridges 20th-century space exploration history with modern METAS precision.",
    },
    images: [
      {
        src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
        alt: "Omega Speedmaster Professional Moonwatch chronograph dial and tachymeter bezel",
        caption: "Omega Speedmaster Professional Moonwatch Reference Detail",
      },
    ],
    priceReference: {
      amount: 7000,
      currency: "USD",
      type: "MSRP",
      asOf: "2026",
    },
    comparisonReference: {
      watchId: "watch-omega-speedmaster-31030425001001",
      comparisonGroup: "luxury-chronographs",
      comparableFields: ["movement", "caseDiameter", "thickness", "waterResistance", "powerReserve", "crystal"],
    },
    status: "published",
    dataConfidence: "verified",
    seo: {
      title: "Omega Speedmaster Professional Moonwatch Reference Specs | Alsevian",
      description: "Detailed specifications, Calibre 3861 analysis, and editorial profile for the Omega Speedmaster Moonwatch.",
    },
  },
];
