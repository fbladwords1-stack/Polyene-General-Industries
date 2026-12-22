import type { Product, SpecRow } from "@/types";

/**
 * Full details for each product, taken from the client's current site,
 * polychuteindia.com (December 2026). Merged into the catalogue in
 * products.ts. Values are copied as published; nothing here is invented.
 */

const madeInIndia: SpecRow = { label: "Country of origin", value: "Made in India" };
const brand = (value: string): SpecRow => ({ label: "Brand", value });

export interface ProductExtra {
  productCode?: string;
  priceINR?: number;
  priceUnit?: string;
  moq?: string;
  foodGrade?: boolean;
  colour?: string;
  material?: string;
  weight?: string;
  closureType?: string;
  dimensions?: string;
  rows?: SpecRow[];
  highlights?: string[];
  note?: string;
}

export const productExtras: Record<string, ProductExtra> = {
  /* Jerry cans */
  "0-5-l-jerry-can": {
    productCode: "PG25BM0.5RCNDISPCAP",
    priceINR: 54,
    priceUnit: "piece",
    closureType: "Dispenser cap",
    rows: [{ label: "Shape", value: "Rectangular" }, madeInIndia],
    highlights: ["Rectangular 500 ml can supplied with a dispenser cap."],
  },
  "1-l-rectangular-jerry-can": {
    productCode: "PG25BM1RCMW",
    foodGrade: true,
    material: "Plastic (HDPE)",
    rows: [
      { label: "Storage material", value: "Edible oil" },
      { label: "Compliance", value: "US FDA compliant, well within EU migration limits" },
      { label: "Handle", value: "Yes" },
      { label: "Recyclable", value: "Yes" },
      { label: "Condition", value: "New" },
      brand("Polyene"),
    ],
    highlights: ["Keeps edible oil fresh.", "US FDA compliant and well within EU migration limits.", "Built-in handle. Recyclable."],
    note: "",
  },
  "5-l-stackable": {
    productCode: "PG25BM5SJCNWHITECAP",
    foodGrade: true,
    material: "HMHDPE, food grade",
    weight: "180 g ± 2%",
    closureType: "Seal cap (white)",
    rows: [
      { label: "Grade", value: "HMHDPE food grade, USFDA and EURO migration standards" },
      { label: "Suitable for", value: "DM water" },
      { label: "Usage", value: "Storage" },
      { label: "Handle", value: "Yes" },
      { label: "Recyclable", value: "Yes" },
      { label: "Condition", value: "New" },
      brand("Polyene"),
    ],
    highlights: ["Stacks to save space in storage and transport.", "Food-grade HMHDPE to USFDA and EURO migration standards.", "Seal cap and built-in handle."],
  },
  "12-l-sitwell": {
    rows: [{ label: "Usage", value: "Chemical" }, brand("Polyene"), madeInIndia],
  },
  "20-l-cylindrical": {
    productCode: "PG25BM20RBCNREDCAP",
    priceINR: 210,
    priceUnit: "piece",
    colour: "White",
    closureType: "Red cap",
    rows: [{ label: "Usage", value: "Chemical" }, madeInIndia],
    note: "Matched to the 20 L can on the current site (model PG25BM20RBCNREDCAP). Client to confirm.",
  },
  "20-l-stackable": {
    priceINR: 360,
    priceUnit: "piece",
    colour: "Natural",
    material: "High density polyethylene (HDPE)",
    rows: [
      { label: "Price shown", value: "With Poly Dispenser cap" },
      { label: "Storage material", value: "Chemical" },
      { label: "Features", value: "Recyclable, durable, chemical resistant, sealed lid, impact resistant, UV resistant, tamper evident" },
      madeInIndia,
    ],
    highlights: ["Chemical, impact and UV resistant.", "Sealed, tamper-evident lid.", "Price shown includes the Poly Dispenser cap."],
    note: "Price is for the can with Poly Dispenser. Client to confirm price without PD.",
  },

  /* Barrels */
  "polylring-210-l": {
    material: "HMHDPE, three-layer",
    colour: "Blue",
    weight: "7.8 kg ± 0.1 kg",
    closureType: "Narrow mouth, inner seal bungs with outer dust caps",
    dimensions: "Height 930 mm ± 10 mm, diameter 590 mm",
    rows: [
      { label: "Wall thickness", value: "4 mm average" },
      { label: "Storage material", value: "Chemicals" },
      brand("PolyLring"),
      madeInIndia,
    ],
    highlights: ["Three-layer HMHDPE for safe chemical storage and transport.", "Inner seal bungs and outer dust caps.", "Double L-rings for handling and rolling."],
  },
  "polylring-220-l": {
    rows: [{ label: "Storage material", value: "Chemicals" }, madeInIndia],
    highlights: ["Three-layer HMHDPE with high mechanical strength.", "Inner seal bungs and outer dust caps.", "Double L-rings for handling and rolling."],
    note: "",
  },
  "polylring-235-l": {
    note: "The current site says the PolyLring water range starts from 235 L but lists 230 L barrels. Client to confirm the 235 L size.",
  },

  /* Polysharps */
  "1-l-sharps-collector": {
    rows: [{ label: "Common uses", value: "Bio-medical waste, sharps collection" }, { label: "Usage", value: "Hospital" }, brand("Polyene")],
    highlights: ["Three openings for one-handed disposal.", "For the safe disposal of bio-hazardous medical waste."],
  },
  "5-l-sharps-collector": {
    rows: [{ label: "Usage", value: "Clinical" }, { label: "Size", value: "5 litre" }, brand("Polyene")],
    highlights: ["Inert, break-resistant and puncture-resistant HDPE.", "Holds many types of medical sharps."],
    note: "",
  },
  "10-l-sharps-collector": {
    rows: [{ label: "Usage", value: "Clinical" }, { label: "Weight in kg", value: "0.9" }, brand("Polyene")],
    highlights: ["Two openings.", "For the safe disposal of bio-hazardous medical waste."],
  },
  "trocar-collector": {
    rows: [{ label: "Structure", value: "Open top" }, { label: "Pattern", value: "Plain" }, { label: "Usage", value: "Hospital" }, brand("Polysharps"), madeInIndia],
    highlights: ["Made for trocar sharps.", "Open top for long instruments."],
  },

  /* Polychute system */
  // Kept simple on purpose (Shreyas): no design details or dimensions, since they are easy to copy.
  polychute: {
    rows: [
      { label: "Chute type", value: "Debris" },
      { label: "Reuse", value: "Moves from one site to the next" },
      { label: "Installations", value: "2,000+" },
      brand("Polychute"),
      madeInIndia,
    ],
    highlights: ["A closed debris path for high-rise sites.", "Moves from one site to the next.", "Over 2,000 installations."],
  },
  polygreen: {
    rows: [
      { label: "Chute type", value: "Debris" },
      { label: "Reuse", value: "Moves from one site to the next" },
      madeInIndia,
    ],
    highlights: ["Made for low-rise buildings.", "Easy to install and move."],
  },

  /* Polyfloat */
  "polyfloat-cube": {
    rows: [
      { label: "Dock type", value: "Modular plastic dock" },
      { label: "Deck and float material", value: "HDPE" },
      { label: "Chemical resistance", value: "Resistant to acids, bases and sea water" },
      { label: "Temperature resistance", value: "Very high" },
      { label: "Applications", value: "Riverfronts, water sports, industrial jetties, marinas, resorts, inland waterways, houseboats, fishing harbours, naval and private jetties" },
      { label: "Award", value: "Plasticon Award 2012" },
      { label: "Testing", value: "Tested by IIT Madras for robustness and life as an offshore platform" },
      brand("Polyene"),
      madeInIndia,
    ],
    highlights: ["Plasticon Award 2012.", "Tested by IIT Madras as an offshore platform.", "69 × 69 cm cube with a form-dominant design."],
  },
  "imported-floating-pontoons": {
    rows: [
      { label: "Usage", value: "Pontoons, jetties, aquaculture, fish farms" },
      { label: "Chemical resistance", value: "Very high" },
      { label: "Temperature resistance", value: "Very high" },
      brand("Candock"),
      { label: "Origin", value: "Imported from Canada" },
    ],
    highlights: ["Imported from Canada.", "Limited stock."],
  },
};

