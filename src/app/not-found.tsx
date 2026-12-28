import { SiteChrome } from "@/components/layout/SiteChrome";
import { PageHero } from "@/components/sections/PageHero";
import { ProductLineGrid } from "@/components/sections/ProductLineGrid";
import { ProductSearch } from "@/components/product/ProductSearch";
import { Section } from "@/components/ui/Section";
import { getProductLines, getProducts } from "@/lib/cms/fetchers";

export default async function NotFound() {
  const [lines, products] = await Promise.all([getProductLines(), getProducts()]);
  const items = products.map((p) => ({ label: p.name, href: `/products/${p.line}/${p.slug}/` }));
  return (
    <SiteChrome>
      <PageHero
        kicker="Error 404"
        title="Page not found"
        intro="The page may have moved when we launched our new website. Search our products or pick a product line below."
        crumbs={[{ name: "Page not found", href: "/404/" }]}
      >
        <ProductSearch items={items} />
      </PageHero>
      <Section title="Browse the range">
        <ProductLineGrid lines={lines} />
      </Section>
    </SiteChrome>
  );
}
