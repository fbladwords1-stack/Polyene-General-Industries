import type { Award, Client, Milestone } from "@/types";
import { milestoneImages } from "@/content/images";

/** Legacy timeline. Source: brief and polychuteindia.com milestones page.
 *  Full text: [CLIENT TO PROVIDE: About Us and Legacy content]. */
export const milestones: Milestone[] = [
  {
    year: "1958",
    title: "Polyene is founded in Chennai",
    description:
      "The company starts with extrusion of LDPE blown film for bags and liners used to pack fertiliser, chemicals and tobacco.",
    art: "factory",
  },
  {
    year: "1960s",
    title: "Blow-moulded pots for carrying water",
    description:
      "Polyene adds an LDPE/HDPE pipe extrusion plant and introduces blow-moulded plastic pots for carrying water.",
    art: "widemouth",
  },
  {
    year: "1970s",
    title: "Private limited company, 1 L to 100 L",
    description:
      "Polyene becomes a private limited company and blow moulds containers from 1 L to 100 L. Drip irrigation systems follow later in the decade.",
    art: "jerrycan",
  },
  {
    year: "1980s",
    title: "All-plastic lavatory chutes for Indian Railways",
    description:
      "HDPE lavatory chutes replace metal chutes on Indian Railways coaches. Polyene also moulds 200 L to 240 L containers, including food-grade open barrels.",
    art: "barrel",
  },
  {
    year: "2005",
    title: "Plasticon Award",
    description: "Awarded for a solar-powered, energy-efficient floating pump system.",
    art: "float",
  },
  {
    year: "2006-07",
    title: "World Bank Development Marketplace finalist",
    description:
      "A floating arrangement for irrigation pump-sets is selected as a finalist at the World Bank Development Marketplace.",
    art: "float",
  },
  {
    year: "2014",
    title: "Plasticon Awards finalist",
    description: "Finalist for the \"Jal Vayu\" blowing method, an innovation in machinery and process.",
    art: "factory",
  },
  {
    year: "2018",
    title: "Plastic Award",
    description: "Recognised for innovative use of polymer in infrastructure.",
    art: "chute",
  },
  {
    year: "2023",
    title: "Poly Dispenser launched",
    description: "The Poly Dispenser pouring cap is launched at the Polyene Endowment Lecture.",
    art: "closure",
  },
];

export const awards: Award[] = [
  { year: "2005", title: "Plasticon Award", description: "Energy-efficient floating pump system powered by solar energy." },
  { year: "2006-07", title: "World Bank Development Marketplace, finalist", description: "Floating arrangement for irrigation pump-sets." },
  { year: "2007", title: "L-RAMP Award for Excellence", description: "Grassroots Innovator category." },
  { year: "2009", title: "Plasticon Awards", description: "Floating platform for open wells, and the Polychute debris system for high-rise buildings. [CLIENT TO CONFIRM]" },
  { year: "2012", title: "Plasticon Awards", description: "Innovation in infrastructure. The current site names both the Polychute debris evacuation system and the Polyfloat floating platform. [CLIENT TO CONFIRM]" },
  { year: "2014", title: "Plasticon Awards, finalist", description: "Innovative machinery and process: the \"Jal Vayu\" blowing method." },
  { year: "2018", title: "Plastic Award", description: "Innovative use of polymer in infrastructure." },
];

/** Memberships as listed on the current site. Full names: [CLIENT TO CONFIRM]. */
export const memberships: string[] = ["AIPMA", "AIEMA", "PLEXCONCIL", "TAPMA", "SICCI", "IIP"];
// Also: LEI, EPR, 3R certificate (L&T), IPI certifications and medals. Listed on the Awards & Memberships page.

export const clients: Client[] = [
  { name: "L&T Construction", sector: "Construction", order: 1 },
  { name: "Tata Projects", sector: "Construction", order: 2 },
  { name: "Shapoorji Pallonji", sector: "Construction", order: 3 },
  { name: "Ahluwalia Contracts", sector: "Construction", order: 4 },
  { name: "Madras Medical Mission", sector: "Healthcare", order: 5 },
  { name: "Sankara Nethralaya", sector: "Healthcare", order: 6 },
  { name: "Medical Research Foundation", sector: "Healthcare", order: 7 },
  { name: "JMC Projects (India)", sector: "Construction", order: 8 },
  { name: "ACC", sector: "Construction", order: 9 },
  { name: "URC", sector: "Construction", order: 10 },
  { name: "PS Group", sector: "Construction", order: 11 },
  { name: "MECPL", sector: "Construction", order: 12 },
  { name: "CICON", sector: "Construction", order: 13 },
];

for (const m of milestones) m.image = milestoneImages[m.year];
