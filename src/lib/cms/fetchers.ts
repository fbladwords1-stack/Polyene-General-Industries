import { cache } from "react";
import { cmsQuery } from "./client";
import * as q from "./queries";
import { productLines as sampleLines, products as sampleProducts } from "@/content/products";
import { industries as sampleIndustries } from "@/content/industries";
import { awards as sampleAwards, clients as sampleClients, milestones as sampleMilestones } from "@/content/milestones";
import { news as sampleNews } from "@/content/news";
import { faqs as sampleFaqs } from "@/content/faqs";
import { downloads as sampleDownloads } from "@/content/downloads";
import { contentPages } from "@/content/pages";
import { siteSettings as sampleSettings } from "@/lib/constants";
import type {
  Award, Client, ContentPage, Download, Faq, Industry, Milestone, NewsItem, Product, ProductLine, SiteSettings,
} from "@/types";

/** Typed data access. Components never call the CMS directly. */

async function fromCms<T>(query: string, fallback: T, tags: string[]): Promise<T> {
  const result = await cmsQuery<T>(query, {}, tags);
  if (result == null || (Array.isArray(result) && result.length === 0)) return fallback;
  return result;
}

export const getProductLines = cache(async (): Promise<ProductLine[]> =>
  fromCms(q.productLinesQuery, sampleLines, ["productLine"]),
);

export const getProductLine = cache(async (slug: string) =>
  (await getProductLines()).find((l) => l.slug === slug) ?? null,
);

export const getProducts = cache(async (): Promise<Product[]> =>
  (await fromCms(q.productsQuery, sampleProducts, ["product"])).filter((p) => p.status !== "hidden"),
);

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
  fromCms(q.industriesQuery, sampleIndustries, ["industry"]),
);

export const getIndustry = cache(async (slug: string) =>
  (await getIndustries()).find((i) => i.slug === slug) ?? null,
);

export const getClients = cache(async (): Promise<Client[]> => fromCms(q.clientsQuery, sampleClients, ["client"]));
export const getMilestones = cache(async (): Promise<Milestone[]> =>
  fromCms(q.milestonesQuery, sampleMilestones, ["milestone"]),
);
export const getAwards = cache(async (): Promise<Award[]> => fromCms(q.awardsQuery, sampleAwards, ["award"]));
export const getDownloads = cache(async (): Promise<Download[]> =>
  fromCms(q.downloadsQuery, sampleDownloads, ["download"]),
);
export const getNews = cache(async (): Promise<NewsItem[]> => fromCms(q.newsQuery, sampleNews, ["newsItem"]));
export const getNewsItem = cache(async (slug: string) => (await getNews()).find((n) => n.slug === slug) ?? null);
export const getFaqs = cache(async (): Promise<Faq[]> => fromCms(q.faqsQuery, sampleFaqs, ["faq"]));

export const getSiteSettings = cache(async (): Promise<SiteSettings> => {
  const cms = await cmsQuery<Partial<SiteSettings>>(q.siteSettingsQuery, {}, ["siteSettings"]);
  return { ...sampleSettings, ...(cms ?? {}) };
});

/** Editorial pages are kept in code for now; move to the CMS when content is final. */
export async function getContentPage(section: ContentPage["section"], slug: string) {
  return contentPages.find((p) => p.section === section && p.slug === slug) ?? null;
}

export async function getContentPages(section: ContentPage["section"]) {
  return contentPages.filter((p) => p.section === section);
}
