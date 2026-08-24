import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "Privacy Policy — Alsevian",
  description: "Privacy policy and data protection standards for Alsevian readers.",
});

export default function PrivacyPage() {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <div className="space-y-6">
          <Badge variant="neutral">Legal Document</Badge>
          <DisplayHeading size="xl" as="h1">
            Privacy Policy
          </DisplayHeading>
          <EditorialSubhead>
            Our commitment to reader data privacy, tracking protection, and transparent media practices.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
              Data Minimization Philosophy
            </h2>
            <BodyText size="base">
              Alsevian collects zero intrusive behavioral profiles. We respect reader privacy and maintain privacy-focused analytics.
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
