import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { QuotePanel } from "@/components/sections/QuotePanel";
import { getProducts } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Request a Quote",
  description: "Request a quotation for Polyene jerry cans, barrels, Polysharps, Polychute, Polyfloat and closures. We reply within one working day.",
  path: "/request-a-quote/",
});

export default async function QuotePage() {
  const products = await getProducts();
  return (
    <>
      <PageHero
        kicker="Request a Quote"
        title="Request a quote"
        intro="Tell us what you need. We reply with prices, MOQ and delivery terms."
        crumbs={[{ name: "Request a Quote", href: "/request-a-quote/" }]}
      />
      <QuotePanel productOptions={products.map((p) => p.name)} />
    </>
  );
}
