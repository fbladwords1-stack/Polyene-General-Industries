import type { Metadata } from "next";
import { AboutHero, ClientsRecognition, Journey, OrangeSplit, PhotoBand, Practice } from "@/components/about/About";
import { Legacy } from "@/components/about/Legacy";
import { People } from "@/components/about/People";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getAwards, getClients, getContentPages, getMilestones } from "@/lib/cms/fetchers";
import { memberships } from "@/content/milestones";
import { milestoneImages, photos } from "@/content/images";
import { buildMetadata } from "@/lib/seo/metadata";
import type { ContentBlock, ContentPage } from "@/types";

export const metadata: Metadata = buildMetadata({
  title: "About Polyene",
  description:
    "Polyene General Industries, Chennai: extrusion blow moulding of HDPE since 1958. Our story, legacy, people, plant, quality, clients and awards.",
  path: "/about/",
});

/** First few list items of a content page, for the compact topic cards. */
function points(page: ContentPage | undefined, n = 5): string[] {
  const lists = (page?.blocks ?? []).filter((b): b is Extract<ContentBlock, { type: "list" }> => b.type === "list");
  return lists.flatMap((b) => b.items).slice(0, n);
}

const TOPICS = [
  { label: "Our legacy since 1958", href: "#our-legacy" },
  { label: "Factory and process", href: "#infrastructure" },
  { label: "Quality and testing", href: "#quality-certifications" },
  { label: "Clients, awards and memberships", href: "#clients-testimonials" },
  { label: "The people behind Polyene", href: "#founders-people" },
];

/** About page in one scroll: hero, statement, story, a one-row timeline, how we work, clients, people. */
export default async function AboutPage() {
  const [pages, milestones, awards, clients] = await Promise.all([getContentPages("about"), getMilestones(), getAwards(), getClients()]);
  const page = (slug: string) => pages.find((p) => p.slug === slug);
  const practice = ["infrastructure", "quality-certifications", "sustainability-epr", "endowment-lecture"].map((slug) => {
    const p = page(slug);
    return { id: slug, kicker: p?.kicker ?? "", title: p?.title ?? "", intro: p?.intro ?? "", points: points(p, slug === "quality-certifications" ? 6 : 4) };
  });

  return (
    <>
      <AboutHero thumbs={[photos.cansRow, photos.blueBarrel, photos.container]} />
      <OrangeSplit image={photos.warehouseLit} />
      <Journey
        image={photos.factoryFloor}
        topics={TOPICS}
        story={[
          "Polyene was founded in Chennai in 1958 by the late M. Parthasarathy, an engineer who began with blown film and moved into blow moulding. The company is led today by Managing Director M. Narayan.",
          "Our core skill is extrusion blow moulding of HDPE: hollow products made in one piece. That one process covers everything we make, from a 0.5 L can to the segments of a debris chute, and every product is checked in-house before it ships.",
        ]}
      />

      <Legacy milestones={milestones} images={milestoneImages} intro={page("our-legacy")?.intro ?? ""} />

      <Practice items={practice} />
      <ClientsRecognition clients={clients} awards={awards} memberships={memberships} />
      <PhotoBand image={photos.largeMachine} />
      <People
        rows={[
          { name: "Late Mr M. Parthasarathy", role: "Founder (1924 to 2014)", note: "B.E. (Mechanical), 1949. Fellow, Institution of Engineers (India) and Institute of Materials, London. Lifetime Achievement Award, 2010.", image: photos.emptyHall },
          { name: "Mr M. Narayan", role: "Managing Director", note: "Chairman, Indian Plastics Institute, Chennai Chapter. Leads the company today.", image: photos.factoryFloor },
          { name: "Production team", role: "Blow moulding", note: "Runs machines for products from 1 L up to 1,000 L at the Guindy plant.", image: photos.largeMachine },
          { name: "Quality lab", role: "Testing", note: "Leak, drop, pressure and stacking tests, with melt flow and tensile checks in-house.", image: photos.lab },
          { name: "Sales and dispatch", role: "Enquiries and delivery", note: "Quotations within one working day, and loading for builders, hospitals and manufacturers across India.", image: photos.warehouseLit },
        ]}
      />
      <CtaBanner />
    </>
  );
}
