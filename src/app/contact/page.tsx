import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactPanel } from "@/components/sections/ContactPanel";
import { getSiteSettings } from "@/lib/cms/fetchers";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Contact Polyene General Industries, A-11 & A-12, T.V.K. Industrial Estate, Guindy, Chennai 600032.",
  path: "/contact/",
});

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Talk to our team"
        intro="Visit us in Guindy, call, or send a message. For prices, use Request a Quote."
        crumbs={[{ name: "Contact", href: "/contact/" }]}
      />
      <ContactPanel settings={settings} />
    </>
  );
}
