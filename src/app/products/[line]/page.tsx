import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { LinkGrid } from "@/components/sections/LinkGrid";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ComparisonTable } from "@/components/product/ComparisonTable";
import { Section } from "@/components/ui/Section";
import { getIndustries, getProductLine, getProductLines, getProductsByLine } from "@/lib/cms/fetchers";
import { capacityBands } from "@/content/products";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ line: string }>;

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProductLines()).map((l) => ({ line: l.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const line = await getProductLine((await params).line);
  if (!line) return {};
  return buildMetadata({
    title: line.seo?.title ?? line.name,
    description: line.seo?.description ?? line.description,
    path: `/products/${line.slug}/`,
    ogImage: line.seo?.ogImage,
  });
}

export default async function ProductLinePage({ params }: { params: Params }) {
  const { line: slug } = await params;
  const [line, products, industries] = await Promise.all([getProductLine(slug), getProductsByLine(slug), getIndustries()]);
  if (!line) notFound();

  const withBands = products.map((p) => ({
    ...p,
    capacityBand: p.capacityLitres != null ? capacityBands.find((b) => b.test(p.capacityLitres!))?.id : undefined,
  }));
  const capacityOptions = capacityBands
    .filter((b) => withBands.some((p) => p.capacityBand === b.id))
    .map(({ id, label }) => ({ id, label }));
  const industryOptions = industries
    .filter((i) => products.some((p) => p.industries.includes(i.slug)))
    .map((i) => ({ id: i.slug, label: i.name }));

  return (
    <>
      <PageHero
        kicker="Product line"
        title={line.name}
        intro={line.description}
        image={line.image}
        crumbs={[{ name: "Products", href: "/products/" }, { name: line.name, href: `/products/${line.slug}/` }]}
      >
        <p>{line.audience}</p>
      </PageHero>

      <Section spacing="flush" kicker={`${products.length} products`} title="The range">
        <ProductFilters products={withBands} capacityOptions={capacityOptions} industryOptions={industryOptions} />
      </Section>

      {line.showComparison && products.length > 1 && (
        <Section kicker="Compare" title="Key specifications">
          <ComparisonTable products={products} caption={`${line.name}: key specifications`} />
        </Section>
      )}

      <Section kicker="Next steps" title="Datasheets and quotes" spacing="tight">
        <LinkGrid
          headingLevel={3}
          items={[
            { label: "Product datasheets", href: "/resources/product-datasheets/", description: `PDF datasheets for ${line.name}.` },
            { label: "Request a Quote", href: `/request-a-quote/?product=${encodeURIComponent(line.name)}`, description: "Prices, MOQ and freight for your order." },
            { label: "Frequently asked questions", href: "/resources/faqs/", description: "MOQ, delivery and custom sizes." },
          ]}
        />
      </Section>
      <CtaBanner product={line.name} />
    </>
  );
}
