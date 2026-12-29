import { cache } from "react";
import { draftMode } from "next/headers";
import { cmsQuery } from "./client";
import * as q from "./queries";
import { defaults, type CollectionKey, type Collections } from "./defaults";
import { siteText, type SiteText } from "@/content/site";
import { polish } from "./polish";
import { getSavedContent } from "./store";
import { aboutNav, legalNav, mainNav, resourcesNav, menuKey, type NavItem } from "@/lib/constants";
import type {
  Award, Client, ContentPage, Download, Faq, Industry, LegalPage, Milestone, NewsItem, Product, ProductLine, SiteSettings,
} from "@/types";

/** Typed data access. Components never call the CMS directly. */

/** The team is looking at the website before publishing (see app/admin/preview). */
export const isPreview = cache(async (): Promise<boolean> => (await draftMode()).isEnabled);

/** Content saved in the admin, or the starting content in src/content. */
async function saved<K extends CollectionKey>(key: K): Promise<Collections[K]> {
  // Building the list of pages happens outside a visit, where there is no preview.
  const [all, preview] = await Promise.all([getSavedContent(), isPreview().catch(() => false)]);
  const settings = (all.settings as (SiteSettings & { pending?: SiteSettings })[] | undefined)?.[0];
  const reply = (preview ? settings?.pending?.replyTime : undefined) ?? settings?.replyTime ?? defaults.settings[0].replyTime;
  const items = ((all[key] as Collections[K] | undefined) ?? defaults[key]) as unknown as { hidden?: boolean; pending?: object }[];
  // Drafts, and changes saved for later, show in a preview only.
  const shown = items.filter((x) => preview || !x.hidden).map(({ pending, ...live }) => (preview && pending ? pending : live));
  // Contact details keep their notes: pages check for them and leave the line out.
  return (key === "settings" ? shown : polish(shown, reply)) as unknown as Collections[K];
}

async function fromCms<K extends CollectionKey>(query: string, key: K, tags: string[]): Promise<Collections[K]> {
  const result = await cmsQuery<Collections[K]>(query, {}, tags);
  return result?.length ? result : saved(key);
}

export const getProductLines = cache(async (): Promise<ProductLine[]> =>
  fromCms(q.productLinesQuery, "lines", ["productLine"]),
);

export const getProductLine = cache(async (slug: string) =>
  (await getProductLines()).find((l) => l.slug === slug) ?? null,
);

/** Products of a category that is a draft are not shown either. */
export const getProducts = cache(async (): Promise<Product[]> => {
  const [products, lines] = await Promise.all([fromCms(q.productsQuery, "products", ["product"]), getProductLines()]);
  const shown = new Set(lines.map((l) => l.slug));
  const preview = await isPreview().catch(() => false);
  return products.filter((p) => (preview || p.status !== "hidden") && shown.has(p.line));
});

export const getProductsByLine = cache(async (line: string) =>
  (await getProducts()).filter((p) => p.line === line),
);

export const getProduct = cache(async (line: string, slug: string) =>
  (await getProducts()).find((p) => p.line === line && p.slug === slug) ?? null,
);

export const getProductsByIndustry = cache(async (industry: string) =>
  (await getProducts()).filter((p) => p.industries.includes(industry)),
);

export async function getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
  const sameLine = await getProductsByLine(product.line);
  const chosen = product.relatedProducts?.length
    ? sameLine.filter((p) => product.relatedProducts!.includes(p.slug))
    : sameLine.filter((p) => p.slug !== product.slug);
  return chosen.slice(0, limit);
}

export const getIndustries = cache(async (): Promise<Industry[]> =>
  fromCms(q.industriesQuery, "industries", ["industry"]),
);

export const getIndustry = cache(async (slug: string) =>
  (await getIndustries()).find((i) => i.slug === slug) ?? null,
);

export const getClients = cache(async (): Promise<Client[]> => fromCms(q.clientsQuery, "clients", ["client"]));
export const getMilestones = cache(async (): Promise<Milestone[]> =>
  fromCms(q.milestonesQuery, "milestones", ["milestone"]),
);
export const getAwards = cache(async (): Promise<Award[]> => fromCms(q.awardsQuery, "awards", ["award"]));
export const getDownloads = cache(async (): Promise<Download[]> =>
  fromCms(q.downloadsQuery, "downloads", ["download"]),
);
export const getNews = cache(async (): Promise<NewsItem[]> =>
  fromCms(q.newsQuery, "news", ["newsItem"]),
);
export const getNewsItem = cache(async (slug: string) => (await getNews()).find((n) => n.slug === slug) ?? null);
export const getFaqs = cache(async (): Promise<Faq[]> => fromCms(q.faqsQuery, "faqs", ["faq"]));

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const cms = await cmsQuery<Partial<SiteSettings>>(q.siteSettingsQuery, {}, ["siteSettings"]);
  return { ...defaults.settings[0], ...(await saved("settings"))[0], capabilitiesEnabled: defaults.settings[0].capabilitiesEnabled, ...(cms ?? {}) };
});

/** Wording of a main page. Parts missing from an older save come from the starting content. */
export async function getSiteText<K extends keyof SiteText>(page: K): Promise<SiteText[K]> {
  const start = siteText[page];
  return { ...start, ...((await saved("site")).find((x) => x.slug === start.slug) as SiteText[K] | undefined) };
}

export async function getContentPage(section: ContentPage["section"], slug: string) {
  return (await saved("pages")).find((p) => p.section === section && p.slug === slug) ?? null;
}

export async function getContentPages(section: ContentPage["section"]) {
  return (await saved("pages")).filter((p) => p.section === section);
}

export async function getLegalPage(slug: string): Promise<LegalPage | null> {
  return (await saved("legal")).find((p) => p.slug === slug) ?? null;
}

/** The website menus, with the labels chosen in the admin. */
export const getMenus = cache(async () => {
  const words = await getSiteText("menu");
  const named = (list: NavItem[], own: Record<string, string>) => list.map((n) => ({ ...n, label: own[menuKey(n.href)] || n.label }));
  return { main: named(mainNav, words.main), about: named(aboutNav, words.about), resources: named(resourcesNav, words.resources), legal: legalNav };
});
