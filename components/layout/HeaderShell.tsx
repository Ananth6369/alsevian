import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "@/components/navigation/DesktopNav";
import { MobileNavShell } from "@/components/navigation/MobileNavShell";
import { cn } from "@/lib/utils";

interface HeaderShellProps {
  currentPath?: string;
  className?: string;
}

export function HeaderShell({ currentPath = "/", className }: HeaderShellProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full bg-[var(--bg-ivory)]/95 backdrop-blur-md border-b border-[var(--border-neutral)]/70 transition-all duration-200",
        className
      )}
    >
      <Container size="wide">
        <div className="flex items-center justify-between h-20 md:h-24">
          {/* Mobile Drawer Navigation */}
          <MobileNavShell />

          {/* Editorial Brand Logo */}
          <Link
            href="/"
            className="group flex flex-col items-center focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-aubergine)]"
            aria-label="Alsevian Home"
          >
            <span className="font-serif text-2xl md:text-3xl tracking-[0.18em] font-semibold text-[var(--fg-aubergine)] transition-colors group-hover:text-[var(--accent-aubergine)]">
              ALSEVIAN
            </span>
            <span className="text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-[var(--fg-muted)] font-sans font-light -mt-0.5">
              Horological Editorial
            </span>
          </Link>

          {/* Desktop Navigation */}
          <DesktopNav currentPath={currentPath} />

          {/* Restrained Search Trigger Slot */}
          <div className="flex items-center space-x-4">
            <button
              type="button"
              aria-label="Search Alsevian Watch Index"
              className="p-2.5 text-[var(--fg-muted)] hover:text-[var(--fg-aubergine)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-sm min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <svg
                className="w-5 h-5 stroke-current"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </button>
          </div>
        </div>
      </Container>
    </header>
  );
}
