import React from "react";
import { CommercialProduct, AffiliateOffer } from "@/lib/commerce/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { AffiliateDisclosureNotice } from "./AffiliateDisclosureNotice";
import { RetailerOptions } from "./RetailerOptions";
import { cn } from "@/lib/utils";

interface CommercialProductCardProps {
  product: CommercialProduct;
  offers: AffiliateOffer[];
  className?: string;
}

export function CommercialProductCard({
  product,
  offers,
  className,
}: CommercialProductCardProps) {
  const mainImage = product.images[0] || {
    src: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
    alt: product.name,
  };

  return (
    <Surface
      variant="white"
      className={cn(
        "p-6 md:p-8 border border-[var(--border-neutral)] rounded-xs space-y-6 max-w-3xl mx-auto shadow-2xs",
        className
      )}
    >
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <div className="w-full md:w-5/12">
          <EditorialImage
            image={{
              src: mainImage.src,
              alt: mainImage.alt,
              aspectRatio: "4/3",
            }}
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>

        <div className="w-full md:w-7/12 space-y-3 font-sans text-xs">
          <div className="flex items-center justify-between">
            <Badge variant="champagne">{product.subcategory}</Badge>
            {product.referenceNumber && (
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                Ref. {product.referenceNumber}
              </span>
            )}
          </div>

          <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)] leading-tight">
            {product.name}
          </h3>

          <p className="text-[var(--fg-muted)] leading-relaxed">{product.description}</p>

          <div className="pt-2 border-t border-[var(--border-neutral)]/60 grid grid-cols-2 gap-2 text-[11px]">
            {product.movement && (
              <div>
                <span className="text-[var(--fg-muted)] block">Movement:</span>
                <span className="font-medium text-[var(--fg-aubergine)] block">{product.movement}</span>
              </div>
            )}
            {product.caseSizeMm && (
              <div>
                <span className="text-[var(--fg-muted)] block">Case Size:</span>
                <span className="font-medium text-[var(--fg-aubergine)] block">{product.caseSizeMm}mm</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Retailer Availability Options */}
      <RetailerOptions offers={offers} productName={product.name} productId={product.id} />

      {/* Subtle Disclosure Notice */}
      <AffiliateDisclosureNotice />
    </Surface>
  );
}
