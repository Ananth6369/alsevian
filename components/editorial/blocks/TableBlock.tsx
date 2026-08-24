import React from "react";
import { cn } from "@/lib/utils";

interface TableBlockProps {
  headers: string[];
  rows: string[][];
  className?: string;
}

export function TableBlock({ headers, rows, className }: TableBlockProps) {
  return (
    <div className={cn("w-full my-8 overflow-x-auto border border-[var(--border-neutral)] rounded-xs bg-[var(--bg-white)] shadow-2xs", className)}>
      <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
        <thead className="bg-[var(--bg-subtle)] border-b border-[var(--border-neutral)] text-[var(--fg-aubergine)]">
          <tr>
            {headers.map((header, idx) => (
              <th
                key={idx}
                className="px-4 py-3.5 font-serif font-semibold tracking-wide uppercase text-[11px]"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-neutral)]/60 text-[var(--fg-charcoal)]">
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className="hover:bg-[var(--bg-subtle)]/40 transition-colors"
            >
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="px-4 py-3.5 leading-relaxed">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
