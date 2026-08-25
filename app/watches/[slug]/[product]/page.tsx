import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import {
  getProductByBrandAndSlug,
  getAllProductBrandSlugPairs,
  getOffersForProduct,
  getAllCommercialProducts,
} from "@/lib/commerce/repository";
import { getBrandById, getBrandBySlug } from "@/lib/data/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { CommercialProductCard } from "@/components/commerce/CommercialProductCard";
import { ProductFactSheet } from "@/components/research/ProductFactSheet";
import { BuyerProfileCard } from "@/components/research/BuyerProfileCard";
import { ProductGrid } from "@/components/commerce/ProductGrid";
import { Surface } from "@/components/ui/Surface";
import { SAMPLE_BUYER_PROFILES } from "@/lib/research/data";
import { SITE_CONFIG } from "@/lib/constants";

interface ProductRouteProps {
  params: Promise<{
    slug: string;
    product: string;
  }>;
}

export async function generateStaticParams() {
  const pairs = getAllProductBrandSlugPairs();
  return pairs.map((pair) => ({
    slug: pair.brand,
    product: pair.product,
  }));
}

export async function generateMetadata({ params }: ProductRouteProps): Promise<Metadata> {
  const { slug: brandSlug, product: productSlug } = await params;
  const product = getProductByBrandAndSlug(brandSlug, productSlug);

  if (!product) {
    return constructMetadata({
      title: "Product Not Found — Alsevian",
      description: "The requested watch reference could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: product.seo.title,
    description: product.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/watches/${brandSlug}/${product.slug}`,
  });
}

export default async function WatchProductDetailPage({ params }: ProductRouteProps) {
  const { slug: brandSlug, product: productSlug } = await params;
  const product = getProductByBrandAndSlug(brandSlug, productSlug);

  if (!product) {
    notFound();
  }

  const brand = getBrandBySlug(brandSlug) || getBrandById(product.brandId);
  const offers = getOffersForProduct(product.id, "GLOBAL");
  const relatedProducts = getAllCommercialProducts().filter((p) => p.id !== product.id).slice(0, 3);

  const brandName = brand?.name || (product.brandSlug ? product.brandSlug.toUpperCase() : "WATCH");

  const breadcrumbs = [
    { label: "Watches", href: "/watches" },
    { label: brandName, href: `/brands/${brandSlug}` },
    { label: product.name, href: `/watches/${brandSlug}/${product.slug}` },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Watches", item: "/watches" },
    { name: brandName, item: `/brands/${brandSlug}` },
    { name: product.name, item: `/watches/${brandSlug}/${product.slug}` },
  ]);

  const facts = [
    { label: "Calibre Movement", value: product.watchSpecs?.movement || product.movement || "Automatic Manufacture" },
    { label: "Case Diameter", value: `${product.watchSpecs?.caseSizeMm || product.caseSizeMm || 40}mm` },
    { label: "Crystal Hardness", value: product.watchSpecs?.crystal || product.crystal || "Sapphire / Mineral" },
    { label: "Water Resistance", value: `${product.watchSpecs?.waterResistanceMeters || product.waterResistanceMeters || 100} meters` },
    { label: "Power Reserve", value: `${product.watchSpecs?.powerReserveHours || product.powerReserveHours || 40} hours` },
    { label: "Case Material", value: product.watchSpecs?.caseMaterial || product.caseMaterial || "Stainless Steel" },
  ];

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 max-w-4xl mx-auto">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Commercial Presentation Card & Retailer Options */}
        <CommercialProductCard product={product} offers={offers} className="mb-12" />

        {/* Pure Factual Specification Sheet */}
        <ProductFactSheet
          productName={product.name}
          reference={product.referenceNumber || "REF"}
          brandName={brandName}
          category={product.subcategory}
          facts={facts}
        />

        {/* Things to Consider (Defensible Editorial Factors) */}
        {product.thingsToConsider && product.thingsToConsider.length > 0 && (
          <Surface
            variant="white"
            className="p-6 md:p-8 my-8 border border-[var(--border-neutral)] rounded-xs space-y-3 max-w-3xl mx-auto font-sans text-xs shadow-2xs"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-2">
              <h4 className="font-serif font-semibold text-base text-[var(--fg-aubergine)]">
                Editorial Considerations & Considerations
              </h4>
              <Badge variant="aubergine">OBJECTIVE ANALYSIS</Badge>
            </div>
            <ul className="space-y-1.5 pl-4 list-disc text-[var(--fg-muted)]">
              {product.thingsToConsider.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </Surface>
        )}

        {/* Buyer Profile Alignment */}
        <BuyerProfileCard profile={SAMPLE_BUYER_PROFILES.beginnerAutomatic} />

        {/* Related Commercial Product Discovery */}
        {relatedProducts.length > 0 && (
          <div className="pt-12 border-t border-[var(--border-neutral)] space-y-6 max-w-4xl mx-auto">
            <div className="space-y-1">
              <Label>Commercial Discovery</Label>
              <DisplayHeading size="lg" as="h2">
                Explore Related Timepieces
              </DisplayHeading>
            </div>

            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </Container>
    </Section>
  );
}
