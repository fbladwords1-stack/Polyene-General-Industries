import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ContentBlocks } from "@/components/sections/ContentBlocks";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContentPage, getContentPages, getDownloads, getFaqs, getProductLines } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";
import { faqSchema } from "@/lib/seo/schema";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentPages("resources")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const page = await getContentPage("resources", (await params).slug);
  if (!page) return {};
  return buildMetadata({ title: page.seo?.title ?? page.title, description: page.seo?.description ?? page.intro, path: `/resources/${page.slug}/` });
}

export default async function ResourcePage({ params }: { params: Params }) {
  const { slug } = await params;
  const [page, downloads, lines, faqs] = await Promise.all([
    getContentPage("resources", slug), getDownloads(), getProductLines(), getFaqs(),
  ]);
  if (!page) notFound();
  const hasFaqs = page.blocks.some((b) => b.type === "faqs");
  return (
    <>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        intro={page.intro}
        image={page.photo}
        crumbs={[{ name: "Resources", href: "/resources/" }, { name: page.title, href: `/resources/${page.slug}/` }]}
      />
      <Section spacing="flush">
        <ContentBlocks
          blocks={page.blocks}
          data={{ downloads, faqs, lines: lines.map((l) => ({ slug: l.slug, name: l.name })) }}
        />
      </Section>
      <CtaBanner />
      {hasFaqs && <JsonLd data={faqSchema(faqs)} />}
    </>
  );
}
