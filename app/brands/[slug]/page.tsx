import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import {
  getBrandBySlug,
  getWatchesByBrand,
  getCollectionsByBrand,
  getAllPublishedBrandSlugs,
} from "@/lib/data/repository";
import { getPublishedContentByCategory } from "@/lib/content/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label, Caption } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { Surface } from "@/components/ui/Surface";
import { WatchCard } from "@/components/watch/WatchCard";
import { ArticleCard } from "@/components/editorial/ArticleCard";
import { SITE_CONFIG } from "@/lib/constants";

interface DynamicBrandPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPublishedBrandSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DynamicBrandPageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    return constructMetadata({
      title: "Brand Not Found — Alsevian",
      description: "The requested watch manufacture brand could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: brand.seo.title,
    description: brand.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/brands/${brand.slug}`,
  });
}

export default async function BrandDetailPage({ params }: DynamicBrandPageProps) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);

  if (!brand) {
    notFound();
  }

  const collections = getCollectionsByBrand(brand.id);
  const watches = getWatchesByBrand(brand.id);
  const brandArticles = getPublishedContentByCategory("brands");

  const breadcrumbs = [
    { label: "Watch Brands", href: "/brands" },
    { label: brand.name, href: `/brands/${brand.slug}` },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Watch Brands", item: "/brands" },
    { name: brand.name, item: `/brands/${brand.slug}` },
  ]);

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Brand Header */}
        <header className="space-y-6 max-w-4xl mb-12">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="aubergine">{brand.country}</Badge>
            <Caption className="font-mono text-xs text-[var(--accent-champagne)]">
              Est. {brand.foundedYear}
            </Caption>
            <Caption className="font-mono text-xs text-[var(--fg-muted)]">
              HQ: {brand.headquarters}
            </Caption>
          </div>

          <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
            {brand.name}
          </DisplayHeading>

          <EditorialSubhead>{brand.shortDescription}</EditorialSubhead>
        </header>

        {/* Brand Overview Surface */}
        <Surface variant="white" className="p-8 my-10 space-y-4 border border-[var(--border-neutral)]">
          <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
            Manufacture History & Philosophy
          </h2>
          <BodyText size="base" className="text-[var(--fg-charcoal)] leading-relaxed">
            {brand.longDescription}
          </BodyText>

          <div className="pt-4 border-t border-[var(--border-neutral)]/60 flex flex-wrap gap-4 text-xs font-sans text-[var(--fg-muted)]">
            <div>
              <span className="font-semibold text-[var(--fg-aubergine)] mr-1">Movement Types:</span>
              <span>{brand.movementTypes.join(", ")}</span>
            </div>
            <div>
              <span className="font-semibold text-[var(--fg-aubergine)] mr-1">Categories:</span>
              <span>{brand.categories.join(", ")}</span>
            </div>
          </div>
        </Surface>

        {/* Brand Collections Grid */}
        {collections.length > 0 && (
          <div className="my-14 space-y-6">
            <div className="space-y-1">
              <Label>Manufacture Lines</Label>
              <DisplayHeading size="md" as="h2">
                {brand.name} Watch Collections
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {collections.map((coll) => (
                <Link
                  key={coll.id}
                  href={`/collections/${coll.slug}`}
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
                >
                  <Surface
                    variant="white"
                    className="p-6 space-y-3 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all"
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="font-serif text-xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors">
                        {coll.name}
                      </h3>
                      <Badge variant="champagne">{coll.category}</Badge>
                    </div>
                    <BodyText size="sm" className="text-[var(--fg-muted)]">
                      {coll.description}
                    </BodyText>
                  </Surface>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Brand Watches Reference Grid */}
        {watches.length > 0 && (
          <div className="my-14 space-y-6">
            <div className="space-y-1">
              <Label>Reference Index</Label>
              <DisplayHeading size="md" as="h2">
                Published {brand.name} Watch Profiles
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {watches.map((w) => (
                <WatchCard key={w.id} watch={w} brand={brand} />
              ))}
            </div>
          </div>
        )}

        {/* Related Editorial Brand Guides */}
        {brandArticles.length > 0 && (
          <div className="pt-14 mt-14 border-t border-[var(--border-neutral)] space-y-6">
            <div className="space-y-1">
              <Label>Editorial Coverage</Label>
              <DisplayHeading size="md" as="h2">
                Related Brand Articles & Research
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {brandArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
