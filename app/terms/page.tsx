import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "Terms of Service — Alsevian",
  description: "Terms and conditions governing the use of Alsevian publications.",
});

export default function TermsPage() {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <div className="space-y-6">
          <Badge variant="neutral">Legal Document</Badge>
          <DisplayHeading size="xl" as="h1">
            Terms of Service
          </DisplayHeading>
          <EditorialSubhead>
            Terms governing reader access to Alsevian editorial content, research, and intellectual property.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
              Intellectual Property Rights
            </h2>
            <BodyText size="base">
              All editorial research, comparative analysis models, and typography compositions published on Alsevian are protected under international copyright law.
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
