import React from "react";
import { getAllPublishedArticles } from "@/lib/content/repository";
import { getAllPublishedWatches, getBrandById } from "@/lib/data/repository";
import { getAllCommercialProducts } from "@/lib/commerce/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { WatchCard } from "@/components/watch/WatchCard";
import { ExploreWatches } from "@/components/home/ExploreWatches";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { HOMEPAGE_DATA } from "@/lib/content/homepage";

export const metadata = constructMetadata({
  title: "Luxury Watch Index & Editorial Reference — Alsevian",
  description:
    "Explore luxury horological timepieces, movement specifications, reference profiles, and comparative research.",
});

export default function WatchesDiscoveryPage() {
  const publishedArticles = getAllPublishedArticles();
  const publishedWatches = getAllPublishedWatches();
  const commercialProducts = getAllCommercialProducts();

  return (
    <>
      <Section spacing="lg" className="border-b border-[var(--border-neutral)]/70">
        <Container size="wide">
          {/* Header */}
          <div className="space-y-6 max-w-3xl mb-10">
            <Breadcrumbs items={[{ label: "Luxury Watches", href: "/watches" }]} />
            <Badge variant="champagne">HOROLOGICAL REFERENCE INDEX</Badge>
            <DisplayHeading size="xl" as="h1">
              Watch Discovery & Reference Index
            </DisplayHeading>
            <EditorialSubhead>
              An editorial discovery portal organizing luxury timepieces by mechanical movements, case proportions, design heritage, and reference specifications.
            </EditorialSubhead>
          </div>
        </Container>
      </Section>

      {/* 6 Core Watch Discovery Paths */}
      <ExploreWatches categories={HOMEPAGE_DATA.categories} />

      {/* Verified Product Discovery Grid */}
      {commercialProducts.length > 0 && (
        <Section spacing="lg">
          <Container size="wide">
            <div className="space-y-2 mb-8">
              <Label>Verified Product Research</Label>
              <DisplayHeading size="lg" as="h2">
                Horological Product Discovery
              </DisplayHeading>
            </div>

            <ProductGrid products={commercialProducts} />
          </Container>
        </Section>
      )}

      {/* Reference Profiles Grid */}
      {publishedWatches.length > 0 && (
        <Section spacing="lg" className="bg-[var(--bg-subtle)]/40 border-y border-[var(--border-neutral)]">
          <Container size="wide">
            <div className="space-y-2 mb-10">
              <Label>Reference Specifications</Label>
              <DisplayHeading size="lg" as="h2">
                Published Timepiece Profiles
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {publishedWatches.map((w) => (
                <WatchCard key={w.id} watch={w} brand={getBrandById(w.brandId)} />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* Published Editorial Articles Index */}
      <Section spacing="lg">
        <Container size="wide">
          <div className="space-y-3 mb-10">
            <Badge variant="aubergine">PUBLISHED RESEARCH</Badge>
            <DisplayHeading size="lg" as="h2">
              Recent Horological Research Articles
            </DisplayHeading>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {publishedArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
