import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { NewsList } from "@/components/sections/NewsList";
import { Section } from "@/components/ui/Section";
import { getNews } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "News & Events",
  description: "Polyene at exhibitions, the Polyene Endowment Lecture and company news.",
  path: "/resources/news-events/",
});

export default async function NewsPage() {
  const news = await getNews();
  return (
    <>
      <PageHero
        kicker="News & events"
        title="News and events"
        intro="Exhibitions, the annual Endowment Lecture and other news from Polyene."
        crumbs={[{ name: "Resources", href: "/resources/" }, { name: "News & Events", href: "/resources/news-events/" }]}
      />
      <Section spacing="flush">
        <NewsList items={news} />
      </Section>
    </>
  );
}
