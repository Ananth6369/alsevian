import React from "react";
import { CaseSpecification, Movement, Watch } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface WatchSpecificationsProps {
  watch: Watch;
  movement?: Movement;
  className?: string;
}

interface SpecRow {
  label: string;
  value?: string | number | null;
}

interface SpecSection {
  title: string;
  rows: SpecRow[];
}

export function WatchSpecifications({ watch, movement, className }: WatchSpecificationsProps) {
  const caseData: CaseSpecification = watch.case;

  const sections: SpecSection[] = [
    {
      title: "Case & Architecture",
      rows: [
        { label: "Case Material", value: caseData.material },
        { label: "Case Diameter", value: caseData.diameterMm ? `${caseData.diameterMm} mm` : null },
        { label: "Case Thickness", value: caseData.thicknessMm ? `${caseData.thicknessMm} mm` : null },
        { label: "Lug-to-Lug Distance", value: caseData.lugToLugMm ? `${caseData.lugToLugMm} mm` : null },
        { label: "Lug Width", value: caseData.lugWidthMm ? `${caseData.lugWidthMm} mm` : null },
        { label: "Case Shape", value: caseData.shape },
        { label: "Water Resistance", value: caseData.waterResistanceMeters ? `${caseData.waterResistanceMeters} meters` : null },
        { label: "Crystal", value: caseData.crystal },
        { label: "Caseback", value: caseData.caseback },
      ],
    },
    {
      title: "Movement & Calibre Mechanics",
      rows: [
        { label: "Movement Name", value: movement?.name || watch.movementId },
        { label: "Movement Type", value: movement?.type },
        { label: "Calibre Reference", value: movement?.calibre },
        { label: "Frequency", value: movement?.frequencyVph ? `${movement.frequencyVph.toLocaleString()} vph (${(movement.frequencyVph / 7200).toFixed(1)} Hz)` : null },
        { label: "Power Reserve", value: movement?.powerReserveHours ? `${movement.powerReserveHours} Hours` : null },
        { label: "Jewels Count", value: movement?.jewels ? `${movement.jewels} Jewels` : null },
        { label: "Complications", value: movement?.complications ? movement.complications.join(", ") : null },
      ],
    },
    {
      title: "Dial & Display",
      rows: [
        { label: "Dial Color", value: watch.dial.color },
        { label: "Hour Markers / Indices", value: watch.dial.indices },
        { label: "Hands Style", value: watch.dial.hands },
        { label: "Functions", value: watch.functions ? watch.functions.join(", ") : null },
      ],
    },
    {
      title: "Strap & Bracelet",
      rows: [
        { label: "Strap / Bracelet Material", value: watch.bracelet.material },
        { label: "Clasp Type", value: watch.bracelet.clasp },
        { label: "Strap Color", value: watch.bracelet.color },
      ],
    },
  ];

  return (
    <div className={cn("space-y-8 my-10", className)}>
      <h3 className="font-serif font-medium text-2xl text-[var(--fg-aubergine)] border-b border-[var(--border-neutral)] pb-3">
        Technical Specifications
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {sections.map((section) => {
          // Filter out rows without valid value
          const validRows = section.rows.filter(
            (r) => r.value !== undefined && r.value !== null && r.value !== ""
          );

          if (validRows.length === 0) return null;

          return (
            <div
              key={section.title}
              className="p-6 bg-[var(--bg-white)] border border-[var(--border-neutral)] rounded-xs shadow-2xs space-y-4"
            >
              <h4 className="font-serif font-medium text-lg text-[var(--accent-aubergine)] border-b border-[var(--border-neutral)]/60 pb-2">
                {section.title}
              </h4>

              <dl className="divide-y divide-[var(--border-neutral)]/40 text-xs font-sans">
                {validRows.map((row) => (
                  <div key={row.label} className="py-2.5 flex justify-between gap-4">
                    <dt className="text-[var(--fg-muted)] font-medium">{row.label}</dt>
                    <dd className="text-[var(--fg-charcoal)] text-right font-normal">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </div>
  );
}
