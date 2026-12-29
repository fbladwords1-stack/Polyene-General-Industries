import type { SiteSettings } from "@/types";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.polyene.in").replace(/\/$/, "");

/** Fallback settings. The CMS siteSettings document overrides these. */
export const siteSettings: SiteSettings = {
  name: "Polyene",
  legalName: "Polyene General Industries Private Limited",
  tagline: "HDPE blow moulding in Chennai since 1958",
  foundingYear: 1958,
  address: {
    street: "A-11 & A-12, T.V.K. Industrial Estate",
    locality: "Guindy",
    city: "Chennai",
    region: "Tamil Nadu",
    postalCode: "600032",
    country: "IN",
  },
  phone: "[CLIENT TO PROVIDE: phone]",
  email: "[CLIENT TO PROVIDE: email]",
  enquiryEmail: "[CLIENT TO PROVIDE: enquiry email]",
  indiamartUrl: "https://www.polychuteindia.com/",
  mapEmbedUrl:
    "https://www.google.com/maps?q=T.V.K.+Industrial+Estate,+Guindy,+Chennai+600032&output=embed",
  social: [],
  replyTime: "2 hours",
  capabilitiesEnabled: process.env.NEXT_PUBLIC_CAPABILITIES_ENABLED === "true",
};

export interface NavItem {
  label: string;
  href: string;
  hidden?: boolean;
}

export const mainNav: NavItem[] = [
  { label: "Products", href: "/products/" },
  { label: "Industries", href: "/industries/" },
  { label: "Capabilities", href: "/capabilities/", hidden: !siteSettings.capabilitiesEnabled },
  { label: "About Us", href: "/about/" },
  { label: "Resources", href: "/resources/" },
  { label: "Contact", href: "/contact/" },
];

export const aboutNav: NavItem[] = [
  { label: "Company Overview", href: "/about/" },
  { label: "Company Profile", href: "/about/company-profile/" },
  { label: "Our Legacy", href: "/about/our-legacy/" },
  { label: "Founders & People", href: "/about/founders-people/" },
  { label: "Endowment Lecture", href: "/about/endowment-lecture/" },
  { label: "Infrastructure", href: "/about/infrastructure/" },
  { label: "Quality & Certifications", href: "/about/quality-certifications/" },
  { label: "Clients & Testimonials", href: "/about/clients-testimonials/" },
  { label: "Awards & Memberships", href: "/about/awards-memberships/" },
  { label: "Sustainability & EPR", href: "/about/sustainability-epr/" },
  { label: "Registration & Directors", href: "/about/registration-directors/" },
  { label: "Corporate Video", href: "/about/corporate-video/" },
];

export const resourcesNav: NavItem[] = [
  { label: "Product Datasheets", href: "/resources/product-datasheets/" },
  { label: "Brochure & Catalogue", href: "/resources/brochure-catalogue/" },
  { label: "Installation Guides", href: "/resources/installation-guides/" },
  { label: "News & Events", href: "/resources/news-events/" },
  { label: "FAQs", href: "/resources/faqs/" },
];

export const legalNav: NavItem[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms of Use", href: "/terms-of-use/" },
  { label: "Sitemap", href: "/sitemap/" },
];

/** Name of a menu link inside the saved menu words: "/about/our-legacy/" is "our_legacy". */
export const menuKey = (href: string) => (href.split("/").filter(Boolean).at(-1) ?? "home").replace(/-/g, "_");

/** Revalidate cached CMS data at most once an hour; webhooks revalidate instantly. */
export const REVALIDATE_SECONDS = 3600;
