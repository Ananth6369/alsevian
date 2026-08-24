export type BuyerIntent =
  | "informational"
  | "commercial-research"
  | "commercial-investigation"
  | "transactional";

export type BuyerProfileTarget =
  | "beginner"
  | "enthusiast"
  | "collector"
  | "giftBuyer"
  | "everydayWearer"
  | "officeWearer"
  | "formalWearer"
  | "travelWearer"
  | "budgetConscious"
  | "luxuryBuyer";

export interface ContentIntent {
  id: string;
  slug: string;
  title: string;
  description: string;
  intent: BuyerIntent;
  category: string;
  audience: BuyerProfileTarget;
  priceContext?: string;
  productIds: string[];
  relatedGuides?: string[];
  relatedComparisons?: string[];
  priority: number;
  status: string;
  quickAnswer?: string;
  buyingConsiderations?: string[];
  faq?: Array<{ question: string; answer: string }>;
  updatedAt?: string;
}
