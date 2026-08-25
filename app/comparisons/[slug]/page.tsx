import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  getComparisonBySlug,
  getAllPublishedComparisonSlugs,
} from "@/lib/data/comparison-repository";
import {
  getWatchById,
  getBrandById,
  getMovementById,
  getAllPublishedWatches,
} from "@/lib/data/repository";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { ComparisonHero } from "@/components/comparison/ComparisonHero";
import { KeyDifferences } from "@/components/comparison/KeyDifferences";
import { WatchComparisonTable } from "@/components/comparison/WatchComparisonTable";
import { AudienceGuidance } from "@/components/comparison/AudienceGuidance";
import { MethodologyCallout } from "@/components/comparison/MethodologyCallout";
import { WatchComparisonSelector } from "@/components/comparison/WatchComparisonSelector";
import { EditorialContinuationCTA } from "@/components/editorial/EditorialContinuationCTA";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { DisplayHeading, Label } from "@/components/ui/Typography";
import { SITE_CONFIG } from "@/lib/constants";

interface DynamicComparisonPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPublishedComparisonSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DynamicComparisonPageProps): Promise<Metadata> {
  const { slug } = await params;
  const comp = getComparisonBySlug(slug);

  if (!comp) {
    return constructMetadata({
      title: "Comparison Not Found — Alsevian",
      description: "The requested watch comparison could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: comp.seo.title,
    description: comp.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/comparisons/${comp.slug}`,
  });
}

export default async function ComparisonDetailPage({ params }: DynamicComparisonPageProps) {
  const { slug } = await params;
  const comp = getComparisonBySlug(slug);

  if (!comp) {
    notFound();
  }

  const watchA = getWatchById(comp.watchAId);
  const watchB = getWatchById(comp.watchBId);

  if (!watchA || !watchB) {
    notFound();
  }

  const brandA = getBrandById(watchA.brandId);
  const brandB = getBrandById(watchB.brandId);
  const movementA = getMovementById(watchA.movementId);
  const movementB = getMovementById(watchB.movementId);
  const publishedWatches = getAllPublishedWatches();
  const relatedGuides = getPublishedContentByCategory("guides");

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Comparisons", item: "/comparisons" },
    { name: comp.title, item: `/comparisons/${comp.slug}` },
  ]);

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Editorial Comparison Header & Side-by-Side Showcase */}
        <ComparisonHero
          comparison={comp}
          watchA={watchA}
          watchB={watchB}
          brandA={brandA}
          brandB={brandB}
        />

        {/* Factually Derived Key Differences */}
        <KeyDifferences differences={comp.keyDifferences} />

        {/* Specification Comparison Matrix */}
        <WatchComparisonTable
          watchA={watchA}
          watchB={watchB}
          movementA={movementA}
          movementB={movementB}
        />

        {/* Editorial Decision Guidance ("Who Is It For?") */}
        <AudienceGuidance
          watchA={watchA}
          watchB={watchB}
          guidanceA={comp.audienceGuidance.watchASuits}
          guidanceB={comp.audienceGuidance.watchBSuits}
          verdict={comp.editorialVerdict}
        />

        {/* Editorial Methodology Callout */}
        <MethodologyCallout />

        {/* Interactive Watch Selector */}
        <WatchComparisonSelector publishedWatches={publishedWatches} />

        {/* Quiet Reading Continuation CTA */}
        <EditorialContinuationCTA
          categoryName="Buying Guides"
          categorySlug="guides"
        />

        {/* Related Buying Guides */}
        {relatedGuides.length > 0 && (
          <div className="pt-14 mt-14 border-t border-[var(--border-neutral)] space-y-6">
            <div className="space-y-1 max-w-3xl mx-auto">
              <Label>Further Reading</Label>
              <DisplayHeading size="md" as="h2">
                Related Buying Guides & Research
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedGuides.slice(0, 3).map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
