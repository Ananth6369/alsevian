import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "About Alsevian — Editorial Standards & Philosophy",
  description: "Learn about Alsevian's independent horological publishing philosophy.",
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
            An independent horological publication committed to editorial integrity, deep mechanical research, and calm visual presentation.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
              Editorial Integrity & Vision
            </h2>
            <BodyText size="base">
              Alsevian was created to provide collectors and enthusiasts with a calm, objective, and deeply researched platform for exploring fine timepieces. We prioritize whitespace, typography, and mathematical clarity over sensationalism.
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
