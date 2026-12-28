import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Article } from "@/components/sections/Article";
import { NewsStories } from "@/components/sections/NewsList";
import { getNews, getNewsItem } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";
import styles from "./news.module.css";

type Params = Promise<{ slug: string }>;

/** Items added in the admin get their page on first visit. */
export const dynamicParams = true;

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
      <Article paragraphs={item.body}>
        {item.programme && (
          <section>
            <h2>Programme</h2>
            <dl className={styles.programme}>
              {item.programme.map((row) => (
                <div key={row.time} className={styles.row}>
                  <dt className={styles.time}>{row.time}</dt>
                  <dd className={styles.item}>{row.item}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {item.tags && (
          <ul className={styles.tags} role="list" aria-label="Tags">
            {item.tags.map((t) => <li key={t} className={styles.tag}>#{t}</li>)}
          </ul>
        )}
      </Article>
      <NewsStories items={more} title="Keep reading" text="More from Polyene." filters={false} />
    </>
  );
}
