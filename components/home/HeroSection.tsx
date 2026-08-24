import React from "react";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, EditorialSubhead, Label } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { HeroData } from "@/lib/content/homepage";

interface HeroSectionProps {
  data: HeroData;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <Section spacing="md" className="pt-8 md:pt-14 pb-16 md:pb-24 border-b border-[var(--border-neutral)]/70">
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <Label>{data.eyebrow}</Label>
              <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)]">
                {data.headline}
              </DisplayHeading>
            </div>

            <EditorialSubhead>{data.description}</EditorialSubhead>

            {/* Restrained Dual CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button variant="primary" size="lg" href={data.primaryCta.href}>
                {data.primaryCta.label}
              </Button>
              <Button variant="secondary" size="lg" href={data.secondaryCta.href}>
                {data.secondaryCta.label}
              </Button>
            </div>
          </div>

          {/* Visual Composition Column */}
          <div className="lg:col-span-6">
            <figure className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[4/3] bg-[var(--bg-subtle)] border border-[var(--border-neutral)] overflow-hidden rounded-xs shadow-xs group">
              <Image
                src={data.heroImage.src}
                alt={data.heroImage.alt}
                fill
                priority={true}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
              <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] font-sans text-white/90 drop-shadow-xs italic text-right">
                Editorial Reference: Fine Mechanical Wristwatch Architecture
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </Section>
  );
}
