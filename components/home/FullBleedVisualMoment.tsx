import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { cn } from "@/lib/utils";

interface FullBleedVisualMomentProps {
  categoryLabel?: string;
  title?: string;
  description?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
}

export function FullBleedVisualMoment({
  categoryLabel = "EDITORIAL DISCOVERY",
  title = "Where Precision Meets Proportion",
  description = "A reflective study on how proportion, materials, and mechanical restraint define authentic luxury across centuries.",
  href = "/editorial",
  imageSrc = "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1800&auto=format&fit=crop",
  imageAlt = "High resolution luxury timepiece dial and case finishing",
  className,
}: FullBleedVisualMomentProps) {
  return (
    <section className={cn("my-16 md:my-24 w-full bg-[var(--bg-subtle)]/50 py-12 border-y border-[var(--border-neutral)]", className)}>
      <Container size="wide">
        <div className="space-y-8">
          {/* Near Full-Width Editorial Visual */}
          <EditorialImage
            image={{
              src: imageSrc,
              alt: imageAlt,
              aspectRatio: "21/9",
            }}
            sizes="100vw"
            containerClassName="max-w-none"
          />

          {/* Under-Image Editorial Statement */}
          <div className="max-w-3xl mx-auto space-y-4 text-center">
            <Badge variant="aubergine">{categoryLabel}</Badge>
            <DisplayHeading size="lg" as="h2" className="text-[var(--fg-aubergine)]">
              {title}
            </DisplayHeading>
            <EditorialSubhead>{description}</EditorialSubhead>

            <div className="pt-2">
              <Link
                href={href}
                className="inline-block uppercase tracking-widest text-xs font-sans font-semibold text-[var(--accent-aubergine)] hover:text-[var(--accent-aubergine-hover)] border-b border-[var(--accent-champagne)] pb-1 transition-colors"
              >
                Explore Editorial Essays →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
