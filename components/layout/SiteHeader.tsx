"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DesktopNavigation } from "@/components/navigation/DesktopNavigation";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { MobileMenuButton } from "@/components/navigation/MobileMenuButton";
import { SearchTrigger } from "@/components/navigation/SearchTrigger";
import { SearchModalShell } from "@/components/search/SearchModalShell";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  className?: string;
}

export function SiteHeader({ className }: SiteHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full bg-[var(--bg-ivory)]/95 backdrop-blur-md border-b border-[var(--border-neutral)]/80 transition-all duration-200",
          className
        )}
      >
        <Container size="wide">
          <div className="flex items-center justify-between h-20 md:h-24">
            {/* LEFT: Alsevian Editorial Wordmark */}
            <Link
              href="/"
              className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs"
              aria-label="Alsevian home"
            >
              <span className="font-serif text-2xl md:text-3xl tracking-[0.18em] font-semibold text-[var(--fg-aubergine)] transition-colors group-hover:text-[var(--accent-aubergine)]">
                ALSEVIAN
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[var(--fg-muted)] font-sans font-light -mt-0.5">
                Horological Editorial
              </span>
            </Link>

            {/* CENTER: Desktop Navigation */}
            <DesktopNavigation />

            {/* RIGHT: Search Trigger & Mobile Toggle */}
            <div className="flex items-center space-x-2 md:space-x-3">
              <SearchTrigger onOpen={() => setIsSearchOpen(true)} />

              <MobileMenuButton
                isOpen={isMobileMenuOpen}
                onToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden"
              />
            </div>
          </div>
        </Container>
      </header>

      {/* Mobile Drawer Overlay */}
      <MobileNavigation
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Search Modal Overlay Shell */}
      <SearchModalShell
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
}
