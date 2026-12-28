import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { SitemapList } from "@/components/sections/SitemapList";
import { Section } from "@/components/ui/Section";
import { getIndustries, getProductLines, getProducts } from "@/lib/cms/fetchers";
import { aboutNav, legalNav, resourcesNav } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Sitemap",
  description: "Every page on the Polyene website.",
  path: "/sitemap/",
});

export default async function HtmlSitemapPage() {
  const [lines, products, industries] = await Promise.all([getProductLines(), getProducts(), getIndustries()]);
  const groups = [
    ...lines.map((l) => ({
      title: l.name,
      links: [
        { label: `All ${l.name.toLowerCase()}`, href: `/products/${l.slug}/` },
        ...products.filter((p) => p.line === l.slug).map((p) => ({ label: p.name, href: `/products/${l.slug}/${p.slug}/` })),
      ],
    })),
    { title: "Industries", links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}/` })) },
    { title: "About Us", links: aboutNav },
    { title: "Resources", links: resourcesNav },
    {
      title: "Contact",
      links: [
        { label: "Contact", href: "/contact/" },
        { label: "Request a Quote", href: "/request-a-quote/" },
        ...legalNav.filter((l) => l.href !== "/sitemap/"),
      ],
    },
  ];
  return (
    <>
      <PageHero kicker="Sitemap" title="Sitemap" crumbs={[{ name: "Sitemap", href: "/sitemap/" }]} />
      <Section spacing="flush">
        <SitemapList groups={groups} />
      </Section>
    </>
  );
}
