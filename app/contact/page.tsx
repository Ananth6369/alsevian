import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { constructMetadata } from "@/lib/seo/metadata";

export const metadata = constructMetadata({
  title: "Contact & Inquiries — Alsevian",
  description: "Get in touch with the Alsevian editorial team.",
});

export default function ContactPlaceholderPage() {
  return (
    <Section spacing="lg">
      <Container size="narrow">
        <div className="space-y-6">
          <Badge variant="champagne">Communications</Badge>
          <DisplayHeading size="xl" as="h1">
            Contact & Editorial Inquiries
          </DisplayHeading>
          <EditorialSubhead>
            Direct communications line for horological research inquiries, press releases, and editorial feedback.
          </EditorialSubhead>
          <Surface variant="white" className="p-8 space-y-4">
            <h2 className="font-serif text-xl font-medium text-[var(--fg-aubergine)]">
              Editorial Contact
            </h2>
            <BodyText size="base">
              For editorial inquiries or press contacts, please reach out to <code className="text-sm font-mono text-[var(--accent-aubergine)]">editorial@alsevian.com</code>.
            </BodyText>
          </Surface>
        </div>
      </Container>
    </Section>
  );
}
