import React from "react";
import { Watch, Movement } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface WatchComparisonTableProps {
  watchA: Watch;
  watchB: Watch;
  movementA?: Movement;
  movementB?: Movement;
  className?: string;
}

interface SpecRow {
  label: string;
  valA?: string | number | null;
  valB?: string | number | null;
}

interface SpecGroup {
  title: string;
  rows: SpecRow[];
}

export function WatchComparisonTable({
  watchA,
  watchB,
  movementA,
  movementB,
  className,
}: WatchComparisonTableProps) {
  const groups: SpecGroup[] = [
    {
      title: "Case Architecture & Proportions",
      rows: [
        {
          label: "Case Diameter",
          valA: watchA.case.diameterMm ? `${watchA.case.diameterMm} mm` : null,
          valB: watchB.case.diameterMm ? `${watchB.case.diameterMm} mm` : null,
        },
        {
          label: "Case Thickness",
          valA: watchA.case.thicknessMm ? `${watchA.case.thicknessMm} mm` : null,
          valB: watchB.case.thicknessMm ? `${watchB.case.thicknessMm} mm` : null,
        },
        {
          label: "Lug-to-Lug Distance",
          valA: watchA.case.lugToLugMm ? `${watchA.case.lugToLugMm} mm` : null,
          valB: watchB.case.lugToLugMm ? `${watchB.case.lugToLugMm} mm` : null,
        },
        {
          label: "Lug Width",
          valA: watchA.case.lugWidthMm ? `${watchA.case.lugWidthMm} mm` : null,
          valB: watchB.case.lugWidthMm ? `${watchB.case.lugWidthMm} mm` : null,
        },
        { label: "Case Material", valA: watchA.case.material, valB: watchB.case.material },
        { label: "Crystal Type", valA: watchA.case.crystal, valB: watchB.case.crystal },
        {
          label: "Water Resistance",
          valA: watchA.case.waterResistanceMeters ? `${watchA.case.waterResistanceMeters} meters` : null,
          valB: watchB.case.waterResistanceMeters ? `${watchB.case.waterResistanceMeters} meters` : null,
        },
        { label: "Caseback", valA: watchA.case.caseback, valB: watchB.case.caseback },
      ],
    },
    {
      title: "Movement & Mechanics",
      rows: [
        { label: "Calibre Name", valA: movementA?.name || watchA.movementId, valB: movementB?.name || watchB.movementId },
        { label: "Movement Type", valA: movementA?.type, valB: movementB?.type },
        {
          label: "Frequency",
          valA: movementA?.frequencyVph ? `${movementA.frequencyVph.toLocaleString()} vph` : null,
          valB: movementB?.frequencyVph ? `${movementB.frequencyVph.toLocaleString()} vph` : null,
        },
        {
          label: "Power Reserve",
          valA: movementA?.powerReserveHours ? `${movementA.powerReserveHours} Hours` : null,
          valB: movementB?.powerReserveHours ? `${movementB.powerReserveHours} Hours` : null,
        },
        {
          label: "Jewels Count",
          valA: movementA?.jewels ? `${movementA.jewels} Jewels` : null,
          valB: movementB?.jewels ? `${movementB.jewels} Jewels` : null,
        },
      ],
    },
    {
      title: "Dial & Ergonomics",
      rows: [
        { label: "Dial Finish & Color", valA: watchA.dial.color, valB: watchB.dial.color },
        { label: "Indices & Markers", valA: watchA.dial.indices, valB: watchB.dial.indices },
        { label: "Bracelet Material", valA: watchA.bracelet.material, valB: watchB.bracelet.material },
        { label: "Clasp Mechanics", valA: watchA.bracelet.clasp, valB: watchB.bracelet.clasp },
      ],
    },
  ];

  return (
    <div className={cn("space-y-8 my-12", className)}>
      <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
        Specification Comparison Matrix
      </h3>

      <div className="overflow-x-auto border border-[var(--border-neutral)] rounded-xs bg-[var(--bg-white)] shadow-2xs">
        <table className="w-full text-left border-collapse text-xs md:text-sm font-sans">
          <thead className="bg-[var(--bg-subtle)] border-b border-[var(--border-neutral)] text-[var(--fg-aubergine)]">
            <tr>
              <th className="px-4 py-3.5 font-serif font-semibold tracking-wide uppercase text-[11px] w-1/3">
                Specification Parameter
              </th>
              <th className="px-4 py-3.5 font-serif font-semibold tracking-wide text-[var(--accent-aubergine)] w-1/3">
                {watchA.name} ({watchA.reference})
              </th>
              <th className="px-4 py-3.5 font-serif font-semibold tracking-wide text-[var(--accent-aubergine)] w-1/3 border-l border-[var(--border-neutral)]/60">
                {watchB.name} ({watchB.reference})
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-neutral)]/60 text-[var(--fg-charcoal)]">
            {groups.map((group) => {
              const validRows = group.rows.filter(
                (r) =>
                  (r.valA !== undefined && r.valA !== null && r.valA !== "") ||
                  (r.valB !== undefined && r.valB !== null && r.valB !== "")
              );

              if (validRows.length === 0) return null;

              return (
                <React.Fragment key={group.title}>
                  {/* Category Section Header Row */}
                  <tr className="bg-[var(--bg-subtle)]/50 font-serif font-semibold text-xs text-[var(--fg-aubergine)] uppercase tracking-wider">
                    <td colSpan={3} className="px-4 py-2.5 bg-[var(--bg-subtle)]/70">
                      {group.title}
                    </td>
                  </tr>

                  {/* Specification Detail Rows */}
                  {validRows.map((row) => (
                    <tr key={row.label} className="hover:bg-[var(--bg-subtle)]/30 transition-colors">
                      <td className="px-4 py-3 font-medium text-[var(--fg-muted)]">{row.label}</td>
                      <td className="px-4 py-3 font-normal">{row.valA || "—"}</td>
                      <td className="px-4 py-3 font-normal border-l border-[var(--border-neutral)]/60">
                        {row.valB || "—"}
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
