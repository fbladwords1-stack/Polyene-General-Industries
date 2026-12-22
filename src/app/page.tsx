import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { MadeHere } from "@/components/sections/MadeHere";
import { WhyPolyene } from "@/components/sections/WhyPolyene";
import { IndustryTabs, type IndustryTab } from "@/components/sections/IndustryTabs";
import { LegacyTeaser } from "@/components/sections/LegacyTeaser";
import { ClientMarquee } from "@/components/sections/ClientMarquee";
import { Results, type ResultCard } from "@/components/sections/Results";
import { Container } from "@/components/ui/Container";
import { lineImages, photos } from "@/content/images";
import { AboutMotion } from "@/components/about/AboutMotion";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { getClients, getIndustries, getMilestones, getProductLines, getProducts } from "@/lib/cms/fetchers";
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

/** Real uses of the product lines. Facts only from the product pages. */
const results: ResultCard[] = [
  { title: "Debris chutes on construction sites", text: "Segmented HDPE chutes carry construction waste safely down from upper floors, then move to the next site.", stat: "12", label: "Cities with Polychute in use", href: "/products/polychute-system/", image: photos.towerCranes },
  { title: "Sharps collection on hospital wards", text: "Puncture-resistant collectors for used needles and trocars, sized for the bedside or the treatment room.", stat: "1 to 10 L", label: "Collector sizes", href: "/products/polysharps/", image: lineImages.polysharps },
  { title: "Storage for water and chemicals", text: "PolyLring and water barrels for storing water, chemicals and bulk liquids on site.", stat: "260 L", label: "Largest barrel in the range", href: "/products/barrels/", image: lineImages.barrels },
  { title: "Packing for lubricants and liquids", text: "Jerry cans for oils, chemicals and edible products, stackable and cylindrical.", stat: "0.5 to 35 L", label: "Jerry can sizes", href: "/products/jerry-cans/", image: lineImages["jerry-cans"] },
];

export default async function HomePage() {
  const [lines, industries, milestones, clients, products] = await Promise.all([
    getProductLines(), getIndustries(), getMilestones(), getClients(), getProducts(),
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
      <Hero />
      <AboutIntro lineCount={lines.length} productCount={products.length} />
      <MadeHere figure={`${products.length}+`} figureText="Products in the range today, from small cans to modular chute segments." items={madeItems} />
      <Section
        kicker="Built for every industry"
        title="Find the right container for your sector"
        action={<Button href="/industries/" variant="secondary" arrow>All industries</Button>}
        className={home.fit}
      >
        <IndustryTabs items={tabs} />
      </Section>
      <section aria-label="Products at work">
        <Container>
          <Results items={results} />
        </Container>
      </section>
      <ClientMarquee clients={clients} />
      <WhyPolyene />
      <LegacyTeaser milestones={milestones} />
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
