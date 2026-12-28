import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Article } from "@/components/sections/Article";
import { buildMetadata } from "@/lib/seo/metadata";
import { getLegalPage } from "@/lib/cms/fetchers";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Use",
  description: "Terms for using the Polyene General Industries website.",
  path: "/terms-of-use/",
});

export default async function TermsPage() {
  const page = await getLegalPage("terms-of-use");
  return (
    <>
      <PageHero kicker="Legal" title="Terms of use" crumbs={[{ name: "Terms of Use", href: "/terms-of-use/" }]} />
      <Article sections={page?.sections ?? []} />
    </>
  );
}
