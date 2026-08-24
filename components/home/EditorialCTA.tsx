import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, BodyText, Label } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { EditorialCTAData } from "@/lib/content/homepage";

interface EditorialCTAProps {
  data: EditorialCTAData;
}

export function EditorialCTA({ data }: EditorialCTAProps) {
  return (
    <Section spacing="lg" className="bg-[var(--bg-aubergine-dark)] text-white border-t border-[var(--border-dark)]">
      <Container size="default">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <Label className="text-[var(--accent-champagne)]">Editorial Research</Label>

          <DisplayHeading size="lg" className="text-white">
            {data.heading}
          </DisplayHeading>

          <BodyText size="lg" className="text-neutral-300 max-w-xl mx-auto">
            {data.description}
          </BodyText>

          <div className="pt-4 flex justify-center">
            <Button variant="luxury" size="lg" href={data.ctaHref}>
              {data.ctaText}
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
