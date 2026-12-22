import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { AboutArticle } from "@/components/about/AboutArticle";
import { AboutMotion } from "@/components/about/AboutMotion";
import { getAwards, getClients, getContentPage, getContentPages, getMilestones } from "@/lib/cms/fetchers";
import { contentImages, pageImages } from "@/content/images";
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
  const [page, pages, milestones, awards, clients] = await Promise.all([
    getContentPage("about", slug), getContentPages("about"), getMilestones(), getAwards(), getClients(),
  ]);
  if (!page) notFound();
  const images = Object.fromEntries(pages.map((p) => [p.slug, contentImages[`/about/${p.slug}/`]]));
  return (
    <>
      <PageHero
        kicker="About Polyene"
        title="Inside Polyene"
        image={pageImages["/about/"]}
        intro="Our profile, history, people, plant, quality, clients and recognition, one topic at a time."
        crumbs={[{ name: "About", href: "/about/" }, { name: page.kicker, href: `/about/${page.slug}/` }]}
      />
      <AboutArticle pages={pages} initial={page.slug} images={images} data={{ milestones, awards, clients }} />
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
