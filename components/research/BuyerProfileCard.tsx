import React from "react";
import { BuyerProfile } from "@/lib/research/types";
import { Surface } from "@/components/ui/Surface";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

interface BuyerProfileCardProps {
  profile: BuyerProfile;
  title?: string;
  className?: string;
}

export function BuyerProfileCard({
  profile,
  title = "Who Is This Guide For?",
  className,
}: BuyerProfileCardProps) {
  return (
    <Surface
      variant="ivory"
      className={cn(
        "p-6 md:p-8 my-8 border border-[var(--border-neutral)] rounded-xs space-y-4 max-w-3xl mx-auto font-sans text-xs",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-neutral)]/60 pb-3">
        <h3 className="font-serif font-semibold text-lg text-[var(--fg-aubergine)]">{title}</h3>
        <Badge variant="champagne" className="capitalize">
          {profile.targetAudience} Reader Profile
        </Badge>
      </div>

      <p className="text-[var(--fg-charcoal)] leading-relaxed text-sm">{profile.description}</p>

      {profile.keyConsiderations.length > 0 && (
        <div className="space-y-2 pt-2">
          <span className="text-[11px] font-serif uppercase tracking-widest text-[var(--accent-aubergine)] font-semibold block">
            Primary Decision Criteria Evaluated:
          </span>
          <ul className="space-y-1.5 pl-4 list-disc text-[var(--fg-muted)]">
            {profile.keyConsiderations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </Surface>
  );
}
