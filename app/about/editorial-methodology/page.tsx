import React from "react";
import { constructMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { Surface } from "@/components/ui/Surface";
import { ALSEVIAN_METHODOLOGY } from "@/lib/research/data";

export const metadata = constructMetadata({
  title: "Editorial Research Methodology & Standards — Alsevian",
  description:
    "How Alsevian conducts independent horological research, verifies technical specifications, structures objective buying guides, and preserves editorial independence.",
});

export default function EditorialMethodologyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "About", item: "/about" },
    { name: "Editorial Methodology", item: "/about/editorial-methodology" },
  ]);

  return (
    <Section spacing="lg">
      <JsonLd data={breadcrumbSchema} />

      <Container size="wide">
        {/* Page Header */}
        <div className="space-y-6 max-w-4xl mb-12">
          <Breadcrumbs
            items={[
              { label: "About", href: "/about" },
              { label: "Editorial Methodology", href: "/about/editorial-methodology" },
            ]}
          />
          <Badge variant="champagne">TRANSPARENCY & RESEARCH STANDARDS</Badge>
          <DisplayHeading size="xl" as="h1">
            Alsevian Editorial Research Methodology
          </DisplayHeading>
          <EditorialSubhead>
            Our commitment to independent research, factual technical verification, transparent comparison frameworks, and un-fabricated buying intelligence.
          </EditorialSubhead>
        </div>

        {/* Methodology Pillars Grid */}
        <div className="space-y-12 max-w-4xl">
          {/* Pillar 1 */}
          <Surface variant="white" className="p-8 md:p-10 space-y-4 border border-[var(--border-neutral)] rounded-xs shadow-xs">
            <Label>Pillar I • Primary Source Verification</Label>
            <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
              1. Technical Source Prioritization
            </h2>
            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
              {ALSEVIAN_METHODOLOGY.researchApproach}
            </BodyText>
            <div className="pt-2 text-xs font-sans text-[var(--fg-charcoal)] space-y-1">
              <p className="font-semibold text-[var(--accent-aubergine)]">Source Verification Hierarchy:</p>
              <ul className="list-disc pl-5 space-y-1 text-[var(--fg-muted)]">
                <li>Primary manufacturer technical manuals & calibre archives</li>
                <li>Federation of the Swiss Watch Industry (FH) & official horological registries</li>
                <li>Physical hands-on wearing evaluations & dimensional measurements</li>
                <li>Verified secondary historical documentation</li>
              </ul>
            </div>
          </Surface>

          {/* Pillar 2 */}
          <Surface variant="white" className="p-8 md:p-10 space-y-4 border border-[var(--border-neutral)] rounded-xs shadow-xs">
            <Label>Pillar II • Objective Comparison Matrix</Label>
            <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
              2. Zero Artificial Ratings or Fake Scores
            </h2>
            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
              {ALSEVIAN_METHODOLOGY.comparisonApproach}
            </BodyText>
            <div className="pt-2 text-xs font-sans text-[var(--fg-charcoal)] space-y-1">
              <p className="font-semibold text-[var(--accent-aubergine)]">Evaluated Spec Dimensions:</p>
              <p className="text-[var(--fg-muted)]">
                Movement Architecture • Balance Frequency (Hz/vph) • Power Reserve (Hours) • Crystal Hardness (Sapphire vs Mineral) • Case Finishing Standards • Ergonomic Wearing Balance
              </p>
            </div>
          </Surface>

          {/* Pillar 3 */}
          <Surface variant="white" className="p-8 md:p-10 space-y-4 border border-[var(--border-neutral)] rounded-xs shadow-xs">
            <Label>Pillar III • Contextual Buyer Alignment</Label>
            <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
              3. Buyer Intent & Reader Context
            </h2>
            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
              {ALSEVIAN_METHODOLOGY.buyingGuideApproach}
            </BodyText>
          </Surface>

          {/* Pillar 4 */}
          <Surface variant="white" className="p-8 md:p-10 space-y-4 border border-[var(--border-neutral)] rounded-xs shadow-xs">
            <Label>Pillar IV • Freshness & Editorial Independence</Label>
            <h2 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)]">
              4. Review Intervals & Commercial Disclosure
            </h2>
            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed mb-3">
              {ALSEVIAN_METHODOLOGY.updatePolicy}
            </BodyText>
            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
              {ALSEVIAN_METHODOLOGY.commercialDisclosure}
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
