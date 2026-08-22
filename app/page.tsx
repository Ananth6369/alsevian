import React from "react";
import { HeaderShell } from "@/components/layout/HeaderShell";
import { FooterShell } from "@/components/layout/FooterShell";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import {
  DisplayHeading,
  EditorialSubhead,
  BodyText,
  Label,
  Caption,
} from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { Divider } from "@/components/ui/Divider";
import { EditorialByline } from "@/components/editorial/EditorialByline";
import { EditorialBlockquote } from "@/components/editorial/EditorialBlockquote";

export default function Phase1DesignSystemPage() {
  return (
    <div id="main-content" className="min-h-screen flex flex-col bg-[var(--bg-ivory)]">
      {/* Editorial Header Shell */}
      <HeaderShell currentPath="/" />

      <main className="flex-1">
        {/* Phase 1 Banner & Introduction Section */}
        <Section spacing="md" className="bg-[var(--bg-subtle)]/60 border-b border-[var(--border-neutral)]">
          <Container size="wide">
            <div className="space-y-4 max-w-4xl">
              <div className="flex items-center space-x-3">
                <Badge variant="champagne">Phase 1 Complete</Badge>
                <Caption className="uppercase tracking-widest text-[var(--accent-aubergine)] font-semibold">
                  Foundation & Design System
                </Caption>
              </div>

              <DisplayHeading size="xl" as="h1">
                Alsevian Design Tokens & Editorial Architecture
              </DisplayHeading>

              <EditorialSubhead>
                A restrained, high-caliber design system built for luxury horological editorial discovery, research, and comparative analysis. Engineered with Next.js 16 App Router, React 19, Tailwind CSS v4, and Cormorant Garamond display typography.
              </EditorialSubhead>
            </div>
          </Container>
        </Section>

        {/* 1. Color Palette System Section */}
        <Section spacing="md">
          <Container size="wide">
            <div className="mb-8">
              <Label>01 / Atmosphere</Label>
              <DisplayHeading size="md" as="h2" className="mt-2">
                Color Palette & Atmosphere Tokens
              </DisplayHeading>
              <BodyText size="sm" className="mt-1">
                Deep aubergine atmosphere with warm ivory canvas, charcoal text, and highly restrained champagne accents.
              </BodyText>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {/* Swatch 1: Deep Aubergine */}
              <div className="p-4 bg-[var(--bg-aubergine-dark)] text-white rounded-sm border border-[var(--border-dark)] shadow-sm">
                <div className="h-16 w-full rounded-xs bg-[var(--bg-aubergine-dark)] border border-white/10 mb-3" />
                <p className="font-serif font-medium text-sm">Deep Aubergine</p>
                <p className="text-[11px] font-mono text-neutral-400">#160F1A</p>
                <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">Primary Atmosphere</p>
              </div>

              {/* Swatch 2: Warm Ivory */}
              <div className="p-4 bg-[var(--bg-ivory)] text-[var(--fg-charcoal)] rounded-sm border border-[var(--border-neutral)] shadow-sm">
                <div className="h-16 w-full rounded-xs bg-[var(--bg-ivory)] border border-neutral-300 mb-3" />
                <p className="font-serif font-medium text-sm text-[var(--fg-aubergine)]">Warm Ivory</p>
                <p className="text-[11px] font-mono text-[var(--fg-muted)]">#FAF7F2</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1 uppercase tracking-wider">Publication Canvas</p>
              </div>

              {/* Swatch 3: Soft White */}
              <div className="p-4 bg-white text-[var(--fg-charcoal)] rounded-sm border border-[var(--border-neutral)] shadow-sm">
                <div className="h-16 w-full rounded-xs bg-white border border-neutral-200 mb-3" />
                <p className="font-serif font-medium text-sm text-[var(--fg-aubergine)]">Soft White</p>
                <p className="text-[11px] font-mono text-[var(--fg-muted)]">#FFFFFF</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1 uppercase tracking-wider">Elevated Surface</p>
              </div>

              {/* Swatch 4: Charcoal */}
              <div className="p-4 bg-[var(--fg-charcoal)] text-white rounded-sm border border-neutral-800 shadow-sm">
                <div className="h-16 w-full rounded-xs bg-[var(--fg-charcoal)] border border-neutral-700 mb-3" />
                <p className="font-serif font-medium text-sm">Charcoal</p>
                <p className="text-[11px] font-mono text-neutral-400">#1C1B1F</p>
                <p className="text-[10px] text-neutral-400 mt-1 uppercase tracking-wider">High Contrast Body</p>
              </div>

              {/* Swatch 5: Restrained Champagne */}
              <div className="p-4 bg-[var(--accent-champagne-subtle)] text-[var(--fg-aubergine)] rounded-sm border border-[var(--border-champagne)] shadow-sm col-span-2 md:col-span-1">
                <div className="h-16 w-full rounded-xs bg-[var(--accent-champagne)] border border-[var(--accent-champagne)] mb-3" />
                <p className="font-serif font-medium text-sm">Champagne Gold</p>
                <p className="text-[11px] font-mono text-[var(--fg-muted)]">#C5A059</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1 uppercase tracking-wider">Restrained Luxury</p>
              </div>
            </div>
          </Container>
        </Section>

        <Divider variant="subtle" />

        {/* 2. Typography Hierarchy Section */}
        <Section spacing="md">
          <Container size="wide">
            <div className="mb-8">
              <Label>02 / Typography</Label>
              <DisplayHeading size="md" as="h2" className="mt-2">
                Editorial Typography Hierarchy
              </DisplayHeading>
              <BodyText size="sm" className="mt-1">
                Cormorant Garamond display serif paired with Geist high-legibility sans-serif.
              </BodyText>
            </div>

            <Surface variant="white" className="space-y-8">
              {/* Display Headings Scale */}
              <div className="space-y-2 pb-6 border-b border-[var(--border-neutral)]">
                <Caption className="uppercase tracking-widest text-[var(--accent-aubergine)] block">
                  Display XL (h1) — 64px / 72px
                </Caption>
                <DisplayHeading size="xl">
                  The Mechanical Excellence of Perpetual Calendars
                </DisplayHeading>
              </div>

              <div className="space-y-2 pb-6 border-b border-[var(--border-neutral)]">
                <Caption className="uppercase tracking-widest text-[var(--accent-aubergine)] block">
                  Display Large (h2) — 48px / 52px
                </Caption>
                <DisplayHeading size="lg">
                  Comparative Analysis: Calibre 3235 vs. 4130 Movement
                </DisplayHeading>
              </div>

              <div className="space-y-2 pb-6 border-b border-[var(--border-neutral)]">
                <Caption className="uppercase tracking-widest text-[var(--accent-aubergine)] block">
                  Display Medium (h3) — 36px / 40px
                </Caption>
                <DisplayHeading size="md">
                  Independent Watchmaking: The Revival of Hand Finishing
                </DisplayHeading>
              </div>

              {/* Subhead & Body Text */}
              <div className="space-y-3 pt-2">
                <Caption className="uppercase tracking-widest text-[var(--accent-aubergine)] block">
                  Editorial Subhead & Body Text
                </Caption>
                <EditorialSubhead>
                  An in-depth study into the micro-engineering, finishing techniques, and historical significance that define contemporary luxury horology.
                </EditorialSubhead>
                <BodyText size="lg">
                  True luxury horology is not defined by excess, but by extreme precision, proportion, and quiet mastery. Every chamfered bridge and hand-engraved rotor tells a story of enduring craftsmanship.
                </BodyText>
                <BodyText size="base">
                  When evaluating fine timepieces, collectors examine not only power reserve and complication specs, but also case architecture, dial legibility under macro lighting, and long-term serviceability.
                </BodyText>
              </div>
            </Surface>
          </Container>
        </Section>

        <Divider variant="subtle" />

        {/* 3. Reusable Component Primitives Showcase */}
        <Section spacing="md">
          <Container size="wide">
            <div className="mb-8">
              <Label>03 / Primitives</Label>
              <DisplayHeading size="md" as="h2" className="mt-2">
                Reusable Base Controls & Editorial Elements
              </DisplayHeading>
              <BodyText size="sm" className="mt-1">
                Accessible buttons, surface cards, tags, bylines, and blockquotes built for Phase 1.
              </BodyText>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Button Variants Card */}
              <Surface variant="ivory" className="space-y-6">
                <h3 className="font-serif font-medium text-lg text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
                  Accessible Action Controls
                </h3>
                <div className="flex flex-wrap items-center gap-4">
                  <Button variant="primary">Primary Aubergine</Button>
                  <Button variant="secondary">Secondary Neutral</Button>
                  <Button variant="luxury">Luxury Champagne</Button>
                  <Button variant="ghost">Ghost Control</Button>
                  <Button variant="link" href="#">
                    Editorial Link →
                  </Button>
                </div>

                <div className="pt-4 border-t border-[var(--border-neutral)] space-y-3">
                  <p className="text-xs text-[var(--fg-muted)] font-mono">
                    • Minimum touch target: 44px
                    <br />
                    • Visible focus ring: 2px aubergine outline
                    <br />• Strict WCAG 2.1 contrast compliance
                  </p>
                </div>
              </Surface>

              {/* Badges & Tags Card */}
              <Surface variant="ivory" className="space-y-6">
                <h3 className="font-serif font-medium text-lg text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
                  Category & Status Badges
                </h3>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="aubergine">Horological Research</Badge>
                  <Badge variant="champagne">Haute Horlogerie</Badge>
                  <Badge variant="neutral">Chronograph Spec</Badge>
                  <Badge variant="dark">Limited Production</Badge>
                </div>

                <EditorialByline
                  author={{ name: "Julian Vance", title: "Senior Horological Editor" }}
                  publishedAt="August 2026"
                  readingTimeMinutes={8}
                />
              </Surface>
            </div>

            {/* Editorial Blockquote Showcase */}
            <div className="mt-8">
              <EditorialBlockquote
                quote="Architecture in horology is the art of housing complex mechanical time within understated, elegant proportion."
                attribution="Jean-Marc Flageollet"
                source="De Bethune Master Watchmaker"
              />
            </div>
          </Container>
        </Section>

        <Divider variant="subtle" />

        {/* 4. Responsive Layout Locks & Breakpoints Showcase */}
        <Section spacing="md">
          <Container size="wide">
            <div className="mb-8">
              <Label>04 / Grid & Breakpoints</Label>
              <DisplayHeading size="md" as="h2" className="mt-2">
                Responsive Layout Locks
              </DisplayHeading>
              <BodyText size="sm" className="mt-1">
                5 deliberate layout targets ensuring fluid responsiveness across all viewports.
              </BodyText>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-center">
              <Surface variant="subtle" className="p-4">
                <p className="font-mono text-xs font-semibold text-[var(--accent-aubergine)]">375px</p>
                <p className="text-xs font-serif mt-1">Mobile Compact</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1">Single column, touch menu</p>
              </Surface>

              <Surface variant="subtle" className="p-4">
                <p className="font-mono text-xs font-semibold text-[var(--accent-aubergine)]">768px</p>
                <p className="text-xs font-serif mt-1">Tablet Portrait</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1">2-column layout grid</p>
              </Surface>

              <Surface variant="subtle" className="p-4">
                <p className="font-mono text-xs font-semibold text-[var(--accent-aubergine)]">1024px</p>
                <p className="text-xs font-serif mt-1">Laptop</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1">Desktop navigation unlock</p>
              </Surface>

              <Surface variant="subtle" className="p-4">
                <p className="font-mono text-xs font-semibold text-[var(--accent-aubergine)]">1440px</p>
                <p className="text-xs font-serif mt-1">Desktop Standard</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1">Generous editorial whitespace</p>
              </Surface>

              <Surface variant="subtle" className="p-4 col-span-1 sm:col-span-2 lg:col-span-1">
                <p className="font-mono text-xs font-semibold text-[var(--accent-aubergine)]">1920px</p>
                <p className="text-xs font-serif mt-1">Large Display</p>
                <p className="text-[10px] text-[var(--fg-muted)] mt-1">1920px max-width clamp</p>
              </Surface>
            </div>
          </Container>
        </Section>

        {/* 5. Architectural & Technical Foundation Summary Card */}
        <Section spacing="md" className="bg-[var(--bg-aubergine-dark)] text-white">
          <Container size="wide">
            <div className="max-w-4xl space-y-6">
              <Badge variant="champagne">Phase 1 Architectural Summary</Badge>
              <DisplayHeading size="lg" className="text-white">
                Technical Architecture & Future Preparedness
              </DisplayHeading>
              <BodyText size="base" className="text-neutral-300">
                Phase 1 has established the entire baseline system without prematurely creating homepage content, affiliate listings, or product data. The architecture is strictly ready for Phase 2+.
              </BodyText>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs font-sans text-neutral-300">
                <div className="border border-[var(--border-dark)] p-4 rounded-xs bg-[var(--bg-aubergine-surface)]">
                  <p className="font-serif font-medium text-sm text-[var(--accent-champagne)] mb-2">
                    SEO & Schema Engine
                  </p>
                  <p>
                    Native metadata helper, JSON-LD Schema builders for WebSite, Articles, and Products, plus robots.ts and sitemap.ts architecture.
                  </p>
                </div>

                <div className="border border-[var(--border-dark)] p-4 rounded-xs bg-[var(--bg-aubergine-surface)]">
                  <p className="font-serif font-medium text-sm text-[var(--accent-champagne)] mb-2">
                    Strict Domain Types
                  </p>
                  <p>
                    Scalable TypeScript types in <code className="text-amber-200">types/index.ts</code> for WatchSpec, Brand, Article, BuyingGuide, and Author.
                  </p>
                </div>

                <div className="border border-[var(--border-dark)] p-4 rounded-xs bg-[var(--bg-aubergine-surface)]">
                  <p className="font-serif font-medium text-sm text-[var(--accent-champagne)] mb-2">
                    Accessibility & Performance
                  </p>
                  <p>
                    Skip-to-content accessibility, zero layout shift aspect ratios, next/font optimization, and prefers-reduced-motion CSS rules.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </Section>
      </main>

      {/* Editorial Footer Shell */}
      <FooterShell />
    </div>
  );
}