/** Products on the current site that were missing from the catalogue. */
export const extraProducts: Omit<Product, "images" | "status" | "pdOption">[] = [
  {
    slug: "polylring-220-l-water",
    line: "barrels",
    name: "PolyLring 220 L Water Barrel",
    shortDescription: "A 220 L multi-layer double L-ring barrel for drinking water.",
    useCase: "Bulk storage of drinking water at homes, plants, sites and farms.",
    art: "barrel",
    capacityLitres: 220,
    specs: {
      capacity: "220 L",
      material: "Plastic, multi-layer",
      colour: "Blue",
      closureType: "Narrow mouth",
      weight: "8.2 kg ± 0.1 kg",
      dimensions: "Height 990 mm ± 5 mm",
      extra: [
        { label: "Ring", value: "Double L-ring" },
        { label: "Shape", value: "Cylindrical" },
        { label: "Wall thickness", value: "4 mm average" },
        { label: "Storage material", value: "Water" },
        madeInIndia,
      ],
    },
    priceINR: 1378,
    priceUnit: "piece",
    priceOnRequest: false,
    foodGrade: false,
    industries: ["water-marine", "construction-infrastructure"],
  },
  {
    slug: "polylring-230-l-water",
    line: "barrels",
    name: "PolyLring 230 L Water Barrel",
    shortDescription: "A 230 L multi-layer double L-ring barrel with lid, for water.",
    useCase: "Bulk storage of drinking water.",
    art: "barrel",
    capacityLitres: 230,
    specs: {
      capacity: "230 L",
      material: "Plastic, multi-layer",
      colour: "Blue",
      closureType: "Narrow mouth, with lid",
      weight: "9 kg ± 0.1 kg",
      dimensions: "Height 1600 mm ± 5 mm (as listed)",
      extra: [
        { label: "Ring", value: "Double L-ring" },
        { label: "Wall thickness", value: "4 mm average" },
        { label: "Storage material", value: "Water" },
        madeInIndia,
      ],
    },
    priceINR: 1415,
    priceUnit: "piece",
    moq: "3,000 pieces",
    priceOnRequest: false,
    foodGrade: false,
    industries: ["water-marine"],
    note: "Height of 1600 mm is as listed on the current site. Client to confirm.",
  },
  {
    slug: "polylring-230-l",
    line: "barrels",
    name: "PolyLring 230 L Chemical Barrel",
    shortDescription: "A 230 L three-layer HMHDPE double L-ring barrel for chemicals.",
    useCase: "Safe storage and transport of chemicals. Supplied with inner seal bungs and outer dust caps.",
    art: "barrel",
    capacityLitres: 230,
    specs: {
      capacity: "230 L",
      material: "HMHDPE, three-layer",
      colour: "Blue",
      closureType: "Narrow mouth, inner seal bungs with outer dust caps",
      weight: "9 kg ± 0.1 kg",
      dimensions: "Height 1600 mm ± 5 mm (as listed)",
      extra: [
        { label: "Ring", value: "Double L-ring" },
        { label: "Wall thickness", value: "4 mm average" },
        { label: "Storage material", value: "Chemicals" },
        madeInIndia,
      ],
    },
    priceINR: 1500,
    priceUnit: "piece",
    moq: "3,000 pieces",
    priceOnRequest: false,
    foodGrade: false,
    industries: ["chemicals", "dyes-pigments-paints"],
    note: "Height of 1600 mm is as listed on the current site. Client to confirm.",
  },
  {
    slug: "5-l-glass-sharps-container",
    line: "polysharps",
    name: "Polysharps 5 L Glass Sharps Container (Blue)",
    productCode: "PG25BM5SQCBE",
    shortDescription: "A blue 5 L square container for glass sharps, as per NABL standards.",
    useCase: "Used in hospitals to dispose of broken glass and glass sharps.",
    art: "sharps",
    capacityLitres: 5,
    specs: {
      capacity: "5 L",
      material: "HDPE",
      colour: "Blue",
      extra: [
        { label: "Container type", value: "Disposable" },
        { label: "Shape", value: "Square" },
        { label: "Size", value: "Medium" },
        { label: "Usage", value: "Hospital" },
        brand("Polyene"),
        madeInIndia,
      ],
    },
    priceINR: 102,
    priceUnit: "piece",
    priceOnRequest: false,
    foodGrade: false,
    industries: ["medical-hospitals"],
  },
  {
    slug: "10-l-glass-sharps-container",
    line: "polysharps",
    name: "Polysharps 10 L Glass Sharps Container (Blue)",
    productCode: "PG25BM12MBCBE",
    shortDescription: "A blue 10 L square container for glass sharps, as per NABL standards.",
    useCase: "Used in hospitals for larger volumes of broken glass and glass sharps.",
    art: "sharps",
    capacityLitres: 10,
    specs: {
      capacity: "10 L",
      material: "HDPE",
      colour: "Blue",
      extra: [
        { label: "Container type", value: "Disposable" },
        { label: "Shape", value: "Square" },
        { label: "Size", value: "Large" },
        { label: "Usage", value: "Hospital" },
        brand("Polyene"),
        madeInIndia,
      ],
    },
    priceINR: 316,
    priceUnit: "piece",
    priceOnRequest: false,
    foodGrade: false,
    industries: ["medical-hospitals"],
  },
];

/** Merge source-site details into a product. */
export function applyExtras(p: Product): Product {
  const x = productExtras[p.slug];
  if (!x) return p;
  const specs = { ...p.specs };
  if (x.colour) specs.colour = x.colour;
  if (x.material) specs.material = x.material;
  if (x.weight) specs.weight = x.weight;
  if (x.closureType) specs.closureType = x.closureType;
  if (x.dimensions) specs.dimensions = x.dimensions;
  if (x.rows) {
    const have = new Set((specs.extra ?? []).map((r) => r.label));
    specs.extra = [...(specs.extra ?? []), ...x.rows.filter((r) => !have.has(r.label))];
  }
  return {
    ...p,
    specs,
    productCode: x.productCode ?? p.productCode,
    priceINR: x.priceINR ?? p.priceINR,
    priceUnit: x.priceUnit ?? p.priceUnit,
    moq: x.moq ?? p.moq,
    priceOnRequest: x.priceINR ? false : p.priceOnRequest,
    foodGrade: x.foodGrade ?? p.foodGrade,
    highlights: x.highlights ?? p.highlights,
    note: x.note === "" ? undefined : (x.note ?? p.note),
  };
}
