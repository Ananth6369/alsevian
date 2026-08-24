import React from "react";
import { ContentSource } from "@/lib/research/types";
import { cn } from "@/lib/utils";

interface SourceNoteProps {
  source: ContentSource;
  className?: string;
}

export function SourceNote({ source, className }: SourceNoteProps) {
  return (
    <div
      className={cn(
        "p-4 my-4 bg-[var(--bg-subtle)]/70 border border-[var(--border-neutral)]/80 rounded-xs text-xs font-sans text-[var(--fg-muted)] space-y-1",
        className
      )}
    >
      <div className="flex items-center justify-between font-serif text-[11px] uppercase tracking-wider text-[var(--accent-aubergine)]">
        <span>Verified Reference Source</span>
        {source.accessedAt && <span>Verified: {source.accessedAt}</span>}
      </div>

      <p className="font-medium text-[var(--fg-aubergine)]">{source.name}</p>
      <p className="text-[11px]">
        Publisher: {source.publisher} • Type: {source.sourceType.replace("-", " ")}
      </p>

      {source.url && (
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-[11px] text-[var(--accent-aubergine)] hover:underline pt-1"
        >
          View Documentation Source ↗
        </a>
      )}
    </div>
  );
}
