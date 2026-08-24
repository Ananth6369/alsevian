import React from "react";
import { CommercialProduct } from "@/lib/commerce/types";
import { ProductDiscoveryCard } from "./ProductDiscoveryCard";
import { cn } from "@/lib/utils";

interface ProductGridProps {
  products: CommercialProduct[];
  className?: string;
}

export function ProductGrid({ products, className }: ProductGridProps) {
  if (!products || products.length === 0) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 my-8",
        className
      )}
    >
      {products.map((product) => (
        <ProductDiscoveryCard key={product.id} product={product} />
      ))}
    </div>
  );
}
