export type SourceType =
  | "official-brand"
  | "official-retailer"
  | "manufacturer-documentation"
  | "government"
  | "industry-publication"
  | "editorial";

export interface ContentSource {
  id: string;
  name: string;
  url?: string;
  publisher: string;
  sourceType: SourceType;
  accessedAt?: string;
}

export interface Fact {
  id: string;
  statement: string;
  source: ContentSource;
  verifiedAt: string;
  notes?: string;
}

export type BuyerTargetAudience =
  | "beginner"
  | "enthusiast"
  | "collector"
  | "gift-buyer"
  | "traveler"
  | "everyday"
  | "budget-conscious"
  | "luxury";

export type BuyerIntent =
  | "informational"
  | "research"
  | "comparison"
  | "commercial-investigation"
  | "purchase-ready";

export interface BuyerProfile {
  targetAudience: BuyerTargetAudience;
  intent: BuyerIntent;
  description: string;
  keyConsiderations: string[];
}

export interface EditorialMethodology {
  researchApproach: string;
  comparisonApproach: string;
  buyingGuideApproach: string;
  updatePolicy: string;
  commercialDisclosure: string;
  factCheckingApproach: string;
}
