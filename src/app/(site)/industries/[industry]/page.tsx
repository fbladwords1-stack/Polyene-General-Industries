import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { LinkGrid } from "@/components/sections/LinkGrid";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Section } from "@/components/ui/Section";
import { getIndustries, getIndustry, getProductsByIndustry } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

type Params = Promise<{ industry: string }>;

/** Items added in the admin get their page on first visit. */
export const dynamicParams = true;

export async function generateStaticParams() {
  return (await getIndustries()).map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const industry = await getIndustry((await params).industry);
  if (!industry) return {};
  return buildMetadata({
    title: industry.seo?.title ?? `${industry.name} Packaging and Products`,
    description: industry.seo?.description ?? `${industry.need} ${industry.intro}`.slice(0, 160),
    path: `/industries/${industry.slug}/`,
  });
}

export default async function IndustryPage({ params }: { params: Params }) {
  const { industry: slug } = await params;
  const [industry, products, all] = await Promise.all([getIndustry(slug), getProductsByIndustry(slug), getIndustries()]);
  if (!industry) notFound();
  const others = all.filter((i) => i.slug !== slug).slice(0, 6);
  return (
    <>
      <PageHero
        kicker="Industry"
        title={industry.name}
        intro={industry.need}
        image={industry.image}
        crumbs={[{ name: "Industries", href: "/industries/" }, { name: industry.name, href: `/industries/${slug}/` }]}
      >
        <p>{industry.intro}</p>
      </PageHero>
      <Section spacing="flush" title="Products for this industry">
        <ProductGrid products={products} />
      </Section>
      <Section title="Other industries">
        <LinkGrid
          headingLevel={3}
          items={others.map((i) => ({ label: i.name, href: `/industries/${i.slug}/`, description: i.need, thumb: i.image }))}
        />
      </Section>
      <CtaBanner />
    </>
  );
}
