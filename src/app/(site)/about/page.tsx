import type { Metadata } from "next";
import { AboutHero, Journey, Practice, Reach, Recognition } from "@/components/about/About";
import { People } from "@/components/about/People";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { LegacyTeaser } from "@/components/sections/LegacyTeaser";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getAwards, getClients, getContentPages, getMilestones, getProducts, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";
import { AboutMotion } from "@/components/about/AboutMotion";
import type { ContentBlock, ContentPage } from "@/types";

export const metadata: Metadata = buildMetadata({
  title: "About Polyene",
  description:
    "Polyene General Industries, Chennai: extrusion blow moulding of HDPE since 1958. Our story, legacy, people, plant, quality, clients and awards.",
  path: "/about/",
});

/** First few list items of a content page, for the compact topic cards. */
function points(page: ContentPage | undefined, n = 5): string[] {
  const lists = (page?.blocks ?? []).filter((b): b is Extract<ContentBlock, { type: "list" }> => b.type === "list");
  return lists.flatMap((b) => b.items).slice(0, n);
}

/** About page in one scroll: hero, introduction, timeline, reach, people, how we work, clients, awards. */
export default async function AboutPage() {
  const [pages, milestones, awards, clients, products, t] = await Promise.all([getContentPages("about"), getMilestones(), getAwards(), getClients(), getProducts(), getSiteText("about")]);
  const page = (slug: string) => pages.find((p) => p.slug === slug);
  const practice = ["infrastructure", "quality-certifications", "sustainability-epr", "endowment-lecture"].map((slug) => {
    const p = page(slug);
    // Lecture items are full programme lines, too long for a card, so that card shows only its intro.
    return { id: slug, title: p?.title ?? "", intro: p?.intro ?? "", points: slug === "endowment-lecture" ? [] : points(p, 4) };
  });

  return (
    <>
      <AboutHero text={t.hero} />
      <Journey
        title={t.story.title} story={t.story.body} photos={t.story.photos}
        facts={t.story.facts.map((f) => ({ ...f, value: f.value.replace("{count}", String(products.length)) }))}
      />

      <LegacyTeaser milestones={milestones} text={t.legacy} />

      <Reach text={t.reach} />
      <People title={t.people.title} text={t.people.text} leaders={t.people.leaders} teams={t.people.teams} />
      <Practice title={t.practice.title} items={practice} />
      <ClientMarquee clients={clients} text={t.clients} />
      <Recognition awards={awards} text={t.awards} />
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
