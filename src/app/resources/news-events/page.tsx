import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { NewsBanner, NewsHero, NewsLectures, NewsRow, NewsStories } from "@/components/sections/NewsList";
import { getNews } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "News & Events",
  description: "Polyene at exhibitions, the Polyene Endowment Lecture and company news.",
  path: "/resources/news-events/",
});

export default async function NewsPage() {
  const news = await getNews();
  const training = news.find((n) => n.kind === "Training");
  return (
    <>
      <PageHero
        kicker="News & events"
        title="News and events"
        intro="Exhibitions, the annual Endowment Lecture and other news from Polyene."
        crumbs={[{ name: "Resources", href: "/resources/" }, { name: "News & Events", href: "/resources/news-events/" }]}
      />
      {news[0] && <NewsHero item={news[0]} />}
      <NewsRow title="Exhibitions and company news" items={news.slice(1).filter((n) => n.kind !== "Endowment Lecture").slice(0, 4)} />
      <NewsLectures items={news.filter((n) => n.kind === "Endowment Lecture")} />
      <NewsStories items={news} />
      {training && <NewsBanner item={training} label={`Training · ${training.dateLabel}`} />}
    </>
  );
}
