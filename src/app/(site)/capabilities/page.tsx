import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { LinkGrid } from "@/components/sections/LinkGrid";
import { Section } from "@/components/ui/Section";
import { getContentPages } from "@/lib/cms/fetchers";
import { siteSettings } from "@/lib/constants";
import { buildMetadata } from "@/lib/seo/metadata";

/** Hidden from navigation and search engines until capabilitiesEnabled is switched on. */
export const metadata: Metadata = buildMetadata({
  title: "Capabilities",
  description: "Product design and development, testing and the applications Polyene pioneered.",
  path: "/capabilities/",
  noindex: !siteSettings.capabilitiesEnabled,
});

export default async function CapabilitiesPage() {
  const pages = await getContentPages("capabilities");
  return (
    <>
      <PageHero
        kicker="Capabilities"
        title="What we can do for you"
        intro="Design, testing and a record of first-of-their-kind applications."
        crumbs={[{ name: "Capabilities", href: "/capabilities/" }]}
      />
      <Section spacing="flush">
        <LinkGrid items={pages.map((p) => ({ label: p.title, href: `/capabilities/${p.slug}/`, description: p.intro }))} />
      </Section>
    </>
  );
}
