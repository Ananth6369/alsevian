import React from "react";
import { constructMetadata } from "@/lib/seo/metadata";
import { HOMEPAGE_DATA } from "@/lib/content/homepage";
import { HeroSection } from "@/components/home/HeroSection";
import { EditorialIntroduction } from "@/components/home/EditorialIntroduction";
import { LargeFeatureVisual } from "@/components/home/LargeFeatureVisual";
import { ExploreWatches } from "@/components/home/ExploreWatches";
import { FeaturedEditorial } from "@/components/home/FeaturedEditorial";
import { FullBleedVisualMoment } from "@/components/home/FullBleedVisualMoment";
import { BuyingGuides } from "@/components/home/BuyingGuides";
import { BrandDiscovery } from "@/components/home/BrandDiscovery";
import { EditorialCTA } from "@/components/home/EditorialCTA";

export const metadata = constructMetadata({
  title: "Alsevian — Discover, Compare & Understand Fine Timepieces",
  description:
    "Alsevian is an independent horological publication helping readers discover, research, and compare luxury timepieces through thoughtful buying guides, mechanical analysis, and editorial stories.",
});

export default function AlsevianHomepage() {
  return (
    <article className="w-full flex flex-col">
      {/* 1. Hero Section */}
      <HeroSection data={HOMEPAGE_DATA.hero} />

      {/* 2. Editorial Introduction & Publication Pillars */}
      <EditorialIntroduction data={HOMEPAGE_DATA.introduction} />

      {/* 3. Asymmetric Large Feature Visual Moment */}
      <LargeFeatureVisual />

      {/* 4. Watch Discovery Categories */}
      <ExploreWatches categories={HOMEPAGE_DATA.categories} />

      {/* 5. Featured Editorial Spotlight */}
      <FeaturedEditorial data={HOMEPAGE_DATA.featuredStory} />

      {/* 6. Restrained Full-Bleed Visual Moment */}
      <FullBleedVisualMoment />

      {/* 7. Essential Buying Guides */}
      <BuyingGuides guides={HOMEPAGE_DATA.buyingGuides} />

      {/* 8. Brand Discovery */}
      <BrandDiscovery brands={HOMEPAGE_DATA.brands} />

      {/* 9. Pre-Footer Editorial CTA */}
      <EditorialCTA data={HOMEPAGE_DATA.cta} />
    </article>
  );
}
