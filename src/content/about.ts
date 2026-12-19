import type { ContentBlock } from "@/types";

/** Company Overview body. Full copy: [CLIENT TO PROVIDE: About Us content]. */
export const aboutOverview: ContentBlock[] = [
  {
    type: "text",
    heading: "Who we are",
    body: [
      "Polyene General Industries Private Limited is a plastics manufacturer based in the T.V.K. Industrial Estate, Guindy, Chennai. The company was founded in 1958 by the late M. Parthasarathy and is led today by Managing Director M. Narayan.",
      "Our core skill is extrusion blow moulding of HDPE: making hollow plastic products in one piece. That one process covers everything we make, from a 0.5 L can to the segments of a debris chute.",
    ],
  },
  {
    type: "facts",
    heading: "At a glance",
    items: [
      { label: "Founded", value: "1958, Chennai" },
      { label: "Core process", value: "Extrusion blow moulding of HDPE" },
      { label: "Machine range", value: "1 L to 1,000 L" },
      { label: "Product lines", value: "Jerry Cans, Barrels, Wide-Mouth Containers, Polysharps, Polychute System, Polyfloat, Closures" },
      { label: "Registrations", value: "Indian Institute of Packaging, EPR certificate. ISO expected in 2027" },
      { label: "Memberships", value: "AIPMA, AIEMA, PLEXCONCIL, TAPMA, SICCI" },
    ],
  },
];
