import React from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { MainContent } from "./MainContent";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  mainWidthConstraint?: "narrow" | "standard" | "wide" | "full" | "none";
  className?: string;
}

/**
 * Global Website Application Shell for Alsevian.
 * Enforces the permanent <SiteHeader>, <MainContent>, and <SiteFooter> structure.
 */
export function AppShell({
  children,
  mainWidthConstraint = "none",
  className,
}: AppShellProps) {
  return (
    <div className={cn("min-h-screen flex flex-col bg-[var(--bg-ivory)]", className)}>
      {/* Permanent Global Editorial Header */}
      <SiteHeader />

      {/* Semantic Main Content Wrapper */}
      <MainContent widthConstraint={mainWidthConstraint}>{children}</MainContent>

      {/* Permanent Global Editorial Footer */}
      <SiteFooter />
    </div>
  );
}
