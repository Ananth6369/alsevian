import React from "react";
import Link from "next/link";
import Image from "next/image";
import { WatchComparison } from "@/lib/data/comparison-types";
import { Watch, Brand } from "@/lib/data/types";
import { DisplayHeading, EditorialSubhead } from "@/components/ui/Typography";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/editorial/Breadcrumbs";
import { Surface } from "@/components/ui/Surface";
import { cn } from "@/lib/utils";

interface ComparisonHeroProps {
  comparison: WatchComparison;
  watchA: Watch;
  watchB: Watch;
  brandA?: Brand;
  brandB?: Brand;
  className?: string;
}

export function ComparisonHero({
  comparison,
  watchA,
  watchB,
  brandA,
  brandB,
  className,
}: ComparisonHeroProps) {
  const breadcrumbs = [
    { label: "Comparisons", href: "/comparisons" },
    { label: `${watchA.reference} vs ${watchB.reference}`, href: `/comparisons/${comparison.slug}` },
  ];

  return (
    <header className={cn("space-y-8", className)}>
      <Breadcrumbs items={breadcrumbs} />

      <div className="space-y-4 max-w-3xl">
        <Badge variant="champagne">SIDE-BY-SIDE ANALYTICAL COMPARISON</Badge>
        <DisplayHeading size="xl" as="h1" className="text-[var(--fg-aubergine)] leading-tight">
          {comparison.title}
        </DisplayHeading>
        <EditorialSubhead>{comparison.description}</EditorialSubhead>
      </div>

      {/* Side-by-Side Watch Showcase */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
        {/* Watch A Showcase */}
        <Surface variant="white" className="p-6 border border-[var(--border-neutral)] space-y-4 rounded-xs">
          <div className="flex items-center justify-between">
            <Badge variant="aubergine">{brandA?.name || watchA.brandId}</Badge>
            <span className="font-mono text-xs text-[var(--accent-aubergine)] font-medium">
              Ref. {watchA.reference}
            </span>
          </div>

          <Link href={`/watches/${watchA.slug}`} className="group block space-y-3 focus:outline-none">
            {watchA.images[0] && (
              <figure className="relative w-full aspect-[16/10] bg-[var(--bg-subtle)] overflow-hidden rounded-xs">
                <Image
                  src={watchA.images[0].src}
                  alt={watchA.images[0].alt}
                  fill
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </figure>
            )}
            <h3 className="font-serif text-xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors">
              {watchA.name}
            </h3>
          </Link>
        </Surface>

        {/* Watch B Showcase */}
        <Surface variant="white" className="p-6 border border-[var(--border-neutral)] space-y-4 rounded-xs">
          <div className="flex items-center justify-between">
            <Badge variant="aubergine">{brandB?.name || watchB.brandId}</Badge>
            <span className="font-mono text-xs text-[var(--accent-aubergine)] font-medium">
              Ref. {watchB.reference}
            </span>
          </div>

          <Link href={`/watches/${watchB.slug}`} className="group block space-y-3 focus:outline-none">
            {watchB.images[0] && (
              <figure className="relative w-full aspect-[16/10] bg-[var(--bg-subtle)] overflow-hidden rounded-xs">
                <Image
                  src={watchB.images[0].src}
                  alt={watchB.images[0].alt}
                  fill
                  priority={true}
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                />
              </figure>
            )}
            <h3 className="font-serif text-xl text-[var(--fg-aubergine)] font-medium group-hover:text-[var(--accent-aubergine)] transition-colors">
              {watchB.name}
            </h3>
          </Link>
        </Surface>
      </div>
    </header>
  );
}
