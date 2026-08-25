import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "About Alsevian — Independent Luxury Publication",
  description:
    "Learn about Alsevian's independent publishing philosophy, editorial standards, and commitment to objective research across fine luxury products.",
});

export default function AboutPlaceholderPage() {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <div className="space-y-6">
          <Badge variant="champagne">Publication Information</Badge>
          <DisplayHeading size="xl" as="h1">
            About Alsevian
          </DisplayHeading>
          <EditorialSubhead>
            An independent luxury editorial publication committed to editorial integrity, deep mechanical research, and calm visual presentation.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
              Editorial Integrity & Vision
            </h2>
            <BodyText size="base">
              Alsevian was created to provide readers with a calm, objective, and deeply researched platform for discovering fine timepieces and luxury products. We prioritize whitespace, typography, and mathematical clarity over sensationalism.
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
