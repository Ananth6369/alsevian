"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { searchLocalContent, SearchResultItem } from "@/lib/data/search";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface SearchModalShellProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchModalShell({ isOpen, onClose }: SearchModalShellProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);

  useEffect(() => {
    if (query.trim()) {
      setResults(searchLocalContent(query));
    } else {
      setResults([]);
    }
  }, [query]);

  // Global Cmd+K / Ctrl+K keyboard listener & Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      } else if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input on modal open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = "";
      setQuery("");
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Alsevian Watch Index"
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      {/* Modal Dialog Content */}
      <div
        className="w-full max-w-2xl bg-[var(--bg-white)] border border-[var(--border-neutral)] shadow-2xl rounded-xs overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-4 border-b border-[var(--border-neutral)] bg-[var(--bg-ivory)]">
          <svg
            className="w-5 h-5 text-[var(--fg-muted)] mr-3 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search watches (SRPD55), brands (Seiko), comparisons, or guides..."
            className="w-full bg-transparent font-sans text-base text-[var(--fg-charcoal)] placeholder-[var(--fg-subtle)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="ml-3 px-2 py-1 text-xs font-sans text-[var(--fg-muted)] hover:text-[var(--fg-aubergine)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
          >
            ESC
          </button>
        </div>

        {/* Search Results / Default Discovery State */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
          {query.trim() ? (
            results.length > 0 ? (
              <div className="divide-y divide-[var(--border-neutral)]/40">
                {results.map((res) => (
                  <Link
                    key={`${res.type}-${res.id}`}
                    href={res.url}
                    onClick={onClose}
                    className="block p-3 hover:bg-[var(--bg-subtle)] rounded-xs transition-colors group space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-serif font-medium text-base text-[var(--fg-aubergine)] group-hover:text-[var(--accent-aubergine)] transition-colors">
                        {res.title}
                      </span>
                      {res.badge && <Badge variant="champagne">{res.badge}</Badge>}
                    </div>
                    <p className="text-xs font-sans text-[var(--fg-muted)] line-clamp-1">
                      {res.description}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center space-y-2">
                <p className="font-serif text-base text-[var(--fg-aubergine)]">
                  No matching horological results found for "{query}"
                </p>
                <p className="text-xs text-[var(--fg-muted)] font-sans">
                  Try searching by reference (SRPD55), brand (Seiko), or category (Dive).
                </p>
              </div>
            )
          ) : (
            <div className="p-4 space-y-4">
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent-aubergine)] font-serif font-semibold">
                Quick Content Discovery Pathways
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs font-sans">
                <Link
                  href="/watches"
                  onClick={onClose}
                  className="p-3 bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-subtle)] border border-[var(--border-neutral)]/60 rounded-xs flex justify-between items-center text-[var(--fg-charcoal)]"
                >
                  <span>Luxury Watch Index</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/comparisons"
                  onClick={onClose}
                  className="p-3 bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-subtle)] border border-[var(--border-neutral)]/60 rounded-xs flex justify-between items-center text-[var(--fg-charcoal)]"
                >
                  <span>Analytical Comparisons</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/brands"
                  onClick={onClose}
                  className="p-3 bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-subtle)] border border-[var(--border-neutral)]/60 rounded-xs flex justify-between items-center text-[var(--fg-charcoal)]"
                >
                  <span>Manufacture Brands</span>
                  <span>→</span>
                </Link>
                <Link
                  href="/guides"
                  onClick={onClose}
                  className="p-3 bg-[var(--bg-subtle)]/70 hover:bg-[var(--bg-subtle)] border border-[var(--border-neutral)]/60 rounded-xs flex justify-between items-center text-[var(--fg-charcoal)]"
                >
                  <span>Watch Buying Guides</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
