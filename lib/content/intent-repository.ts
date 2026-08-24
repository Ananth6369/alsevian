import { ContentIntent, BuyerIntent, BuyerProfileTarget } from "./intent-types";
import { SAMPLE_INTENT_GUIDES } from "./intent-data";

export function getAllIntentGuides(): ContentIntent[] {
  return SAMPLE_INTENT_GUIDES.filter((g) => g.status === "published").sort((a, b) => a.priority - b.priority);
}

export function getIntentGuideBySlug(slug: string): ContentIntent | undefined {
  return SAMPLE_INTENT_GUIDES.find((g) => g.slug === slug && g.status === "published");
}

export function getGuidesByIntent(intent: BuyerIntent): ContentIntent[] {
  return getAllIntentGuides().filter((g) => g.intent === intent);
}

export function getGuidesByAudience(audience: BuyerProfileTarget): ContentIntent[] {
  return getAllIntentGuides().filter((g) => g.audience === audience);
}

export function getAllIntentGuideSlugs(): string[] {
  return getAllIntentGuides().map((g) => g.slug);
}
