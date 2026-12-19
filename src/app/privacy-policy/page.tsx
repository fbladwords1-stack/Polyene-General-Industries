import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Article } from "@/components/sections/Article";
import { buildMetadata } from "@/lib/seo/metadata";
import { privacySections } from "@/content/legal";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: "How Polyene General Industries handles information sent through this website.",
  path: "/privacy-policy/",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Privacy policy" crumbs={[{ name: "Privacy Policy", href: "/privacy-policy/" }]} />
      <Article sections={privacySections} />
    </>
  );
}
