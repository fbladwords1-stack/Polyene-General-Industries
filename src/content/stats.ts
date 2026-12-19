import type { Stat } from "@/components/sections/StatsStrip";

/** Only facts from the brief or the current site. */
export function homeStats(lineCount: number): Stat[] {
  return [
    { value: 60, suffix: "+", unit: "YRS", label: "Of HDPE moulding in Chennai" },
    { value: lineCount, unit: "LINES", label: "Product families" },
    { value: 1000, unit: "L", label: "Largest blow moulding machine" },
    { value: 12, unit: "CITIES", label: "With Polychute projects" },
  ];
}
