import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DisplayHeading, EditorialSubhead, BodyText } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

interface LargeFeatureVisualProps {
  categoryLabel?: string;
  title?: string;
  description?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  imageCaption?: string;
  imageCredit?: string;
  reversed?: boolean;
  className?: string;
}

export function LargeFeatureVisual({
  categoryLabel = "EDITORIAL SPOTLIGHT",
  title = "The Architecture of High Horology & Artisan Craftsmanship",
  description = "A visual exploration examining mechanical movement layout, hand-finishing standards, and ergonomic case balance across independent manufactures.",
  href = "/editorial/the-mechanics-of-perpetual-calendars",
  imageSrc = "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1600&auto=format&fit=crop",
  imageAlt = "Intricate balance wheel and movement architecture of a mechanical timepiece",
  imageCaption = "Manufacture Calibre Movement Architecture",
  imageCredit = "Alsevian Horological Archives",
  reversed = false,
  className,
}: LargeFeatureVisualProps) {
  return (
    <section className={cn("py-16 md:py-24 border-y border-[var(--border-neutral)]/60 bg-[var(--bg-white)]", className)}>
      <Container size="wide">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Visual Column (60% Desktop) */}
          <div className={cn("lg:col-span-7", reversed && "lg:order-2")}>
            <EditorialImage
              image={{
                src: imageSrc,
                alt: imageAlt,
                caption: imageCaption,
                credit: imageCredit,
                aspectRatio: "16/9",
              }}
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
          </div>

          {/* Editorial Content Column (40% Desktop) */}
          <div className={cn("lg:col-span-5 space-y-6", reversed && "lg:order-1")}>
            <div className="space-y-3">
              <Badge variant="champagne">{categoryLabel}</Badge>
              <DisplayHeading size="lg" as="h2" className="text-[var(--fg-aubergine)] leading-tight">
                {title}
              </DisplayHeading>
            </div>

            <EditorialSubhead>{description}</EditorialSubhead>

            <BodyText size="sm" className="text-[var(--fg-muted)] leading-relaxed">
              Every detail in haute horology—from polished anglage bevels to perlage mainplates—communicates an unwavering commitment to mechanical perfection.
            </BodyText>

            <div className="pt-2">
              <Button variant="primary" size="md" href={href}>
                Read Visual Feature →
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
