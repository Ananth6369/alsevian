import React from "react";
import Link from "next/link";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { getAllPublishedComparisons } from "@/lib/data/comparison-repository";
import { getAllPublishedWatches, getWatchById, getBrandById } from "@/lib/data/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { Surface } from "@/components/ui/Surface";
import { FeaturedArticleCard } from "@/components/editorial/FeaturedArticleCard";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { WatchComparisonSelector } from "@/components/comparison/WatchComparisonSelector";
import { MethodologyCallout } from "@/components/comparison/MethodologyCallout";

export const metadata = constructMetadata({
  title: "Horological Comparisons & Reference Analysis — Alsevian",
  description:
    "Side-by-side analytical comparisons evaluating movement specs, case finishing, and wearing ergonomics.",
});

export default function ComparisonsListingPage() {
  const articles = getPublishedContentByCategory("comparisons");
  const comparisons = getAllPublishedComparisons();
  const publishedWatches = getAllPublishedWatches();

  const featuredArticle = articles.length > 0 ? articles[0] : null;
  const remainingArticles = articles.length > 1 ? articles.slice(1) : [];

  return (
    <>
      <Section spacing="lg">
        <Container size="wide">
          {/* Page Header */}
          <div className="space-y-6 mb-12 max-w-3xl">
            <Breadcrumbs items={[{ label: "Comparisons", href: "/comparisons" }]} />
            <Badge variant="champagne">COMPARATIVE RESEARCH</Badge>
            <DisplayHeading size="xl" as="h1">
              Objective Horological Comparisons
            </DisplayHeading>
            <EditorialSubhead>
              Side-by-side analytical evaluations comparing competing timepieces, calibres, and watchmaking technologies.
            </EditorialSubhead>
          </div>

          {/* Published Reference Comparisons Grid */}
          {comparisons.length > 0 && (
            <div className="space-y-6 mb-16">
              <div className="space-y-1">
                <Label>Side-by-Side Reference Analyses</Label>
                <DisplayHeading size="lg" as="h2">
                  Featured Timepiece Comparisons
                </DisplayHeading>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {comparisons.map((comp) => {
                  const wA = getWatchById(comp.watchAId);
                  const wB = getWatchById(comp.watchBId);
                  const bA = wA ? getBrandById(wA.brandId) : null;
                  const bB = wB ? getBrandById(wB.brandId) : null;

                  return (
                    <Link
                      key={comp.id}
                      href={`/comparisons/${comp.slug}`}
                      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
                    >
                      <Surface
                        variant="white"
                        className="p-8 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
                      >
                        <div className="flex items-center justify-between">
                          <Badge variant="aubergine">{comp.category}</Badge>
                          <span className="font-mono text-xs text-[var(--accent-aubergine)]">
                            {wA?.reference} vs {wB?.reference}
                          </span>
                        </div>

                        <h3 className="font-serif text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-tight">
                          {comp.title}
                        </h3>

                        <BodyText size="sm" className="text-[var(--fg-muted)] line-clamp-2">
                          {comp.description}
                        </BodyText>

                        <div className="pt-4 border-t border-[var(--border-neutral)]/60 flex justify-between items-center text-xs font-sans text-[var(--fg-muted)]">
                          <span>
                            {bA?.name || wA?.name} vs {bB?.name || wB?.name}
                          </span>
                          <span className="text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform">
                            Read Comparison →
                          </span>
                        </div>
                      </Surface>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Interactive Custom Selector */}
          <WatchComparisonSelector publishedWatches={publishedWatches} />

          {/* Methodology Callout */}
          <MethodologyCallout />

          {/* Featured Editorial Article Spotlight */}
          {featuredArticle && (
            <div className="pt-12 border-t border-[var(--border-neutral)] space-y-6">
              <div className="space-y-1">
                <Label>Editorial Research</Label>
                <DisplayHeading size="lg" as="h2">
                  Comparative Articles & Essays
                </DisplayHeading>
              </div>

              <FeaturedArticleCard article={featuredArticle} />

              {remainingArticles.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6">
                  {remainingArticles.map((art) => (
                    <ArticleCard key={art.id} article={art} />
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
