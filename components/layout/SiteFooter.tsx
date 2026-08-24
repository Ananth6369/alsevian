import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Divider } from "@/components/ui/Divider";
import { FOOTER_NAVIGATION } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface SiteFooterProps {
  className?: string;
}

export function SiteFooter({ className }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "bg-[var(--bg-aubergine-dark)] text-[var(--fg-on-dark)] pt-16 pb-12 mt-auto border-t border-[var(--border-dark)]",
        className
      )}
    >
      <Container size="wide">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Manifesto Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-block font-serif text-2xl md:text-3xl tracking-[0.2em] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)] rounded-xs"
              aria-label="Alsevian home"
            >
              ALSEVIAN
            </Link>
            <p className="text-sm font-sans text-neutral-300 leading-relaxed max-w-sm">
              Premium watch discovery, guides and comparisons. Dedicated to horological excellence and objective comparative analysis.
            </p>
            <div className="pt-2">
              <span className="text-[11px] uppercase tracking-widest text-[var(--accent-champagne)] font-medium block">
                Independent Editorial Authority
              </span>
            </div>
          </div>

          {/* Explore Column */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)] mb-4">
              Explore
            </h3>
            <ul className="space-y-3">
              {FOOTER_NAVIGATION.editorial.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-300 hover:text-white transition-colors font-sans py-1 inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-champagne)] rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h3 className="text-xs uppercase tracking-widest font-sans font-semibold text-[var(--accent-champagne)] mb-4">
              Information
            </h3>
            <ul className="space-y-3">
              {FOOTER_NAVIGATION.company.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-xs text-neutral-300 hover:text-white transition-colors font-sans py-1 inline-block focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-champagne)] rounded-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Divider variant="dark" className="my-10 opacity-40" />

        {/* Legal & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[var(--fg-muted)] space-y-4 sm:space-y-0">
          <p>© {currentYear} Alsevian. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {FOOTER_NAVIGATION.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-neutral-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[var(--accent-champagne)] rounded-xs"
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
