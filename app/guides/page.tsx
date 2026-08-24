import React from "react";
import Link from "next/link";
import { getAllIntentGuides } from "@/lib/content/intent-repository";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { Surface } from "@/components/ui/Surface";
import { ArticleCard } from "@/components/editorial/ArticleCard";

export const metadata = constructMetadata({
  title: "Watch Buying Guides & Buyer Intelligence — Alsevian",
  description:
    "Objective research and structured buying guides for fine mechanical timepieces, movements, and case ergonomics.",
});

export default function GuidesListingPage() {
  const intentGuides = getAllIntentGuides();
  const legacyArticles = getPublishedContentByCategory("guides");

  return (
    <Section spacing="lg">
      <Container size="wide">
        {/* Page Header */}
        <div className="space-y-6 mb-12 max-w-4xl">
          <Breadcrumbs items={[{ label: "Buying Guides", href: "/guides" }]} />
          <Badge variant="champagne">BUYER INTELLIGENCE</Badge>
          <DisplayHeading size="xl" as="h1">
            Watch Buying Guides & Research Hub
          </DisplayHeading>
          <EditorialSubhead>
            Independent research, technical considerations, and structured purchasing advice organized by buyer profile, budget, and movement architecture.
          </EditorialSubhead>
        </div>

        {/* Intent-Driven Buyer Guides Grid */}
        {intentGuides.length > 0 && (
          <div className="space-y-6 mb-16">
            <div className="space-y-1 border-b border-[var(--border-neutral)] pb-3">
              <Label>Featured Decision Frameworks</Label>
              <DisplayHeading size="lg" as="h2">
                Curated Buying Guidance & Analysis
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {intentGuides.map((guide) => (
                <Link
                  key={guide.id}
                  href={`/guides/${guide.slug}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
                >
                  <Surface
                    variant="white"
                    className="p-8 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md h-full flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Badge variant="aubergine" className="capitalize">
                          {guide.audience} Profile
                        </Badge>
                        {guide.priceContext && (
                          <span className="font-mono text-xs text-[var(--accent-aubergine)] font-medium">
                            {guide.priceContext}
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-tight">
                        {guide.title}
                      </h3>

                      <BodyText size="sm" className="text-[var(--fg-muted)] leading-relaxed line-clamp-3">
                        {guide.description}
                      </BodyText>
                    </div>

                    <div className="pt-4 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-xs font-sans text-[var(--fg-muted)]">
                      <span>Verified Technical Guidance</span>
                      <span className="text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform font-semibold">
                        Explore Guide →
                      </span>
                    </div>
                  </Surface>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Legacy Published Guides Index */}
        {legacyArticles.length > 0 && (
          <div className="space-y-6 pt-8 border-t border-[var(--border-neutral)]">
            <div className="space-y-1">
              <Label>Editorial Archives</Label>
              <DisplayHeading size="lg" as="h2">
                Additional Buying Research & Articles
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {legacyArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
