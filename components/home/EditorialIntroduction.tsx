import React from "react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label } from "@/components/ui/Typography";
import { Surface } from "@/components/ui/Surface";
import { EditorialIntroductionData } from "@/lib/content/homepage";

interface EditorialIntroductionProps {
  data: EditorialIntroductionData;
}

export function EditorialIntroduction({ data }: EditorialIntroductionProps) {
  return (
    <Section spacing="lg" className="bg-[var(--bg-subtle)]/50 border-b border-[var(--border-neutral)]/70">
      <Container size="default">
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl mb-12">
          <Label>Publication Philosophy</Label>
          <DisplayHeading size="lg" as="h2">
            {data.heading}
          </DisplayHeading>
          <EditorialSubhead>{data.subheading}</EditorialSubhead>
        </div>

        {/* 3 Core Editorial Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.pillars.map((pillar, idx) => (
            <Surface
              key={pillar.title}
              variant="white"
              className="p-8 space-y-4 border border-[var(--border-neutral)] shadow-2xs hover:border-[var(--accent-aubergine)]/40 transition-colors"
            >
              <span className="font-mono text-xs font-semibold text-[var(--accent-champagne)] uppercase tracking-widest block">
                0{idx + 1} / Pillar
              </span>
              <h3 className="font-serif text-xl text-[var(--fg-aubergine)] font-medium">
                {pillar.title}
              </h3>
              <BodyText size="sm" className="text-[var(--fg-muted)] leading-relaxed">
                {pillar.description}
              </BodyText>
            </Surface>
          ))}
        </div>
      </Container>
    </Section>
  );
}
