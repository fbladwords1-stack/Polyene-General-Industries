import type { MetadataRoute } from "next";
import { SITE_URL, siteSettings } from "@/lib/constants";
import { getContentPages, getIndustries, getNews, getProductLines, getProducts } from "@/lib/cms/fetchers";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [lines, products, industries, news, about, resources, capabilities] = await Promise.all([
    getProductLines(), getProducts(), getIndustries(), getNews(),
    getContentPages("about"), getContentPages("resources"), getContentPages("capabilities"),
  ]);
  const url = (path: string) => `${SITE_URL}${path}`;
  const now = new Date();
  const entry = (path: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({ url: url(path), lastModified: now, priority });

  return [
    entry("/", 1),
    entry("/products/", 0.9),
    ...lines.map((l) => entry(`/products/${l.slug}/`, 0.9)),
    ...products.map((p) => entry(`/products/${p.line}/${p.slug}/`, 0.8)),
    entry("/industries/", 0.7),
    ...industries.map((i) => entry(`/industries/${i.slug}/`, 0.7)),
    // Capabilities stay out of the sitemap while hidden.
    ...(siteSettings.capabilitiesEnabled
      ? [entry("/capabilities/", 0.5), ...capabilities.map((c) => entry(`/capabilities/${c.slug}/`, 0.5))]
      : []),
    entry("/about/", 0.8),
    ...about.map((a) => entry(`/about/${a.slug}/`, 0.6)),
    entry("/resources/", 0.6),
    ...resources.map((r) => entry(`/resources/${r.slug}/`, 0.6)),
    entry("/resources/news-events/", 0.6),
    ...news.map((n) => ({ ...entry(`/resources/news-events/${n.slug}/`, 0.5), lastModified: n.date ? new Date(n.date) : now })),
    entry("/contact/", 0.7),
    entry("/request-a-quote/", 0.8),
    entry("/privacy-policy/", 0.2),
    entry("/terms-of-use/", 0.2),
    entry("/sitemap/", 0.3),
  ];
}
