import React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  as?: React.ElementType;
  size?: "narrow" | "default" | "wide" | "full";
  children: React.ReactNode;
  className?: string;
}

/**
 * Responsive Container Component
 * Enforces fluid spacing and content width locks across 5 target breakpoints (375, 768, 1024, 1440, 1920).
 */
export function Container({
  as: Component = "div",
  size = "default",
  children,
  className,
  ...props
}: ContainerProps) {
  const maxWidthClasses = {
    narrow: "max-w-4xl", // Editorial single-column articles / research (approx 896px)
    default: "max-w-6xl", // Standard editorial grid (approx 1152px)
    wide: "max-w-7xl", // Feature layouts & gallery grids (approx 1280px - 1440px target)
    full: "max-w-[1920px]", // Large desktop full layout
  };

  return (
    <Component
      className={cn(
        "w-full mx-auto px-4 sm:px-6 md:px-8 lg:px-12",
        maxWidthClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
