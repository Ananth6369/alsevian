import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  getWatchBySlug,
  getBrandById,
  getCollectionBySlug,
  getMovementById,
  getRelatedWatches,
  getAllPublishedWatchSlugs,
} from "@/lib/data/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema, buildProductWatchSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { WatchHero } from "@/components/watch/WatchHero";
import { WatchSpecifications } from "@/components/watch/WatchSpecifications";
import { WatchEditorialSection } from "@/components/watch/WatchEditorialSection";
import { WatchCard } from "@/components/watch/WatchCard";
import { DisplayHeading, Label } from "@/components/ui/Typography";

interface DynamicWatchPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPublishedWatchSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: DynamicWatchPageProps): Promise<Metadata> {
  const { slug } = await params;
  const watch = getWatchBySlug(slug);

  if (!watch) {
    return constructMetadata({
      title: "Watch Profile Not Found — Alsevian",
      description: "The requested watch reference profile could not be found.",
      noIndex: true,
    });
  }

  const brand = getBrandById(watch.brandId);

  return constructMetadata({
    title: watch.seo.title,
    description: watch.seo.description,
    canonicalUrl: `https://alsevian.com/watches/${watch.slug}`,
    ogImage: watch.images[0]?.src,
    ogType: "product",
  });
}

export default async function WatchProfilePage({ params }: DynamicWatchPageProps) {
  const { slug } = await params;
  const watch = getWatchBySlug(slug);

  if (!watch) {
    notFound();
  }

  const brand = getBrandById(watch.brandId);
  const collection = watch.collectionId
    ? getCollectionBySlug(watch.collectionId.replace("coll-", ""))
    : undefined;
  const movement = getMovementById(watch.movementId);
  const relatedWatches = getRelatedWatches(watch, 3);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Luxury Watches", item: "/watches" },
    ...(brand ? [{ name: brand.name, item: `/brands/${brand.slug}` }] : []),
    { name: `${watch.name} (${watch.reference})`, item: `/watches/${watch.slug}` },
  ]);

  const watchProductSchema = buildProductWatchSchema({
    id: watch.id,
    slug: watch.slug,
    name: watch.name,
    brand: {
      id: brand?.id || watch.brandId,
      slug: brand?.slug || "",
      name: brand?.name || "Watch Manufacture",
      originCountry: brand?.country || "Switzerland",
      foundedYear: brand?.foundedYear || 1900,
      description: brand?.shortDescription || "",
      isLuxuryTier: true,
    },
    category: "haute-horlogerie",
    priceMSRP: {
      amount: watch.priceReference?.amount || 0,
      currency: watch.priceReference?.currency || "USD",
    },
    specs: {
      caseDiameterMm: watch.case.diameterMm || 40,
      caseMaterial: watch.case.material,
      movement: "automatic",
      dialColor: watch.dial.color,
      strapMaterial: watch.bracelet.material,
      referenceNumber: watch.reference,
    },
    summary: watch.editorial?.introduction || watch.name,
    featuredImageUrl: watch.images[0]?.src || "",
  });

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={watchProductSchema} />

      <Container size="wide">
        {/* Watch Profile Hero Header */}
        <WatchHero watch={watch} brand={brand} collection={collection} />

        {/* Technical Specifications Table */}
        <WatchSpecifications watch={watch} movement={movement} />

        {/* Editorial Analysis & Verdict */}
        {watch.editorial && <WatchEditorialSection editorial={watch.editorial} />}

        {/* Related Watches Discovery */}
        {relatedWatches.length > 0 && (
          <div className="pt-16 mt-16 border-t border-[var(--border-neutral)]">
            <div className="mb-8 space-y-2">
              <Label>Reference Comparisons</Label>
              <DisplayHeading size="md" as="h2">
                Related Timepiece Profiles
              </DisplayHeading>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedWatches.map((rw) => (
                <WatchCard key={rw.id} watch={rw} brand={brand} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </Section>
  );
}
