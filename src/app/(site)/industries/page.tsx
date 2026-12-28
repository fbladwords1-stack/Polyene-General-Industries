import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { getIndustries, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Industries",
  description: "HDPE containers and systems from Polyene for chemicals, paints, agrochemicals, oils, food, hospitals, construction and water.",
  path: "/industries/",
});

export default async function IndustriesPage() {
  const [industries, t] = await Promise.all([getIndustries(), getSiteText("industries")]);
  return (
    <>
      <PageHero
        kicker={t.kicker} title={t.title} intro={t.intro} image={t.image}
        crumbs={[{ name: "Industries", href: "/industries/" }]}
      />
      <Section spacing="flush">
        <IndustriesGrid industries={industries} headingLevel={2} />
      </Section>
      <CtaBanner />
    </>
  );
}
