import React from "react";
import Link from "next/link";
import { CommercialProduct } from "@/lib/commerce/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { BodyText } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface ProductDiscoveryCardProps {
  product: CommercialProduct;
  className?: string;
}

export function ProductDiscoveryCard({ product, className }: ProductDiscoveryCardProps) {
  const mainImage = product.images[0] || {
    src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
    alt: product.name,
  };

  const brandSlug = product.brandSlug || product.brandId.replace("brand-", "");

  return (
    <Surface
      variant="white"
      className={cn(
        "p-6 border border-[var(--border-neutral)] rounded-xs space-y-4 shadow-2xs hover:border-[var(--accent-aubergine)] transition-all duration-200 flex flex-col justify-between h-full",
        className
      )}
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Badge variant="champagne">{product.subcategory}</Badge>
          {product.referenceNumber && (
            <span className="font-mono text-[11px] text-[var(--fg-muted)]">
              Ref. {product.referenceNumber}
            </span>
          )}
        </div>

        <EditorialImage
          image={{
            src: mainImage.src,
            alt: mainImage.alt,
            aspectRatio: "16/9",
          }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />

        <h4 className="font-serif font-medium text-xl text-[var(--fg-aubergine)] leading-tight">
          {product.name}
        </h4>

        <BodyText size="sm" className="text-[var(--fg-muted)] line-clamp-2">
          {product.description}
        </BodyText>
      </div>

      <div className="pt-4 border-t border-[var(--border-neutral)]/60 flex items-center justify-between text-xs font-sans">
        <span className="text-[var(--fg-muted)] font-mono uppercase">
          {product.markets.join(" • ")}
        </span>
        <Link
          href={`/watches/${brandSlug}/${product.slug}`}
          className="text-[var(--accent-aubergine)] font-semibold hover:translate-x-1 transition-transform"
        >
          View Specs & Availability →
        </Link>
      </div>
    </Surface>
  );
}
