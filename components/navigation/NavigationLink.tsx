"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavigationLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  activeClassName?: string;
  onClick?: () => void;
}

export function NavigationLink({
  href,
  children,
  className,
  activeClassName,
  onClick,
}: NavigationLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center text-xs uppercase tracking-widest font-sans font-medium transition-colors duration-200 py-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-aubergine)] focus-visible:ring-offset-2 rounded-xs",
        isActive
          ? cn("text-[var(--fg-aubergine)] font-semibold", activeClassName)
          : "text-[var(--fg-muted)] hover:text-[var(--fg-aubergine)]",
        className
      )}
    >
      {children}
      {isActive && (
        <span
          className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[var(--accent-aubergine)]"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
