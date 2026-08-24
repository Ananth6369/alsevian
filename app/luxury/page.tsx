import React from "react";
import { getAllLuxuryCategories } from "@/lib/categories/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { LuxuryCategoryGrid } from "@/components/luxury/LuxuryCategoryGrid";

export const metadata = constructMetadata({
  title: "The World of Alsevian — Multi-Category Luxury Discovery",
  description:
    "Thoughtful guidance and independent research across luxury horology, tailoring, leather goods, high jewelry, and travel.",
});

export default function LuxuryDiscoveryHubPage() {
  const categories = getAllLuxuryCategories();

  return (
    <Section spacing="lg">
      <Container size="wide">
        {/* Header */}
        <div className="space-y-6 max-w-4xl mb-12">
          <Breadcrumbs items={[{ label: "Luxury Discovery Hub", href: "/luxury" }]} />
          <Badge variant="champagne">PLATFORM DISCOVERY HUB</Badge>
          <DisplayHeading size="xl" as="h1">
            The World of Alsevian
          </DisplayHeading>
          <EditorialSubhead>
            Independent research, technical analysis, and thoughtful guidance across the world's premier luxury disciplines.
          </EditorialSubhead>
        </div>

        {/* 8-Category Discovery Grid */}
        <div className="space-y-4">
          <div className="space-y-1">
            <Label>Luxury Vertical Architecture</Label>
            <DisplayHeading size="lg" as="h2">
              Explore Luxury Discovery Categories
            </DisplayHeading>
          </div>

          <LuxuryCategoryGrid categories={categories} />
        </div>
      </Container>
    </Section>
  );
}
