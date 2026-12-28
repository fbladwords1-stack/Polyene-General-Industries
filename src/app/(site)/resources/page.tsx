import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LinkGrid } from "@/components/sections/LinkGrid";
import { NewsStories } from "@/components/sections/NewsList";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { getNews, getSiteText } from "@/lib/cms/fetchers";
import { resourcesNav } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Resources",
  description: "Polyene datasheets, brochure, installation guidance, news and FAQs.",
  path: "/resources/",
});

const descriptions: Record<string, string> = {
  "/resources/product-datasheets/": "PDF datasheets for every product line.",
  "/resources/brochure-catalogue/": "Corporate brochure and product catalogue.",
  "/resources/installation-guides/": "General guidance for Polychute and Polyfloat.",
  "/resources/news-events/": "Exhibitions, lectures and company news.",
  "/resources/faqs/": "MOQ, delivery, custom sizes and Poly Dispenser.",
};

export default async function ResourcesPage() {
  const [news, t] = await Promise.all([getNews(), getSiteText("resources")]);
  return (
    <>
      <PageHero kicker={t.kicker} title={t.title} intro={t.intro} image={t.image} crumbs={[{ name: "Resources", href: "/resources/" }]} />
      <Section spacing="flush">
        <LinkGrid items={resourcesNav.map((r) => ({ ...r, description: descriptions[r.href] }))} />
      </Section>
      <NewsStories
        items={news.slice(0, 3)}
        title="Latest from Polyene"
        text="Exhibitions, the Polyene Endowment Lecture and training programmes."
        filters={false}
        action={<Button href="/resources/news-events/" arrow>All news and events</Button>}
      />
    </>
  );
}
