import React from "react";
import { cn } from "@/lib/utils";

interface MobileMenuButtonProps {
  isOpen: boolean;
  onToggle: () => void;
  className?: string;
}

export function MobileMenuButton({ isOpen, onToggle, className }: MobileMenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isOpen}
      aria-controls="mobile-navigation-drawer"
      aria-label={isOpen ? "Close main navigation menu" : "Open main navigation menu"}
      className={cn(
        "inline-flex items-center justify-center p-3 text-[var(--fg-aubergine)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs min-w-[44px] min-h-[44px] transition-colors",
        className
      )}
    >
      <svg
        className="w-6 h-6 stroke-current transition-transform duration-200"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        {isOpen ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        )}
      </svg>
    </button>
  );
}
