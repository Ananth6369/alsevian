import React from "react";
import { LuxuryCategoryStatus } from "@/lib/categories/types";
import { Badge } from "@/components/ui/Badge";

interface CategoryStatusBadgeProps {
  status: LuxuryCategoryStatus;
  className?: string;
}

export function CategoryStatusBadge({ status, className }: CategoryStatusBadgeProps) {
  if (status === "active") {
    return (
      <Badge variant="champagne" className={className}>
        EXPLORE NOW
      </Badge>
    );
  }

  return (
    <Badge variant="aubergine" className={className}>
      COMING SOON
    </Badge>
  );
}
