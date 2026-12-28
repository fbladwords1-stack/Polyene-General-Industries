import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductLineGrid } from "@/components/sections/ProductLineGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { getProductLines, getProducts, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Polyene product lines: HDPE jerry cans, barrels, wide-mouth containers, Polysharps collectors, the Polychute system, Polyfloat and closures.",
  path: "/products/",
});

export default async function ProductsPage() {
  const [lines, products, t] = await Promise.all([getProductLines(), getProducts(), getSiteText("products")]);
  const counts = Object.fromEntries(lines.map((l) => [l.slug, products.filter((p) => p.line === l.slug).length]));
  return (
    <>
      <PageHero
        kicker={t.kicker} title={t.title} intro={t.intro.replace("{count}", String(products.length))} image={t.image}
        crumbs={[{ name: "Products", href: "/products/" }]}
      />
      <Section spacing="flush">
        <ProductLineGrid lines={lines} counts={counts} headingLevel={2} />
      </Section>
      <CtaBanner />
    </>
  );
}
