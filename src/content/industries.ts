import type { Industry } from "@/types";
import { industryImages } from "@/content/images";

export const industries: Industry[] = [
  {
    slug: "chemicals",
    name: "Chemicals",
    need: "Containers that hold aggressive liquids without leaking, swelling or cracking in transit.",
    intro:
      "Chemical makers need packs that stay sealed from filling line to customer. Polyene jerry cans and PolyLring barrels are blow moulded in one piece from HDPE, so there are no welded seams to fail.",
    icon: "barrel",
  },
  {
    slug: "dyes-pigments-paints",
    name: "Dyes, Pigments & Paints",
    need: "Strong, stackable packs for heavy liquids and pastes.",
    intro:
      "Paint and pigment products are dense and often stored for long periods. Stackable jerry cans and L-ring barrels save floor space and handle the weight.",
    icon: "jerrycan-stack",
  },
  {
    slug: "pesticides-agrochemicals",
    name: "Pesticides & Agrochemicals",
    need: "Sealed packs that farmers can carry and pour safely.",
    intro:
      "Agrochemicals move from plant to dealer to farm. Stackable cans with the Poly Dispenser cap make the last step, pouring, easier and cleaner.",
    icon: "jerrycan",
  },
  {
    slug: "petroleum-oils-greases",
    name: "Petroleum, Oils & Greases",
    need: "Packs that resist oils and keep their shape on the shelf.",
    intro:
      "From 1 L lube cans to 210 L barrels, Polyene supplies HDPE packs for lubricants, engine oils and greases.",
    icon: "jerrycan-rect",
  },
  {
    slug: "food-edible-oils",
    name: "Food & Edible Oils",
    need: "Clean containers for oils, pickles, jams and pastes.",
    intro:
      "Rectangular cans for edible oil and wide-mouth containers for thick foods. Food-grade options to be confirmed per product.",
    icon: "widemouth",
  },
  {
    slug: "medical-hospitals",
    name: "Medical & Hospitals",
    need: "Puncture-resistant collectors for needles and bio-medical sharps.",
    intro:
      "Polysharps collectors are used by hospitals and clinics, including Madras Medical Mission and Sankara Nethralaya, to dispose of sharps safely.",
    icon: "sharps",
  },
  {
    slug: "construction-infrastructure",
    name: "Construction & Infrastructure",
    need: "A safe, clean way to move debris down from upper floors.",
    intro:
      "The Polychute system is used by contractors such as L&T Construction, Tata Projects and Shapoorji Pallonji on building sites across India.",
    icon: "chute",
  },
  {
    slug: "water-marine",
    name: "Water & Marine",
    need: "Water storage and floating structures that withstand sun and water.",
    intro:
      "Water barrels for storage, and Polyfloat cubes for jetties, walkways and platforms on rivers, lakes and harbours.",
    icon: "float",
    toConfirm: true,
  },
];

for (const ind of industries) ind.image = industryImages[ind.slug];
