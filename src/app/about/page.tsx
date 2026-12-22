import type { Metadata } from "next";
import { AboutHero, ClientsRecognition, Journey, PhotoBand, Practice } from "@/components/about/About";
import { Legacy } from "@/components/about/Legacy";
import { People } from "@/components/about/People";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { getAwards, getClients, getContentPages, getMilestones } from "@/lib/cms/fetchers";
import { memberships } from "@/content/milestones";
import { milestoneImages, photos } from "@/content/images";
import { buildMetadata } from "@/lib/seo/metadata";
import { AboutMotion } from "@/components/about/AboutMotion";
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

/** Short true statements for the photo ticker (Pactum check pills). */
const POINTS = [
  "Family run since 1958",
  "Every product made in one piece",
  "Tested in our own lab",
  "Moulded and dispatched from Guindy",
  "From a 0.5 L can to a debris chute",
  "Clear prices on every product",
];

/** About page in one scroll (Pactum order): hero, story, timeline, image band, people, how we work, clients. */
export default async function AboutPage() {
  const [pages, milestones, awards, clients] = await Promise.all([getContentPages("about"), getMilestones(), getAwards(), getClients()]);
  const page = (slug: string) => pages.find((p) => p.slug === slug);
  const practice = ["infrastructure", "quality-certifications", "sustainability-epr", "endowment-lecture"].map((slug) => {
    const p = page(slug);
    return { id: slug, kicker: p?.kicker ?? "", title: p?.title ?? "", intro: p?.intro ?? "", points: points(p, slug === "quality-certifications" ? 6 : 4) };
  });

  return (
    <>
      <AboutHero image={{ src: "/images/about-hero.avif", alt: "Two colleagues reviewing a blue folder together beside an office window", width: 1500, height: 790 }} />
      <Journey
        facts={[
          { title: "Founded in 1958", text: "Started in Chennai by the late Mr\u00a0M.\u00a0Parthasarathy, and family run since.", image: photos.inspection },
          { title: "One plant in Guindy", text: "Moulding, testing and dispatch at the T.V.K. Industrial Estate, Chennai.", image: photos.factoryFloor },
          { title: "One process", text: "Extrusion blow moulding of HDPE, so every product is made in one piece.", image: photos.machineRow },
        ]}
        points={POINTS}
        story={[
          "Polyene was founded in Chennai in 1958 by the late M.\u00a0Parthasarathy, an engineer who began with blown film and moved into blow moulding. The company is led today by Managing Director M.\u00a0Narayan.",
          "Our core skill is extrusion blow moulding of HDPE: hollow products made in one piece. That one process covers everything we make, from a 0.5 L can to the segments of a debris chute, and every product is checked in-house before it ships.",
        ]}
      />

      <Legacy milestones={milestones} images={milestoneImages} intro={page("our-legacy")?.intro ?? ""} />

      <PhotoBand image={photos.siteAerial} />
      <People
        rows={[
          { name: "Late Mr\u00a0M.\u00a0Parthasarathy", role: "Founder (1924 to 2014)", note: "B.E. (Mechanical), 1949. Fellow, Institution of Engineers (India) and Institute of Materials, London. Lifetime Achievement Award, 2010.", image: photos.emptyHall },
          { name: "Mr\u00a0M.\u00a0Narayan", role: "Managing Director", note: "Chairman, Indian Plastics Institute, Chennai Chapter. Leads the company today.", image: photos.factoryFloor },
          { name: "Production team", role: "Blow moulding", note: "Runs machines for products from 1 L up to 1,000 L at the Guindy plant.", image: photos.largeMachine },
          { name: "Quality lab", role: "Testing", note: "Leak, drop, pressure and stacking tests, with melt flow and tensile checks in-house.", image: photos.lab },
          { name: "Sales and dispatch", role: "Enquiries and delivery", note: "Quotations within one working day, and loading for builders, hospitals and manufacturers across India.", image: photos.warehouseLit },
        ]}
      />
      <Practice items={practice} />
      <ClientsRecognition clients={clients} awards={awards} memberships={memberships} />
      <CtaBanner />
      <AboutMotion />
    </>
  );
}
