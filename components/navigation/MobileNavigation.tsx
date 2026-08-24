"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { NavigationLink } from "./NavigationLink";
import { MAIN_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  onOpenSearch,
}: MobileNavigationProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Lock background body scroll & trap focus / handle Escape key
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mobileNavItems = [
    ...MAIN_NAVIGATION,
    { label: "About Alsevian", href: "/about" },
  ];

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-ivory)] px-6 py-8 md:hidden overflow-y-auto animate-in fade-in slide-in-from-top-4 duration-200"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)] pb-6">
        <Link
          href="/"
          onClick={onClose}
          className="font-serif font-semibold text-xl tracking-[0.15em] text-[var(--fg-aubergine)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
        >
          ALSEVIAN
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="p-3 text-[var(--fg-charcoal)] hover:text-[var(--accent-aubergine)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Mobile Main Navigation" className="flex flex-col space-y-4 pt-8">
        {mobileNavItems.map((item) => (
          <NavigationLink
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="text-lg font-serif tracking-wide text-[var(--fg-aubergine)] hover:text-[var(--accent-champagne)] py-3 border-b border-[var(--border-neutral)]/40 capitalize min-h-[44px] flex items-center"
          >
            {item.label}
          </NavigationLink>
        ))}

        {/* Mobile Search Trigger Action */}
        {onOpenSearch && (
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex items-center justify-between w-full py-4 text-left font-serif text-lg text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)]/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] min-h-[44px]"
          >
            <span>Search Watch Index</span>
            <svg
              className="w-5 h-5 text-[var(--fg-muted)]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </button>
        )}
      </nav>

      {/* Mobile Drawer Footer */}
      <div className="mt-auto pt-8 border-t border-[var(--border-neutral)] text-xs text-[var(--fg-muted)] space-y-2">
        <p className="font-serif italic text-sm text-[var(--fg-aubergine)]">
          The Art & Intelligence of Luxury Horology
        </p>
        <p className="text-[10px] uppercase tracking-widest text-[var(--fg-subtle)]">
          Independent Editorial Publication
        </p>
      </div>
    </div>
  );
}
