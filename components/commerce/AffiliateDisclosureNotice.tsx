import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AffiliateDisclosureNoticeProps {
  className?: string;
}

export function AffiliateDisclosureNotice({ className }: AffiliateDisclosureNoticeProps) {
  return (
    <div
      className={cn(
        "p-3 my-4 bg-[var(--bg-subtle)]/50 border border-[var(--border-neutral)]/60 rounded-xs text-[11px] font-sans text-[var(--fg-muted)] flex flex-wrap items-center justify-between gap-2",
        className
      )}
    >
      <span>
        Editorial Independence Note: Some outbound retailer links may earn Alsevian an affiliate commission at no additional cost to you.
      </span>
      <Link
        href="/affiliate-disclosure"
        className="text-[var(--accent-aubergine)] underline hover:text-[var(--accent-aubergine-hover)] font-medium"
      >
        Read Disclosure Policy →
      </Link>
    </div>
  );
}
