import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("flex flex-wrap items-center space-x-2 text-xs font-sans text-[var(--fg-muted)]", className)}
    >
      <Link
        href="/"
        className="hover:text-[var(--fg-aubergine)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
      >
        Home
      </Link>

      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <React.Fragment key={item.href}>
            <span className="text-[var(--border-neutral)]" aria-hidden="true">
              /
            </span>
            {isLast ? (
              <span
                className="font-medium text-[var(--fg-aubergine)] truncate max-w-[200px] sm:max-w-xs"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className="hover:text-[var(--fg-aubergine)] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-aubergine)] rounded-xs"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
