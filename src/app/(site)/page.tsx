import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { MadeHere } from "@/components/sections/MadeHere";
import { WhyPolyene } from "@/components/sections/WhyPolyene";
import { IndustryTabs, type IndustryTab } from "@/components/sections/IndustryTabs";
import { Results } from "@/components/sections/Results";
import { Container } from "@/components/ui/Container";
import { AboutMotion } from "@/components/about/AboutMotion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { getIndustries, getProductLines, getProducts, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";
import home from "./home.module.css";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Polyene | HDPE Blow Moulding in Chennai Since 1958",
    description:
      "HDPE jerry cans, barrels, sharps collectors, debris chutes and floating jetties, blow moulded in one piece in Chennai since 1958.",
    path: "/",
  }),
  title: { absolute: "Polyene | HDPE Blow Moulding in Chennai Since 1958" },
};

export default async function HomePage() {
  const [lines, industries, products, t] = await Promise.all([
    getProductLines(), getIndustries(), getProducts(), getSiteText("home"),
  ]);
  const href = (p: { line: string; slug: string }) => `/products/${p.line}/${p.slug}/`;

  const madeItems = [...lines]
    .sort((a, b) => a.order - b.order)
    .map((l) => ({ name: l.name, text: l.tagline, href: `/products/${l.slug}/`, image: l.image ?? products.find((p) => p.line === l.slug)?.images[0] }));

  const tabs: IndustryTab[] = industries.map((i) => ({
    slug: i.slug, name: i.name, intro: i.intro, need: i.need, image: i.image,
    products: products.filter((p) => p.industries?.includes(i.slug)).slice(0, 4).map((p) => ({ name: p.name, href: href(p) })),
  }));

  return (
    <>
      <Hero text={t.hero} />
      <MadeHere title={t.range.title} figure={`${products.length}+`} figureText={t.range.text} items={madeItems} />
      <Section
        title={t.industries.title}
        action={<Button href="/industries/" arrow>All industries</Button>}
        className={home.fit}
      >
        <IndustryTabs items={tabs} />
      </Section>
      <AboutIntro text={t.who} />
      <WhyPolyene text={t.why} />
      <section aria-label="Products at work">
        <Container>
          <Results title={t.work.title} items={t.work.items.map((w) => ({ ...w, href: /^\/products\/[^/]+\/$/.test(w.href) && !lines.some((l) => w.href === `/products/${l.slug}/`) ? "/products/" : w.href }))} />
        </Container>
      </section>
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
