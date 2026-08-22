import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  spacing?: "none" | "sm" | "md" | "lg" | "xl";
  children: React.ReactNode;
  className?: string;
}

export function Section({
  as: Component = "section",
  spacing = "md",
  children,
  className,
  ...props
}: SectionProps) {
  const spacingClasses = {
    none: "py-0",
    sm: "py-8 md:py-12",
    md: "py-12 md:py-16 lg:py-20",
    lg: "py-16 md:py-24 lg:py-32",
    xl: "py-24 md:py-36 lg:py-48",
  };

  return (
    <Component
      className={cn("w-full relative", spacingClasses[spacing], className)}
      {...props}
    >
      {children}
    </Component>
  );
}
