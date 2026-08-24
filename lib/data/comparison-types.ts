import { ContentStatus, SEOModel } from "@/lib/content/types";
import { WatchCategory } from "./types";

export interface WatchComparison {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  watchAId: string;
  watchBId: string;
  category: WatchCategory;
  keyDifferences: string[];
  editorialAnalysis: {
    designComparison: string;
    movementComparison: string;
    wearingExperience: string;
  };
  audienceGuidance: {
    watchASuits: string[];
    watchBSuits: string[];
  };
  editorialVerdict: string;
  status: ContentStatus;
  seo: SEOModel;
}
