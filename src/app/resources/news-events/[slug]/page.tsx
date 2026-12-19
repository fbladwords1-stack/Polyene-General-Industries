import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Article } from "@/components/sections/Article";
import { NewsList } from "@/components/sections/NewsList";
import { Section } from "@/components/ui/Section";
import { getNews, getNewsItem } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getNews()).map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const item = await getNewsItem((await params).slug);
  if (!item) return {};
  return buildMetadata({ title: item.seo?.title ?? item.title, description: item.seo?.description ?? item.summary, path: `/resources/news-events/${item.slug}/`, type: "article" });
}

export default async function NewsItemPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [item, all] = await Promise.all([getNewsItem(slug), getNews()]);
  if (!item) notFound();
  const more = all.filter((n) => n.slug !== slug).slice(0, 3);
  return (
    <>
      <PageHero
        kicker={item.dateLabel}
        title={item.title}
        intro={item.summary}
        crumbs={[
          { name: "Resources", href: "/resources/" },
          { name: "News & Events", href: "/resources/news-events/" },
          { name: item.title, href: `/resources/news-events/${item.slug}/` },
        ]}
      />
      <Article paragraphs={item.body} />
      <Section kicker="More news" title="Keep reading">
        <NewsList items={more} />
      </Section>
    </>
  );
}
