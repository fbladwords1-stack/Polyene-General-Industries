/** Which website pages show an item. The first one is where its content matters most. Used for the "View on website" links. */
export interface View { label: string; path: string }
type Item = Record<string, unknown>;

const home = { label: "Home page", path: "/" };
const about = { label: "About page", path: "/about/" };
const MAIN: Record<string, View[]> = {
  home: [home], about: [about], "about-inner": [{ label: "Company profile", path: "/about/company-profile/" }, { label: "Infrastructure", path: "/about/infrastructure/" }],
  products: [{ label: "All products", path: "/products/" }], industries: [{ label: "Industries", path: "/industries/" }], resources: [{ label: "Resources", path: "/resources/" }],
  news: [{ label: "News and events", path: "/resources/news-events/" }], contact: [{ label: "Contact", path: "/contact/" }], quote: [{ label: "Request a Quote", path: "/request-a-quote/" }],
  talk: [home, about, { label: "All products", path: "/products/" }],
};

export function viewsFor(key: string, i: Item = {}): View[] {
  switch (key) {
    case "site": return MAIN[String(i.slug)] ?? [home];
    case "products": return i.slug
      ? [{ label: "Product page", path: `/products/${i.line}/${i.slug}/` }, { label: "Category page", path: `/products/${i.line}/` }]
      : [{ label: "All products", path: "/products/" }, home];
    case "lines": return i.slug ? [{ label: "Category page", path: `/products/${i.slug}/` }, { label: "All products", path: "/products/" }, home] : [{ label: "All products", path: "/products/" }, home];
    case "industries": return [...(i.slug ? [{ label: "Industry page", path: `/industries/${i.slug}/` }] : []), { label: "All industries", path: "/industries/" }, home];
    case "news": return [...(i.slug ? [{ label: "News page", path: `/resources/news-events/${i.slug}/` }] : []), { label: "News and events", path: "/resources/news-events/" }, { label: "Resources", path: "/resources/" }];
    case "pages": return i.slug ? [{ label: "This page", path: `/${i.section}/${i.slug}/` }, ...(i.section === "about" ? [about] : [])] : [{ label: "Company profile", path: "/about/company-profile/" }];
    case "legal": return [{ label: "This page", path: `/${i.slug ?? "privacy-policy"}/` }];
    case "milestones": return [{ label: "Our legacy", path: "/about/our-legacy/" }, about];
    case "awards": return [{ label: "Awards page", path: "/about/awards-memberships/" }, about];
    case "clients": return [{ label: "Clients page", path: "/about/clients-testimonials/" }, about];
    case "faqs": return [{ label: "FAQs", path: "/resources/faqs/" }];
    case "downloads": {
      const v = [{ label: "Datasheets", path: "/resources/product-datasheets/" }, { label: "Brochure", path: "/resources/brochure-catalogue/" }, { label: "Guides", path: "/resources/installation-guides/" }];
      const first = i.type === "brochure" ? 1 : i.type === "guide" ? 2 : 0;
      return i.type ? [v[first]] : v;
    }
    default: return [{ label: "Contact", path: "/contact/" }, { label: "Home page, footer", path: "/" }];
  }
}
