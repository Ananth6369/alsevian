import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label, Caption } from "@/components/ui/Typography";
import { Surface } from "@/components/ui/Surface";
import { BrandDiscoveryItemData } from "@/lib/content/homepage";

interface BrandDiscoveryProps {
  brands: BrandDiscoveryItemData[];
}

export function BrandDiscovery({ brands }: BrandDiscoveryProps) {
  return (
    <Section spacing="lg" className="bg-[var(--bg-subtle)]/30 border-b border-[var(--border-neutral)]/70">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <Label>Manufacture Histories</Label>
            <DisplayHeading size="lg" as="h2">
              Explore Watch Brands
            </DisplayHeading>
            <EditorialSubhead>
              Discover the heritage, movement innovations, and iconic collections of premier watchmaking houses.
            </EditorialSubhead>
          </div>
          <div>
            <Link
              href="/brands"
              className="inline-flex items-center text-xs font-sans font-medium uppercase tracking-widest text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-1 transition-colors"
            >
              All Watch Brands →
            </Link>
          </div>
        </div>

        {/* Brand Discovery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={brand.href}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs"
            >
              <Surface
                variant="white"
                className="h-full p-6 space-y-3 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-xl font-medium text-[var(--fg-aubergine)] group-hover:text-[var(--accent-aubergine)] transition-colors">
                    {brand.name}
                  </span>
                  <Caption className="font-mono text-[11px] text-[var(--accent-champagne)]">
                    Est. {brand.founded}
                  </Caption>
                </div>

                <div className="text-[11px] font-sans text-[var(--fg-muted)] uppercase tracking-wider">
                  {brand.origin}
                </div>

                <BodyText size="sm" className="text-[var(--fg-muted)] text-xs line-clamp-2">
                  {brand.specialty}
                </BodyText>
              </Surface>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
