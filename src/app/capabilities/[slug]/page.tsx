import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { ContentBlocks } from "@/components/sections/ContentBlocks";
import { Section } from "@/components/ui/Section";
import { getContentPage, getContentPages } from "@/lib/cms/fetchers";
import { siteSettings } from "@/lib/constants";
import { contentImages } from "@/content/images";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getContentPages("capabilities")).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const page = await getContentPage("capabilities", (await params).slug);
  if (!page) return {};
  return buildMetadata({
    title: page.title,
    description: page.intro,
    path: `/capabilities/${page.slug}/`,
    noindex: !siteSettings.capabilitiesEnabled,
  });
}

export default async function CapabilityPage({ params }: { params: Params }) {
  const page = await getContentPage("capabilities", (await params).slug);
  if (!page) notFound();
  return (
    <>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        intro={page.intro}
        crumbs={[{ name: "Capabilities", href: "/capabilities/" }, { name: page.title, href: `/capabilities/${page.slug}/` }]}
      />
      <Section spacing="flush">
        <ContentBlocks blocks={page.blocks} image={contentImages[`/capabilities/${page.slug}/`]} />
      </Section>
    </>
  );
}
