import {
  getContentPages, getFaqs, getIndustries, getMilestones, getNews, getProductLines, getProducts,
} from "@/lib/cms/fetchers";
import type { SearchItem } from "@/components/layout/Search";

/** Collects every string inside a value (content blocks, lists, facts), skipping keys like "type". */
function textOf(v: unknown): string {
  if (typeof v === "string") return v;
  if (Array.isArray(v)) return v.map(textOf).join(" ");
  if (v && typeof v === "object") {
    return Object.entries(v).filter(([k]) => !["type", "href", "src", "art", "icon", "slug"].includes(k)).map(([, x]) => textOf(x)).join(" ");
  }
  return "";
}
/** Small thumbnail URL for Unsplash placeholders; local files pass through. */
const thumb = (src?: string) => src?.replace(/([?&])w=\d+&h=\d+/, "$1w=200&h=200");
const clip = (s: string, n = 900) => s.replace(/\s+/g, " ").trim().slice(0, n);

/** Site-wide search index: products (with photos), lines, industries, About sections, resources, news, FAQs. */
export async function buildSearchIndex(): Promise<SearchItem[]> {
  const [lines, products, industries, about, resources, milestones, news, faqs] = await Promise.all([
    getProductLines(), getProducts(), getIndustries(), getContentPages("about"), getContentPages("resources"),
    getMilestones(), getNews(), getFaqs(),
  ]);
  const lineName = (slug: string) => lines.find((l) => l.slug === slug)?.name ?? "";

  return [
    ...products.map((p) => ({
      label: p.name, href: `/products/${p.line}/${p.slug}/`, type: "Product", meta: lineName(p.line),
      summary: p.shortDescription, text: clip(`${p.productCode ?? ""} ${p.useCase ?? ""} ${lineName(p.line)}`),
      image: thumb((p.images[0] ?? lines.find((l) => l.slug === p.line)?.image)?.src),
    })),
    ...lines.map((l) => ({
      label: l.name, href: `/products/${l.slug}/`, type: "Product line", summary: l.tagline,
      text: clip(`${l.description} ${l.audience ?? ""}`), image: thumb(l.image?.src),
    })),
    ...about.map((p) => ({
      label: p.kicker, href: `/about/${p.slug}/#content`, type: "Company", summary: p.intro, text: clip(`${p.title} ${textOf(p.blocks)}`),
    })),
    { label: "Company overview", href: "/about/", type: "Company", summary: "Founded in 1958 by the late M. Parthasarathy, led today by Managing Director M. Narayan.", text: "Founder, leadership and managing director. Plant in the T.V.K. Industrial Estate, Guindy, Chennai." },
    ...milestones.map((m) => ({
      label: `${m.year}: ${m.title}`, href: "/about/our-legacy/", type: "Legacy", summary: m.description, text: "",
    })),
    ...industries.map((i) => ({
      label: i.name, href: `/industries/${i.slug}/`, type: "Industry", summary: i.need, text: clip(i.intro), image: thumb(i.image?.src),
    })),
    ...resources.map((p) => ({
      label: p.kicker, href: `/resources/${p.slug}/`, type: "Resources", summary: p.intro, text: clip(`${p.title} ${textOf(p.blocks)}`),
    })),
    ...news.map((n) => ({
      label: n.title, href: `/resources/news-events/${n.slug}/`, type: "News", meta: n.dateLabel, summary: n.summary, text: clip(n.body.join(" ")),
    })),
    ...faqs.map((f) => ({
      label: f.question, href: "/resources/faqs/", type: "FAQ", summary: clip(f.answer, 220), text: clip(f.answer),
    })),
    { label: "Request a Quote", href: "/request-a-quote/", type: "Contact", summary: "Send the product, quantity and delivery city.", text: "price enquiry order quotation" },
    { label: "Contact", href: "/contact/", type: "Contact", summary: "Address, map and enquiry form.", text: "phone email address location map" },
  ];
}
