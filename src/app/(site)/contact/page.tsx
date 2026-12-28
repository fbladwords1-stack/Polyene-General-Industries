import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { getSiteSettings, getSiteText } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact Polyene General Industries, A-11 & A-12, T.V.K. Industrial Estate, Guindy, Chennai 600032.",
  path: "/contact/",
});

export default async function ContactPage() {
  const [settings, t] = await Promise.all([getSiteSettings(), getSiteText("contact")]);
  return (
    <>
      <PageHero
        kicker={t.kicker} title={t.title} intro={t.intro} image={t.image}
        crumbs={[{ name: "Contact", href: "/contact/" }]}
      />
      <ContactPanel settings={settings} />
    </>
  );
}
