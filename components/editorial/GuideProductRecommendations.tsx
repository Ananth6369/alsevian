import React from "react";
import { getProductBySlug, getOffersForProduct } from "@/lib/commerce/repository";
import { CommercialProductCard } from "@/components/commerce/CommercialProductCard";
import { DisplayHeading, BodyText, Label } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";

interface GuideProductRecommendationsProps {
  productIds: string[];
  className?: string;
}

export function GuideProductRecommendations({
  productIds,
  className,
}: GuideProductRecommendationsProps) {
  if (!productIds || productIds.length === 0) return null;

  return (
    <section className={cn("space-y-12 my-12", className)}>
      <div className="space-y-1 border-b border-[var(--border-neutral)] pb-4 max-w-3xl mx-auto">
        <Label>RECOMMENDED TIMEPIECES</Label>
        <DisplayHeading size="lg" as="h2">
          Detailed Product Evaluations & Reasoning
        </DisplayHeading>
      </div>

      <div className="space-y-12">
        {productIds.map((id) => {
          // Retrieve product from Phase 13 commercial layer
          const product = getProductBySlug(id) || null;
          if (!product) return null;

          const offers = getOffersForProduct(product.id, "GLOBAL");

          return (
            <div key={product.id} className="space-y-4">
              <CommercialProductCard product={product} offers={offers} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
