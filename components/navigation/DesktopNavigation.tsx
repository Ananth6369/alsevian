import React from "react";
import { NavigationLink } from "./NavigationLink";
import { MAIN_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DesktopNavigationProps {
  className?: string;
}

export function DesktopNavigation({ className }: DesktopNavigationProps) {
  return (
    <nav
      aria-label="Main Navigation"
      className={cn("hidden md:flex items-center space-x-8 lg:space-x-10", className)}
    >
      {MAIN_NAVIGATION.map((item) => (
        <NavigationLink key={item.href} href={item.href}>
          {item.label}
        </NavigationLink>
      ))}
    </nav>
  );
}
