import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProductBySlug, getAllCommercialProducts, getOffersForProduct } from "@/lib/commerce/repository";
import { getBrandById } from "@/lib/data/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { CommercialProductCard } from "@/components/commerce/CommercialProductCard";
import { ProductFactSheet } from "@/components/research/ProductFactSheet";
import { BuyerProfileCard } from "@/components/research/BuyerProfileCard";
import { SAMPLE_BUYER_PROFILES } from "@/lib/research/data";
import { SITE_CONFIG } from "@/lib/constants";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const products = getAllCommercialProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return constructMetadata({
      title: "Product Not Found — Alsevian",
      description: "The requested luxury product could not be found.",
      noIndex: true,
    });
  }

  return constructMetadata({
    title: product.seo.title,
    description: product.seo.description,
    canonicalUrl: `${SITE_CONFIG.url}/watches/product/${product.slug}`,
  });
}

export default async function CommercialProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const brand = getBrandById(product.brandId);
  const offers = getOffersForProduct(product.id, "GLOBAL");

  const breadcrumbs = [
    { label: "Watches", href: "/watches" },
    { label: "Commercial Discovery", href: "/watches" },
    { label: product.name, href: `/watches/product/${product.slug}` },
  ];

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Watches", item: "/watches" },
    { name: product.name, item: `/watches/product/${product.slug}` },
  ]);

  const facts = [
    { label: "Calibre Movement", value: product.movement || "Automatic Manufacture" },
    { label: "Case Diameter", value: `${product.caseSizeMm || 42}mm` },
    { label: "Crystal Hardness", value: product.crystal || "Sapphire / Mineral" },
    { label: "Water Resistance", value: `${product.waterResistanceMeters || 100} meters` },
  ];

  return (
    <Section spacing="md">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        <div className="mb-8 max-w-3xl mx-auto">
          <Breadcrumbs items={breadcrumbs} />
        </div>

        {/* Commercial Product Presentation Card */}
        <CommercialProductCard product={product} offers={offers} className="mb-12" />

        {/* Pure Factual Specification Sheet */}
        <ProductFactSheet
          productName={product.name}
          reference={product.referenceNumber || "REF"}
          brandName={brand?.name || "Manufacture"}
          category={product.subcategory}
          facts={facts}
        />

        {/* Target Buyer Profile Alignment */}
        <BuyerProfileCard profile={SAMPLE_BUYER_PROFILES.beginnerAutomatic} />
      </Container>
    </Section>
  );
}
