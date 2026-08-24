import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Watch, Brand } from "@/lib/data/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { Caption, BodyText } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface WatchCardProps {
  watch: Watch;
  brand?: Brand;
  className?: string;
}

export function WatchCard({ watch, brand, className }: WatchCardProps) {
  const primaryImage = watch.images[0];
  const brandName = brand?.name || watch.brandId.replace("brand-", "").toUpperCase();

  return (
    <Link
      href={`/watches/${watch.slug}`}
      className={cn(
        "group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs h-full",
        className
      )}
    >
      <Surface
        variant="white"
        className="h-full flex flex-col p-6 space-y-4 border border-[var(--border-neutral)] group-hover:border-[var(--accent-aubergine)] transition-all duration-200 group-hover:shadow-md"
      >
        {/* Thumbnail */}
        {primaryImage && (
          <figure className="relative w-full aspect-[16/10] bg-[var(--bg-subtle)] overflow-hidden rounded-xs">
            <Image
              src={primaryImage.src}
              alt={primaryImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </figure>
        )}

        {/* Brand & Reference Badge */}
        <div className="flex items-center justify-between pt-1">
          <Badge variant="champagne">{brandName}</Badge>
          <Caption className="font-mono text-[11px] text-[var(--accent-aubergine)]">
            Ref. {watch.reference}
          </Caption>
        </div>

        {/* Watch Name */}
        <h3 className="font-serif text-xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors leading-snug">
          {watch.name}
        </h3>

        {/* Quick Specs */}
        <div className="text-xs font-sans text-[var(--fg-muted)] space-y-1 mt-auto">
          {watch.case.diameterMm && (
            <p>Case Diameter: <span className="text-[var(--fg-charcoal)] font-medium">{watch.case.diameterMm}mm</span></p>
          )}
          {watch.case.crystal && (
            <p className="truncate">Crystal: <span className="text-[var(--fg-charcoal)] font-medium">{watch.case.crystal}</span></p>
          )}
        </div>

        {/* Action Link */}
        <div className="pt-3 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-xs text-[var(--fg-muted)] font-sans">
          <span>{watch.category}</span>
          <span className="text-[var(--accent-aubergine)] group-hover:translate-x-1 transition-transform">
            View Reference Profile →
          </span>
        </div>
      </Surface>
    </Link>
  );
}
