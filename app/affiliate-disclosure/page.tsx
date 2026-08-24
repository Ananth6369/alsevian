import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "Affiliate Disclosure — Alsevian Publication Transparency",
  description: "Transparent information regarding affiliate relationships and editorial independence.",
});

export default function AffiliateDisclosurePage() {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <div className="space-y-6">
          <Badge variant="neutral">Editorial Transparency</Badge>
          <DisplayHeading size="xl" as="h1">
            Affiliate Relationships & Standards
          </DisplayHeading>
          <EditorialSubhead>
            Complete transparency regarding our publishing model, referral relationships, and strict editorial independence.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-6">
            <div className="space-y-3">
              <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
                1. Editorial Independence First
              </h2>
              <BodyText size="base">
                Alsevian operates as an independent horological publication. Our editorial evaluations, research verdicts, and comparative analysis are conducted without influence from retailer sponsorship or commercial incentives.
              </BodyText>
            </div>

            <div className="space-y-3 pt-4 border-t border-[var(--border-neutral)]">
              <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
                2. Retailer Relationships
              </h2>
              <BodyText size="base">
                To support high-quality editorial research, Alsevian may eventually maintain legitimate affiliate relationships with established, vetted watch retailers. If a reader chooses to purchase a timepiece through an outbound referral link, Alsevian may receive a small commission at zero additional cost to the buyer.
              </BodyText>
            </div>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
