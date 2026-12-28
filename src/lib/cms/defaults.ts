import { downloads } from "@/content/downloads";
import { faqs } from "@/content/faqs";
import { industries } from "@/content/industries";
import { privacySections, termsSections } from "@/content/legal";
import { awards, clients, milestones } from "@/content/milestones";
import { contentImages, pageImages } from "@/content/images";
import { siteText, type SiteTextItem } from "@/content/site";
import { news } from "@/content/news";
import { contentPages } from "@/content/pages";
import { productLines, products } from "@/content/products";
import { siteSettings } from "@/lib/constants";
import type {
  Award, Client, ContentPage, Download, Faq, Industry, LegalPage, Milestone, NewsItem, Product, ProductLine, SiteSettings,
} from "@/types";

/** Every collection the admin can edit, with its type. */
export interface Collections {
  site: SiteTextItem[];
  products: Product[];
  lines: ProductLine[];
  industries: Industry[];
  news: NewsItem[];
  milestones: Milestone[];
  awards: Award[];
  clients: Client[];
  faqs: Faq[];
  downloads: Download[];
  pages: ContentPage[];
  legal: LegalPage[];
  settings: SiteSettings[];
}
export type CollectionKey = keyof Collections;

/** Starting content, used until a collection is first saved in the admin. */
export const defaults: Collections = {
  site: Object.values(siteText),
  products,
  lines: productLines,
  industries,
  news,
  milestones,
  awards,
  clients,
  faqs,
  downloads,
  pages: contentPages.map((p) => {
    const path = `/${p.section}/${p.slug}/`;
    const photo = (p.section === "resources" ? pageImages : contentImages)[path];
    return photo ? { photo, ...p } : p;
  }),
  legal: [
    { slug: "privacy-policy", title: "Privacy policy", sections: privacySections },
    { slug: "terms-of-use", title: "Terms of use", sections: termsSections },
  ],
  settings: [siteSettings],
};
