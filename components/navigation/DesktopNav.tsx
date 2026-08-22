import React from "react";
import Link from "next/link";
import { NavItem } from "@/types";
import { MAIN_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface DesktopNavProps {
  items?: NavItem[];
  currentPath?: string;
  className?: string;
}

export function DesktopNav({
  items = MAIN_NAVIGATION,
  currentPath = "/",
  className,
}: DesktopNavProps) {
  return (
    <nav
      aria-label="Main Navigation"
      className={cn("hidden md:flex items-center space-x-8 lg:space-x-10", className)}
    >
      {items.map((item) => {
        const isActive = currentPath === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "relative text-xs tracking-widest uppercase font-sans font-medium transition-colors duration-200 py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-aubergine)]",
              isActive
                ? "text-[var(--fg-aubergine)] font-semibold"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-aubergine)]"
            )}
          >
            {item.label}
            {isActive && (
              <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[var(--accent-aubergine)]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
