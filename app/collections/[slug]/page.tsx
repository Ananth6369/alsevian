import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import Link from "next/link";
import {
  getCollectionBySlug,
  getBrandById,
  getWatchesByCollection,
  getAllPublishedCollectionSlugs,
} from "@/lib/data/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { WatchCard } from "@/components/watch/WatchCard";
import { SITE_CONFIG } from "@/lib/constants";

interface DynamicCollectionPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPublishedCollectionSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DynamicCollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    return constructMetadata({
      title: "Collection Not Found — Alsevian",
      description: "The requested watch collection could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: collection.seo.title,
    description: collection.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/collections/${collection.slug}`,
  });
}

export default async function CollectionDetailPage({ params }: DynamicCollectionPageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) {
    notFound();
  }

  const brand = getBrandById(collection.brandId);
  const watches = getWatchesByCollection(collection.id);

  const breadcrumbs = [
    { label: "Luxury Watches", href: "/watches" },
    ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
    { label: collection.name, href: `/collections/${collection.slug}` },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Luxury Watches", item: "/watches" },
    ...(brand ? [{ name: brand.name, item: `/brands/${brand.slug}` }] : []),
    { name: collection.name, item: `/collections/${collection.slug}` },
  ]);

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Header */}
        <header className="space-y-6 max-w-3xl mb-12">
          <Breadcrumbs items={breadcrumbs} />

          <div className="flex items-center space-x-3">
            {brand && (
              <Link href={`/brands/${brand.slug}`}>
                <Badge variant="aubergine">{brand.name}</Badge>
              </Link>
            )}
            <Badge variant="champagne">{collection.category}</Badge>
          </div>

          <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
            {collection.name} Collection
          </DisplayHeading>

          <EditorialSubhead>{collection.description}</EditorialSubhead>
        </header>

        {/* Collection Watches Grid */}
        <div className="space-y-6">
          <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
            Published Collection References
          </h2>

          {watches.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {watches.map((w) => (
                <WatchCard key={w.id} watch={w} brand={brand} />
              ))}
            </div>
          ) : (
            <p className="text-xs text-[var(--fg-muted)] font-sans italic">
              Watch reference profiles for this collection are currently being prepared.
            </p>
          )}
        </div>
      </Container>
    </Section>
  );
}
