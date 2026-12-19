import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ProductLineGrid } from "@/components/sections/ProductLineGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { getProductLines, getProducts } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Polyene product lines: HDPE jerry cans, barrels, wide-mouth containers, Polysharps collectors, the Polychute system, Polyfloat and closures.",
  path: "/products/",
});

export default async function ProductsPage() {
  const [lines, products] = await Promise.all([getProductLines(), getProducts()]);
  const counts = Object.fromEntries(lines.map((l) => [l.slug, products.filter((p) => p.line === l.slug).length]));
  return (
    <>
      <PageHero
        kicker="Products"
        title="All product lines"
        intro={`${products.length} products in seven lines, all blow moulded in HDPE at our Chennai plant. Prices and MOQ are listed on each product page.`}
        crumbs={[{ name: "Products", href: "/products/" }]}
      />
      <Section spacing="flush">
        <ProductLineGrid lines={lines} counts={counts} headingLevel={2} />
      </Section>
      <CtaBanner />
    </>
  );
}
