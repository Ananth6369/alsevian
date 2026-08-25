import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import { getLuxuryCategoryBySlug, getAllLuxuryCategorySlugs } from "@/lib/categories/repository";
import { getAllPublishedWatches, getAllPublishedBrands, getBrandById } from "@/lib/data/repository";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { LuxuryCategoryHero } from "@/components/luxury/LuxuryCategoryHero";
import { Surface } from "@/components/ui/Surface";
import { DisplayHeading, BodyText, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WatchCard } from "@/components/watch/WatchCard";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { ExploreWatches } from "@/components/home/ExploreWatches";
import { HOMEPAGE_DATA } from "@/lib/content/homepage";
import { SITE_CONFIG } from "@/lib/constants";

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllLuxuryCategorySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getLuxuryCategoryBySlug(slug);

  if (!category) {
    return constructMetadata({
      title: "Category Not Found — Alsevian",
      description: "The requested luxury category could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: category.seo.title,
    description: category.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/luxury/${category.slug}`,
    noIndex: category.status === "coming_soon", // Prevent aggressive indexing of coming soon previews
  });
}

export default async function LuxuryCategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getLuxuryCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Luxury Discovery", item: "/luxury" },
    { name: category.name, item: `/luxury/${category.slug}` },
  ]);

  const isActive = category.status === "active";

  // Data for active vertical (Watches)
  const publishedWatches = isActive ? getAllPublishedWatches() : [];
  const publishedBrands = isActive ? getAllPublishedBrands() : [];
  const guides = isActive ? getPublishedContentByCategory("guides") : [];

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Category Header */}
        <LuxuryCategoryHero category={category} className="mb-12" />

        {isActive ? (
          /* ACTIVE VERTICAL LANDING EXPERIENCE (WATCHES) */
          <div className="space-y-16">
            {/* Core Watch Discovery Paths */}
            <ExploreWatches categories={HOMEPAGE_DATA.categories} />

            {/* Published Watch Reference Profiles */}
            {publishedWatches.length > 0 && (
              <div className="space-y-6">
                <div className="space-y-1">
                  <Label>Reference Specifications</Label>
                  <DisplayHeading size="lg" as="h2">
                    Published Timepiece Profiles
                  </DisplayHeading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {publishedWatches.map((w) => (
                    <WatchCard key={w.id} watch={w} brand={getBrandById(w.brandId)} />
                  ))}
                </div>
              </div>
            )}

            {/* Published Guides */}
            {guides.length > 0 && (
              <div className="space-y-6 pt-12 border-t border-[var(--border-neutral)]">
                <div className="space-y-1">
                  <Label>Editorial Guidance</Label>
                  <DisplayHeading size="lg" as="h2">
                    Horological Buying Guides
                  </DisplayHeading>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {guides.slice(0, 3).map((art) => (
                    <ArticleCard key={art.id} article={art} />
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* COMING SOON EDITORIAL PREVIEW STATE (NO FAKE CONTENT) */
          <div className="space-y-10 max-w-4xl mx-auto my-12">
            <Surface variant="white" className="p-8 md:p-12 space-y-6 border border-[var(--border-neutral)] rounded-xs shadow-xs text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[var(--bg-subtle)] text-[var(--accent-aubergine)] mb-2">
                <svg className="w-6 h-6 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                  />
                </svg>
              </div>

              <div className="space-y-2">
                <Badge variant="aubergine">EDITORIAL PREVIEW</Badge>
                <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
                  {category.name} Vertical Development
                </h2>
              </div>

              <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed max-w-xl mx-auto">
                Alsevian is systematically building research frameworks for {category.shortName.toLowerCase()}. Substantive editorial coverage, artisan brand profiles, and objective comparisons will be launched in an upcoming platform release.
              </BodyText>

              {category.subcategories.length > 0 && (
                <div className="pt-4 border-t border-[var(--border-neutral)]/60">
                  <span className="text-[11px] uppercase tracking-widest text-[var(--accent-aubergine)] font-serif font-semibold block mb-3">
                    Planned Coverage Subcategories:
                  </span>
                  <div className="flex flex-wrap justify-center gap-2 text-xs font-sans text-[var(--fg-charcoal)]">
                    {category.subcategories.map((sub, idx) => (
                      <span key={idx} className="px-3 py-1 bg-[var(--bg-subtle)] border border-[var(--border-neutral)]/60 rounded-xs">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6">
                <Button variant="secondary" size="md" href="/luxury/watches">
                  Explore Active Vertical: Luxury Watches →
                </Button>
              </div>
            </Surface>
          </div>
        )}
      </Container>
    </Section>
  );
}
