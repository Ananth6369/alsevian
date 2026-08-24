import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Brand, Collection, Watch } from "@/lib/data/types";
import { DisplayHeading, EditorialSubhead, Caption } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { cn } from "@/lib/utils";

interface WatchHeroProps {
  watch: Watch;
  brand?: Brand;
  collection?: Collection;
  className?: string;
}

export function WatchHero({ watch, brand, collection, className }: WatchHeroProps) {
  const primaryImage = watch.images[0];
  const breadcrumbs = [
    { label: "Luxury Watches", href: "/watches" },
    ...(brand ? [{ label: brand.name, href: `/brands/${brand.slug}` }] : []),
    ...(collection ? [{ label: collection.name, href: `/collections/${collection.slug}` }] : []),
    { label: watch.reference, href: `/watches/${watch.slug}` },
  ];

  return (
    <header className={cn("space-y-8", className)}>
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Watch Information Header Column */}
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            {brand && (
              <Link
                href={`/brands/${brand.slug}`}
                className="hover:opacity-85 transition-opacity"
              >
                <Badge variant="aubergine">{brand.name}</Badge>
              </Link>
            )}
            <Badge variant="champagne">Ref. {watch.reference}</Badge>
            <Caption className="font-mono text-xs text-[var(--accent-aubergine)]">
              {watch.dataConfidence === "verified" ? "Factually Verified" : "Editorially Verified"}
            </Caption>
          </div>

          <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)] leading-tight">
            {watch.name}
          </DisplayHeading>

          {watch.editorial?.introduction && (
            <EditorialSubhead>{watch.editorial.introduction}</EditorialSubhead>
          )}

          {/* MSRP Reference Badge (Non-Commercial Editorial Reference Only) */}
          {watch.priceReference && (
            <div className="p-4 bg-[var(--bg-subtle)] border border-[var(--border-neutral)] rounded-xs inline-block">
              <span className="text-[11px] uppercase tracking-widest text-[var(--fg-muted)] font-sans block mb-1">
                Editorial MSRP Reference ({watch.priceReference.asOf || "Current"})
              </span>
              <span className="font-mono text-lg font-semibold text-[var(--fg-aubergine)]">
                {watch.priceReference.currency} ${watch.priceReference.amount.toLocaleString()}
              </span>
            </div>
          )}
        </div>

        {/* Primary Watch Image */}
        {primaryImage && (
          <div className="lg:col-span-6">
            <figure className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] bg-[var(--bg-subtle)] border border-[var(--border-neutral)] overflow-hidden rounded-xs shadow-xs">
              <Image
                src={primaryImage.src}
                alt={primaryImage.alt}
                fill
                priority={true}
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
              {primaryImage.caption && (
                <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] font-sans text-white/90 drop-shadow-xs italic text-right">
                  {primaryImage.caption}
                </figcaption>
              )}
            </figure>
          </div>
        )}
      </div>
    </header>
  );
}
