"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { NavItem } from "@/types";
import { MAIN_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface MobileNavShellProps {
  items?: NavItem[];
}

export function MobileNavShell({ items = MAIN_NAVIGATION }: MobileNavShellProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent background body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      {/* Accessible Menu Trigger Button (Min 44px touch target) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close Navigation Menu" : "Open Navigation Menu"}
        className="inline-flex items-center justify-center p-3 text-[var(--fg-aubergine)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] min-w-[44px] min-h-[44px]"
      >
        <svg
          className="w-6 h-6 stroke-current"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          )}
        </svg>
      </button>

      {/* Mobile Drawer Backdrop & Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-ivory)] px-6 py-8 animate-in fade-in duration-200">
          <div className="flex items-center justify-between border-b border-[var(--border-neutral)] pb-6">
            <span className="font-serif font-semibold text-xl tracking-tight text-[var(--fg-aubergine)]">
              ALSEVIAN
            </span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close Menu"
              className="p-3 text-[var(--fg-charcoal)] hover:text-[var(--accent-aubergine)] min-w-[44px] min-h-[44px] flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-6 pt-10">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-serif tracking-wide text-[var(--fg-aubergine)] hover:text-[var(--accent-champagne)] transition-colors py-2 border-b border-[var(--border-neutral)]/40"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto pt-8 border-t border-[var(--border-neutral)] text-xs text-[var(--fg-muted)]">
            <p className="font-serif italic">The Art & Intelligence of Luxury Horology</p>
            <p className="mt-2 text-[10px] uppercase tracking-widest">© Alsevian Media</p>
          </div>
        </div>
      )}
    </div>
  );
}
