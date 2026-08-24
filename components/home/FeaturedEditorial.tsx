import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/layout/Section";
import { DisplayHeading, BodyText, Label, Caption } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { FeaturedStoryData } from "@/lib/content/homepage";

interface FeaturedEditorialProps {
  data: FeaturedStoryData;
}

export function FeaturedEditorial({ data }: FeaturedEditorialProps) {
  return (
    <Section spacing="lg" className="bg-[var(--bg-subtle)]/40 border-b border-[var(--border-neutral)]/70">
      <Container size="wide">
        <div className="mb-10">
          <Label>Featured Publication Spotlight</Label>
          <DisplayHeading size="md" as="h2" className="mt-2">
            Horological Research & Analysis
          </DisplayHeading>
        </div>

        {/* Magazine Feature Layout Block */}
        <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center bg-[var(--bg-white)] border border-[var(--border-neutral)] p-6 md:p-10 rounded-xs shadow-xs">
          {/* Image Column */}
          <div className="lg:col-span-7">
            <figure className="relative w-full aspect-[16/10] md:aspect-[16/9] bg-[var(--bg-subtle)] overflow-hidden rounded-xs group">
              <Image
                src={data.imageUrl}
                alt={data.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </figure>
          </div>

          {/* Text Feature Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <Badge variant="aubergine">{data.category}</Badge>
              <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-[var(--fg-aubergine)] font-normal leading-tight">
                <Link
                  href={data.href}
                  className="hover:text-[var(--accent-aubergine)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
                >
                  {data.title}
                </Link>
              </h3>
            </div>

            <BodyText size="base" className="text-[var(--fg-muted)] leading-relaxed">
              {data.excerpt}
            </BodyText>

            {/* Author Byline & Read Action */}
            <div className="pt-4 border-t border-[var(--border-neutral)] flex items-center justify-between">
              <div className="text-xs font-sans text-[var(--fg-muted)] space-x-2">
                <span className="font-medium text-[var(--fg-aubergine)]">By {data.author}</span>
                <span>•</span>
                <Caption>{data.readingTimeMinutes} min read</Caption>
              </div>

              <Link
                href={data.href}
                className="text-xs uppercase tracking-widest font-sans font-medium text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-0.5 transition-colors"
              >
                Read Story →
              </Link>
            </div>
          </div>
        </article>
      </Container>
    </Section>
  );
}
