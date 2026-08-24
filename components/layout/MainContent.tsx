import React from "react";
import { cn } from "@/lib/utils";

interface MainContentProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  widthConstraint?: "narrow" | "standard" | "wide" | "full" | "none";
  className?: string;
}

export function MainContent({
  children,
  widthConstraint = "none",
  className,
  ...props
}: MainContentProps) {
  const widthClasses = {
    narrow: "max-w-3xl mx-auto px-4 sm:px-6 md:px-8", // ~768px lock
    standard: "max-w-6xl mx-auto px-4 sm:px-6 md:px-8", // ~1152px lock
    wide: "max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12", // ~1440px lock
    full: "max-w-[1920px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12", // 1920px max desktop
    none: "w-full", // Allows children to define their own width containers
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className={cn(
        "flex-1 w-full overflow-x-hidden focus:outline-none",
        widthClasses[widthConstraint],
        className
      )}
      {...props}
    >
      {children}
    </main>
  );
}
