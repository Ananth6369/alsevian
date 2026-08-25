import React from "react";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getIntentGuideBySlug, getAllIntentGuideSlugs } from "@/lib/content/intent-repository";
import { getPublishedContentBySlug, getAllPublishedSlugs } from "@/lib/content/repository";
import { getProductBySlug } from "@/lib/commerce/repository";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Surface } from "@/components/ui/Surface";
import { EvaluationMethodology } from "@/components/editorial/EvaluationMethodology";
import { GuideProductRecommendations } from "@/components/editorial/GuideProductRecommendations";
import { DecisionTable } from "@/components/editorial/DecisionTable";
import { GuideFAQ } from "@/components/editorial/GuideFAQ";
import { ArticleReadingLayout } from "@/components/editorial/ArticleReadingLayout";
import { AffiliateDisclosureNotice } from "@/components/commerce/AffiliateDisclosureNotice";
import { SITE_CONFIG } from "@/lib/constants";

interface GuidePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const intentSlugs = getAllIntentGuideSlugs();
  const legacySlugs = getAllPublishedSlugs().map((s) => s.slug);
  const combined = Array.from(new Set([...intentSlugs, ...legacySlugs]));
  return combined.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const intentGuide = getIntentGuideBySlug(slug);
  const legacyArticle = getPublishedContentBySlug(slug);

  const title = intentGuide?.title || legacyArticle?.title || "Buying Guide — Alsevian";
  const description = intentGuide?.description || legacyArticle?.description || "Independent horological guidance.";

  return constructMetadata({
    title,
    description,
    canonicalUrl: `${SITE_CONFIG.url}/guides/${slug}`,
  });
}

export default async function BuyingGuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;

  // 1. Check for Intent-Driven Guide first
  const intentGuide = getIntentGuideBySlug(slug);

  if (intentGuide) {
    const breadcrumbs = [
      { label: "Guides", href: "/guides" },
      { label: intentGuide.title, href: `/guides/${intentGuide.slug}` },
    ];

    const breadcrumbSchema = buildBreadcrumbSchema([
      { name: "Home", item: "/" },
      { name: "Guides", item: "/guides" },
      { name: intentGuide.title, item: `/guides/${intentGuide.slug}` },
    ]);

    // Build Decision Table Rows from referenced products
    const decisionRows = intentGuide.productIds
      .map((id) => {
        const prod = getProductBySlug(id);
        if (!prod) return null;

        return {
          watchName: prod.name,
          reference: prod.referenceNumber || "REF",
          bestFor: prod.subcategory,
          movement: prod.movement || "Automatic",
          priceContext: intentGuide.priceContext || "Market Price",
          whyConsider: prod.shortDescription || prod.description,
          slug: prod.slug,
          brandSlug: prod.brandSlug,
        };
      })
      .filter(Boolean) as any[];

    return (
      <Section spacing="md">
        <JsonLd data={breadcrumbSchema} />

        <Container size="wide">
          {/* Header & Meta */}
          <div className="space-y-6 max-w-4xl mx-auto mb-10">
            <Breadcrumbs items={breadcrumbs} />
            <div className="flex items-center space-x-3">
              <Badge variant="champagne">BUYER GUIDANCE</Badge>
              {intentGuide.priceContext && (
                <Badge variant="aubergine">{intentGuide.priceContext}</Badge>
              )}
            </div>
            <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
              {intentGuide.title}
            </DisplayHeading>
            <EditorialSubhead>{intentGuide.description}</EditorialSubhead>
          </div>

          {/* Hero Visual */}
          <div className="max-w-4xl mx-auto mb-10">
            <EditorialImage
              image={{
                src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1600&auto=format&fit=crop",
                alt: intentGuide.title,
                caption: "Alsevian Horological Research & Buyer Intelligence",
                priority: true,
              }}
              sizes="(max-width: 1024px) 100vw, 70vw"
            />
          </div>

          {/* Quick Answer Executive Summary */}
          {intentGuide.quickAnswer && (
            <Surface variant="white" className="p-6 md:p-8 my-8 border-l-4 border-[var(--accent-aubergine)] border-y border-r border-[var(--border-neutral)] rounded-r-xs max-w-3xl mx-auto shadow-2xs space-y-2 font-sans text-xs">
              <span className="font-serif font-semibold text-sm text-[var(--fg-aubergine)] uppercase tracking-wider block">
                Executive Takeaway & Quick Answer
              </span>
              <BodyText size="base" className="text-[var(--fg-charcoal)] leading-relaxed font-serif italic">
                "{intentGuide.quickAnswer}"
              </BodyText>
            </Surface>
          )}

          {/* Evaluation Methodology Callout */}
          <EvaluationMethodology />

          {/* Key Buying Considerations List */}
          {intentGuide.buyingConsiderations && intentGuide.buyingConsiderations.length > 0 && (
            <Surface variant="white" className="p-6 md:p-8 my-8 border border-[var(--border-neutral)] rounded-xs max-w-3xl mx-auto space-y-4 font-sans text-xs shadow-2xs">
              <h3 className="font-serif font-semibold text-xl text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-2">
                Essential Buying Considerations
              </h3>
              <ul className="space-y-3">
                {intentGuide.buyingConsiderations.map((point, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-[var(--fg-muted)] leading-relaxed">
                    <span className="font-mono text-[var(--accent-aubergine)] font-bold">0{idx + 1}.</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Surface>
          )}

          {/* Recommended Product Section */}
          <GuideProductRecommendations productIds={intentGuide.productIds} />

          {/* Decision Matrix Table */}
          {decisionRows.length > 0 && <DecisionTable rows={decisionRows} />}

          {/* FAQ Accordion */}
          {intentGuide.faq && <GuideFAQ items={intentGuide.faq} />}

          {/* Subtle Disclosure Notice */}
          <div className="max-w-3xl mx-auto my-8">
            <AffiliateDisclosureNotice />
          </div>
        </Container>
      </Section>
    );
  }

  // 2. Fallback to Legacy Article Content if not an intent guide
  const legacyArticle = getPublishedContentBySlug(slug);

  if (legacyArticle) {
    const breadcrumbs = [
      { label: "Guides", href: "/guides" },
      { label: legacyArticle.title, href: `/guides/${legacyArticle.slug}` },
    ];
    return (
      <Container size="wide">
        <ArticleReadingLayout article={legacyArticle} breadcrumbs={breadcrumbs} />
      </Container>
    );
  }

  notFound();
}
