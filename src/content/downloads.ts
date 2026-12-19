import type { Download } from "@/types";

/** Files are uploaded in the CMS. Until then each entry shows "coming soon". */
export const downloads: Download[] = [
  { title: "Jerry Cans datasheet", type: "datasheet", productLine: "jerry-cans" },
  { title: "Barrels datasheet", type: "datasheet", productLine: "barrels" },
  { title: "Wide-Mouth Containers datasheet", type: "datasheet", productLine: "wide-mouth-containers" },
  { title: "Polysharps datasheet", type: "datasheet", productLine: "polysharps" },
  { title: "Polychute System overview", type: "datasheet", productLine: "polychute-system" },
  { title: "Polyfloat datasheet", type: "datasheet", productLine: "polyfloat" },
  { title: "Poly Dispenser datasheet", type: "datasheet", productLine: "closures" },
  { title: "Polyene corporate brochure", type: "brochure" },
  { title: "Product catalogue", type: "brochure" },
  { title: "Polychute: general installation guidance", type: "guide", productLine: "polychute-system" },
  { title: "Polyfloat: general installation guidance", type: "guide", productLine: "polyfloat" },
];
