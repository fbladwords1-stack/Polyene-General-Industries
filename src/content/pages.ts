import type { ContentPage } from "@/types";

/** Inner pages for About, Capabilities and Resources, built from content blocks. */
export const contentPages: ContentPage[] = [
  /* ------------------------------ About ------------------------------ */
  {
    slug: "our-legacy",
    section: "about",
    kicker: "Our Legacy",
    title: "Moulding plastics in Chennai since 1958",
    intro:
      "More than 60 years of firsts: from blown film and water pots to railway chutes, floating pumps and debris chutes for India's tallest building sites.",
    blocks: [
      { type: "timeline" },
      {
        type: "placeholder",
        heading: "The full story",
        note: "[CLIENT TO PROVIDE: About Us and Legacy content, archive photos for each decade]",
      },
    ],
  },
  {
    slug: "founders-people",
    section: "about",
    kicker: "Founders & People",
    title: "The people behind Polyene",
    intro: "A family-run engineering company, led today by Managing Director M. Narayan.",
    blocks: [
      {
        type: "facts",
        heading: "Founder",
        items: [
          { label: "Name", value: "Late Mr M. Parthasarathy (1924 to 2014)" },
          { label: "Education", value: "B.E. (Mechanical), 1949" },
          { label: "Fellowships", value: "Fellow, Institution of Engineers (India), 1972. Fellow, Institute of Materials, London, 1977" },
          { label: "Recognition", value: "Lifetime Achievement Award, 2010" },
        ],
      },
      {
        type: "facts",
        heading: "Leadership",
        items: [{ label: "Managing Director", value: "Mr M. Narayan, Chairman, IPI Chennai Chapter" }],
      },
      { type: "placeholder", heading: "Biographies and photos", note: "[CLIENT TO PROVIDE: founder biography, leadership team, portraits]" },
    ],
  },
  {
    slug: "endowment-lecture",
    section: "about",
    kicker: "Endowment Lecture",
    title: "The Polyene Endowment Lecture",
    intro:
      "Held every year since 2015 in memory of founder M. Parthasarathy, with the Indian Plastics Institute. Speakers share work on polymers, processing and applications.",
    blocks: [
      {
        type: "list",
        heading: "Recent lectures",
        items: [
          "2025: Polyene Endowment Lecture",
          "2024: Includes a talk on plastic floats by Dr Srinivasan Chandrasekaran, IIT Madras",
          "2023: Launch of the Poly Dispenser by M. Narayan",
          "2021: Webinar on Founder's Day, 4 July",
          "2020: Webinar on Founder's Day, 4 July",
        ],
      },
      {
        type: "links",
        items: [{ label: "All news and events", href: "/resources/news-events/" }],
      },
      { type: "placeholder", note: "[CLIENT TO PROVIDE: lecture history, past speakers, photos]" },
    ],
  },
  {
    slug: "infrastructure",
    section: "about",
    kicker: "Infrastructure",
    title: "Factory and process",
    intro:
      "Polyene's plant in the T.V.K. Industrial Estate, Guindy, runs extrusion blow moulding machines for products from 1 L up to 1,000 L.",
    blocks: [
      {
        type: "list",
        heading: "Blow moulding capacity",
        columns: 2,
        items: [
          "Machines for 1 L to 5 L products",
          "Machines for 10 L to 30 L products",
          "Machines for 100 L to 200 L products",
          "A machine for products up to 1,000 L",
        ],
      },
      {
        type: "list",
        heading: "Power and facilities",
        columns: 2,
        items: [
          "500 kVA high-tension transformer",
          "250 kVA backup generator",
          "15 kWp solar PV installation",
          "Clean, dust-free packing and warehouse area",
          "Clear access for loading and unloading",
        ],
      },
      { type: "placeholder", heading: "Plant area", note: "[CLIENT TO CONFIRM: plant area. Current site shows both 16,298 sq ft and 30,000 sq ft]" },
    ],
  },
  {
    slug: "quality-certifications",
    section: "about",
    kicker: "Quality & Certifications",
    title: "Tested in-house, every batch",
    intro:
      "Quality checks run at every production stage, from resin to finished pack, with an in-house lab and test line.",
    blocks: [
      {
        type: "list",
        heading: "In-house tests",
        columns: 3,
        items: [
          "Leak detection",
          "Hydrostatic pressure",
          "Drop test",
          "Stacking load",
          "Wall thickness profile",
          "Impact test",
        ],
      },
      {
        type: "list",
        heading: "Lab equipment",
        columns: 2,
        items: [
          "Melt flow index tester",
          "Crystalline melting point analyser",
          "Carbon black content test",
          "Tensile testing machine",
          "Air oven and scientific balance",
          "Digital vernier, micrometer and laser thickness gauge",
        ],
      },
      {
        type: "list",
        heading: "Registrations",
        items: [
          "Certificate of Registration, Indian Institute of Packaging",
          "EPR certificate (Extended Producer Responsibility)",
        ],
      },
      { type: "placeholder", heading: "ISO certification", note: "ISO certification is in progress and expected in 2027." },
    ],
  },
  {
    slug: "clients-testimonials",
    section: "about",
    kicker: "Clients & Testimonials",
    title: "Trusted by builders and hospitals",
    intro:
      "Polyene supplies contractors, hospitals and manufacturers across India. These clients have agreed to be named.",
    blocks: [
      { type: "clients" },
      { type: "placeholder", heading: "Recommendation letters", note: "[CLIENT TO PROVIDE: logo files and scans of recommendation letters from the current testimonials page]" },
    ],
  },
  {
    slug: "awards-memberships",
    section: "about",
    kicker: "Awards & Memberships",
    title: "Recognised for innovation",
    intro: "Awards for work in agriculture, water and infrastructure, and active membership of India's plastics bodies.",
    blocks: [{ type: "awards" }],
  },
  {
    slug: "sustainability-epr",
    section: "about",
    kicker: "Sustainability & EPR",
    title: "Built to be reused",
    intro:
      "Polyene holds an EPR certificate and designs products for long service: Polychute systems move from site to site, and HDPE containers can be reused and recycled.",
    blocks: [
      {
        type: "list",
        heading: "What we do today",
        items: [
          "EPR certified under India's plastic waste management rules",
          "Reusable Polychute systems that move from one site to the next",
          "15 kWp solar PV installation at the plant",
        ],
      },
      { type: "placeholder", note: "[CLIENT TO PROVIDE: EPR details, recycling partners, reuse figures]" },
    ],
  },

  /* --------------------------- Capabilities --------------------------- */
  {
    slug: "product-design-development",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Product design & development",
    intro: "From a buyer's brief to a blow-moulded product.",
    blocks: [{ type: "placeholder", note: "[CLIENT TO PROVIDE: design team, tools and process]" }],
  },
  {
    slug: "testing-quality-lab",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Testing & quality lab",
    intro: "In-house testing for every product line.",
    blocks: [{ type: "placeholder", note: "[CLIENT TO PROVIDE: lab set-up, equipment and test standards]" }],
  },
  {
    slug: "pioneered-applications",
    section: "capabilities",
    kicker: "Capabilities",
    title: "Pioneered applications",
    intro: "Applications Polyene developed first. These are part of our history and are not current products.",
    blocks: [
      {
        type: "list",
        items: [
          "1980s: All-plastic HDPE lavatory chutes for Indian Railways, replacing metal chutes",
          "2005: Plastic floating PV pump, Plasticon Award",
          "2006-07: Floating arrangement for irrigation pump-sets, World Bank Development Marketplace finalist",
        ],
      },
    ],
  },

  /* ----------------------------- Resources ----------------------------- */
  {
    slug: "product-datasheets",
    section: "resources",
    kicker: "Resources",
    title: "Product datasheets",
    intro: "Technical datasheets for each product line, as PDF.",
    blocks: [{ type: "downloads", filter: "datasheet" }],
  },
  {
    slug: "brochure-catalogue",
    section: "resources",
    kicker: "Resources",
    title: "Brochure & catalogue",
    intro: "The Polyene corporate brochure and full product catalogue.",
    blocks: [{ type: "downloads", filter: "brochure" }],
  },
  {
    slug: "installation-guides",
    section: "resources",
    kicker: "Resources",
    title: "Installation guides",
    intro:
      "General guidance for Polychute and Polyfloat. Our team supports every installation on site.",
    blocks: [
      { type: "downloads", filter: "guide" },
      {
        type: "text",
        heading: "Site support",
        body: [
          "Polychute and Polyfloat systems are installed with guidance from the Polyene team. Contact us before installation to plan the work for your site.",
        ],
      },
    ],
  },
  {
    slug: "faqs",
    section: "resources",
    kicker: "Resources",
    title: "Frequently asked questions",
    intro: "Ordering, delivery, custom sizes and the Poly Dispenser.",
    blocks: [{ type: "faqs" }],
  },
];
