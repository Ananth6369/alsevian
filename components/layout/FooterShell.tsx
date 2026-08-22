import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { FOOTER_NAVIGATION, SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface FooterShellProps {
  className?: string;
}

export function FooterShell({ className }: FooterShellProps) {
  return (
    <footer
      className={cn(
        "bg-[var(--bg-aubergine-dark)] text-[var(--fg-on-dark)] pt-16 pb-12 mt-auto border-t border-[var(--border-dark)]",
        className
      )}
    >
      <Container size="wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Manifesto Column */}
          <div className="lg:col-span-2 space-y-4">
            <span className="font-serif text-2xl tracking-[0.2em] font-semibold text-white block">
              ALSEVIAN
            </span>
            <p className="text-sm font-sans text-[var(--fg-muted)] leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent-champagne)] font-medium block">
                Independent Editorial Authority
              </span>
            </div>
          </div>

          {/* Editorial Columns */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)] mb-4">
              Editorial Guides
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.editorial.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-300 hover:text-white transition-colors font-sans"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)] mb-4">
              Watch Brands
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.brands.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-300 hover:text-white transition-colors font-sans"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)] mb-4">
              Publication Standards
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_NAVIGATION.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-300 hover:text-white transition-colors font-sans"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Divider variant="dark" className="my-10" />

        {/* Copyright & Disclosure Compliance Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between text-xs text-[var(--fg-muted)] space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Alsevian Editorial Media. All rights reserved.</p>
          <div className="flex space-x-6">
            {FOOTER_NAVIGATION.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-neutral-200 transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
