import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { AboutArticle } from "@/components/about/AboutArticle";
import { AboutMotion } from "@/components/about/AboutMotion";
import { getAwards, getClients, getContentPage, getContentPages, getMilestones, getSiteSettings, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentPages("about")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const page = await getContentPage("about", (await params).slug);
  if (!page) return {};
  return buildMetadata({ title: page.seo?.title ?? page.title, description: page.seo?.description ?? page.intro, path: `/about/${page.slug}/` });
}

/** One page per old About tab (Pactum service-detail layout): banner, sidebar and article, then Let's talk. */
export default async function AboutSubPage({ params }: { params: Params }) {
  const { slug } = await params;
  const [page, pages, milestones, awards, clients, t] = await Promise.all([
    getContentPage("about", slug), getContentPages("about"), getMilestones(), getAwards(), getClients(), getSiteText("aboutInner"),
  ]);
  if (!page) notFound();
  const images = Object.fromEntries(pages.map((p) => [p.slug, p.photo]));
  return (
    <>
      <PageHero
        kicker={t.kicker} title={t.title} intro={t.intro} image={t.image}
        crumbs={[{ name: "About", href: "/about/" }, { name: page.kicker, href: `/about/${page.slug}/` }]}
      />
      <AboutArticle pages={pages} initial={page.slug} images={images} data={{ milestones, awards, clients }} reply={(await getSiteSettings()).replyTime} />
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
