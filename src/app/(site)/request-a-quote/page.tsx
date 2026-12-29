import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { QuotePanel } from "@/components/sections/QuotePanel";
import { getProductLines, getProducts, getSiteSettings, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Request a Quote",
  description: "Request a quotation for Polyene jerry cans, barrels, Polysharps, Polychute, Polyfloat and closures. We reply with prices, MOQ and delivery terms.",
  path: "/request-a-quote/",
});

export default async function QuotePage() {
  const [products, lines, t, { replyTime }] = await Promise.all([getProducts(), getProductLines(), getSiteText("quote"), getSiteSettings()]);
  const lineName = Object.fromEntries(lines.map((l) => [l.slug, l.name]));
  const productPhotos = Object.fromEntries(
    products.filter((p) => p.images[0]).map((p) => [p.name, { src: p.images[0].src, line: lineName[p.line] ?? "", cap: p.capacityLitres }]),
  );
  return (
    <>
      <PageHero
        kicker={t.kicker} title={t.title} intro={t.intro} image={t.image}
        crumbs={[{ name: "Request a Quote", href: "/request-a-quote/" }]}
      />
      <QuotePanel productOptions={products.map((p) => p.name)} productPhotos={productPhotos} reply={replyTime} />
    </>
  );
}
