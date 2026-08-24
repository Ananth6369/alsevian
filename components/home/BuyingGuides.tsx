import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { BuyingGuideCardData } from "@/lib/content/homepage";

interface BuyingGuidesProps {
  guides: BuyingGuideCardData[];
}

export function BuyingGuides({ guides }: BuyingGuidesProps) {
  return (
    <Section spacing="lg" className="border-b border-[var(--border-neutral)]/70">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <Label>Buying & Collector Guidance</Label>
            <DisplayHeading size="lg" as="h2">
              Essential Watch Buying Guides
            </DisplayHeading>
            <EditorialSubhead>
              Objective research and technical buying advice to guide your next horological addition.
            </EditorialSubhead>
          </div>
          <div>
            <Link
              href="/guides"
              className="inline-flex items-center text-xs font-sans font-medium uppercase tracking-widest text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-1 transition-colors"
            >
              All Buying Guides →
            </Link>
          </div>
        </div>

        {/* 4 Guide Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {guides.map((guide) => (
            <Link
              key={guide.id}
              href={guide.href}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs"
            >
              <Surface
                variant="white"
                className="h-full p-8 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="neutral">{guide.category}</Badge>
                  <span className="text-xs uppercase tracking-widest font-sans font-medium text-[var(--accent-aubergine)] opacity-0 group-hover:opacity-100 transition-opacity">
                    Read Guide →
                  </span>
                </div>

                <h3 className="font-serif text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-snug">
                  {guide.title}
                </h3>

                <BodyText size="sm" className="text-[var(--fg-muted)]">
                  {guide.summary}
                </BodyText>
              </Surface>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
