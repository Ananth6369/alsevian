import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, BodyText, Label } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Surface } from "@/components/ui/Surface";
import { WatchDiscoveryCategory } from "@/lib/content/homepage";

interface ExploreWatchesProps {
  categories: WatchDiscoveryCategory[];
}

export function ExploreWatches({ categories }: ExploreWatchesProps) {
  return (
    <Section spacing="lg" className="border-b border-[var(--border-neutral)]/70">
      <Container size="wide">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <Label>Watch Discovery Paths</Label>
            <DisplayHeading size="lg" as="h2">
              Explore Horological Categories
            </DisplayHeading>
            <EditorialSubhead>
              Browse timepieces organized by mechanical movement, design heritage, and analytical parameters.
            </EditorialSubhead>
          </div>
          <div>
            <Link
              href="/watches"
              className="inline-flex items-center text-xs font-sans font-medium uppercase tracking-widest text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-1 transition-colors"
            >
              All Discovery Categories →
            </Link>
          </div>
        </div>

        {/* 6 Category Discovery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs"
            >
              <Surface
                variant="white"
                className="h-full p-8 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="champagne">{cat.tag}</Badge>
                  <span className="text-xs text-[var(--fg-muted)] group-hover:text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors">
                  {cat.title}
                </h3>
                <BodyText size="sm" className="text-[var(--fg-muted)]">
                  {cat.description}
                </BodyText>
              </Surface>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
