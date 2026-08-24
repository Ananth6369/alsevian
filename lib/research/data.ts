import { EditorialMethodology, ContentSource, BuyerProfile } from "./types";

export const ALSEVIAN_METHODOLOGY: EditorialMethodology = {
  researchApproach:
    "Every timepiece reference and luxury product evaluated by Alsevian is cross-referenced against primary manufacturer technical documentation, verified archive records, and hands-on physical evaluations.",
  comparisonApproach:
    "Comparisons are evaluated on objective engineering metrics (calibre frequency, power reserve, crystal hardness, water resistance, case finishing) and qualitative ergonomics without artificial 10-point ratings.",
  buyingGuideApproach:
    "Our buying guides serve distinct reader intents (beginners, everyday wear, technical enthusiasts) rather than pushing universal 'Best Overall' rankings.",
  updatePolicy:
    "Evergreen research articles undergo periodic review cycles. Spec modifications or calibre revisions are updated with explicit review timestamps.",
  commercialDisclosure:
    "Alsevian maintains strict separation between editorial content and future commercial discovery layers. Recommendations are derived from research merit.",
  factCheckingApproach:
    "Specifications are verified directly with manufacturer technical archives. Unverified claims or speculative market statistics are excluded.",
};

export const SAMPLE_SOURCES: ContentSource[] = [
  {
    id: "src-seiko-official",
    name: "Seiko Watch Corporation Technical Spec Archives",
    url: "https://www.seikowatches.com",
    publisher: "Seiko Watch Corporation",
    sourceType: "official-brand",
    accessedAt: "2026-08-01",
  },
  {
    id: "src-orient-official",
    name: "Orient Watch Co. Calibre F6922 Technical Manual",
    url: "https://www.orient-watch.com",
    publisher: "Orient Watch Co., Ltd.",
    sourceType: "manufacturer-documentation",
    accessedAt: "2026-08-01",
  },
  {
    id: "src-fhs-swiss",
    name: "Federation of the Swiss Watch Industry (FH) Industry Reports",
    url: "https://www.fhs.swiss",
    publisher: "FHS Swiss Watch Federation",
    sourceType: "industry-publication",
    accessedAt: "2026-08-15",
  },
];

export const SAMPLE_BUYER_PROFILES: Record<string, BuyerProfile> = {
  beginnerAutomatic: {
    targetAudience: "beginner",
    intent: "research",
    description:
      "Best suited for readers seeking their first mechanical timepiece who prioritize reliability, versatile design, easy servicing, and transparent value.",
    keyConsiderations: [
      "In-house vs reliable third-party automatic movement",
      "Scratch-resistant sapphire vs mineral crystal",
      "Everyday wearing comfort & case dimensions",
      "Service intervals and spare parts availability",
    ],
  },
  everydayDiver: {
    targetAudience: "everyday",
    intent: "comparison",
    description:
      "Designed for readers looking for a robust tool watch capable of handling daily wear, swimming, and informal business environments.",
    keyConsiderations: [
      "Minimum 100m–200m water resistance with screw-down crown",
      "Unidirectional rotating bezel with legible 60-minute scale",
      "Luminous hands and hour indices for low-light legibility",
      "Solid end-link bracelet with micro-adjustment clasp",
    ],
  },
};
