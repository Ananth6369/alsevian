import React from "react";
import { cn } from "@/lib/utils";

interface SearchTriggerProps {
  onOpen: () => void;
  className?: string;
}

export function SearchTrigger({ onOpen, className }: SearchTriggerProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label="Search Alsevian editorial watch index"
      className={cn(
        "inline-flex items-center space-x-2 px-3 py-2 text-xs font-sans text-[var(--fg-muted)] hover:text-[var(--fg-aubergine)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs transition-colors min-w-[44px] min-h-[44px]",
        className
      )}
    >
      <svg
        className="w-4 h-4 stroke-current"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>
      <span className="hidden sm:inline-block tracking-wider uppercase text-[11px] font-medium">
        Search
      </span>
      <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-mono text-[var(--fg-subtle)] bg-[var(--bg-subtle)] border border-[var(--border-neutral)] rounded-xs">
        ⌘K
      </kbd>
    </button>
  );
}
