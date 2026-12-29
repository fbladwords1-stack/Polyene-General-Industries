import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductGrid } from "@/components/product/ProductGrid";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getIndustries, getProduct, getProductLine, getProducts, getRelatedProducts, getSiteSettings } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";
import { productSchema } from "@/lib/seo/schema";
import { formatINR } from "@/lib/utils";

type Params = Promise<{ line: string; product: string }>;

/** Items added in the admin get their page on first visit. */
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ line: p.line, product: p.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { line, product: slug } = await params;
  const product = await getProduct(line, slug);
  if (!product) return {};
  const price = !product.priceOnRequest && product.priceINR ? ` ${formatINR(product.priceINR)} / ${product.priceUnit ?? "piece"}.` : "";
  return buildMetadata({
    title: product.seo?.title ?? product.name,
    description: product.seo?.description ?? `${product.shortDescription}${price} Made by Polyene, Chennai.`,
    path: `/products/${line}/${slug}/`,
    ogImage: product.seo?.ogImage ?? product.images[0]?.src,
  });
}

export default async function ProductPage({ params }: { params: Params }) {
  const { line: lineSlug, product: slug } = await params;
  const [product, line, allIndustries] = await Promise.all([getProduct(lineSlug, slug), getProductLine(lineSlug), getIndustries()]);
  if (!product || !line) notFound();
  const related = await getRelatedProducts(product);
  const siblings = (await getProducts()).filter((p) => p.line === product.line);
  const industries = allIndustries.filter((i) => product.industries.includes(i.slug));
  const path = `/products/${line.slug}/${product.slug}/`;

  return (
    <>
      <ProductDetail
        reply={(await getSiteSettings()).replyTime}
        product={product}
        line={line}
        siblings={siblings}
        industries={allIndustries.filter((i) => siblings.some((s) => s.industries.includes(i.slug)))}
        crumbs={[
          { name: "Products", href: "/products/" },
          { name: line.name, href: `/products/${line.slug}/` },
        ]}
      />
      {related.length > 0 && (
        <Section
          title="Related products"
          action={<Button href={`/products/${line.slug}/`} arrow>All {line.name.toLowerCase()}</Button>}
        >
          <ProductGrid products={related} />
        </Section>
      )}
      <CtaBanner product={product.name} />
      <JsonLd data={productSchema(product, line.name, path)} />
    </>
  );
}
