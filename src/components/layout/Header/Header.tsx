import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { MainNav } from "./MainNav";
import { HeaderFrame } from "./HeaderFrame";
import { Search } from "@/components/layout/Search";
import { buildSearchIndex } from "@/lib/searchIndex";
import { MobileNav } from "@/components/layout/MobileNav";
import type { MegaMenuData } from "@/components/layout/MegaMenu";
import { getIndustries, getProductLines } from "@/lib/cms/fetchers";
import { aboutNav, mainNav, resourcesNav } from "@/lib/constants";
import { pageImages, photos } from "@/content/images";
import styles from "./Header.module.css";

const aboutBlurbs: Record<string, string> = {
  "/about/": "Who we are and what we make",
  "/about/#our-legacy": "Milestones since 1958",
  "/about/#founders-people": "The people behind Polyene",
  "/about/#endowment-lecture": "Our annual lecture series",
  "/about/#infrastructure": "Plant, machines and tooling",
  "/about/#quality-certifications": "Testing and standards",
  "/about/#clients-testimonials": "Who we supply",
  "/about/#awards-memberships": "Recognition and associations",
  "/about/#sustainability-epr": "Recycling and EPR",
};
const resourceBlurbs: Record<string, string> = {
  "/resources/product-datasheets/": "Specification sheets by product",
  "/resources/brochure-catalogue/": "The full range in one file",
  "/resources/installation-guides/": "Polychute and Polyfloat set-up",
  "/resources/news-events/": "Exhibitions, lectures and updates",
  "/resources/faqs/": "Ordering, MOQ and delivery",
};

export async function Header() {
  const [lines, industries] = await Promise.all([getProductLines(), getIndustries()]);
  const productLinks = lines.map((l) => ({ label: l.name, href: `/products/${l.slug}/`, description: l.tagline, image: l.image }));
  const items = mainNav.filter((n) => !n.hidden);

  const menus: Record<string, MegaMenuData> = {
    "/products/": {
      intro: "Seven lines of one-piece HDPE products, from 0.5 L cans to debris chutes.",
      feature: {
        title: "Need a quotation?",
        text: "Send the product, quantity and delivery city. We reply within one working day.",
        href: "/request-a-quote/",
        cta: "Request a Quote",
        image: photos.largeMachine,
      },
      links: productLinks,
      allHref: "/products/",
      allLabel: "All products",
    },
    "/industries/": {
      intro: "Containers and systems chosen by sector.",
      feature: {
        title: "Not sure what fits?",
        text: "Tell us what you fill, store or move and we will suggest a product.",
        href: "/contact/",
        cta: "Talk to us",
        image: photos.warehousePallets,
      },
      links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}/`, description: i.need, image: i.image })),
      allHref: "/industries/",
      allLabel: "All industries",
    },
    "/about/": {
      intro: "A Chennai blow moulder since 1958.",
      feature: {
        title: "Six decades of firsts",
        text: "From blown film to railway chutes, floating pumps and debris chutes.",
        href: "/about/#our-legacy",
        cta: "See our legacy",
        image: photos.emptyHall,
      },
      links: aboutNav.map((n) => ({ label: n.label, href: n.href, description: aboutBlurbs[n.href], image: pageImages[n.href] })),
      allHref: "/about/",
      allLabel: "Company overview",
    },
    "/resources/": {
      intro: "Datasheets, guides and news.",
      feature: {
        title: "Download the catalogue",
        text: "Every product line with capacities and specifications.",
        href: "/resources/brochure-catalogue/",
        cta: "Get the catalogue",
        image: photos.crates,
      },
      links: resourcesNav.map((n) => ({ label: n.label, href: n.href, description: resourceBlurbs[n.href], image: pageImages[n.href] })),
      allHref: "/resources/",
      allLabel: "All resources",
    },
  };

  const searchItems = await buildSearchIndex();

  return (
    <HeaderFrame base={styles.header} overlay={styles.overlay} solid={styles.solid}>
      <Container className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="Polyene General Industries Private Limited, home">
          <Logo />
        </Link>
        <MainNav items={items} menus={menus} />
        <div className={styles.actions}>
          <Search items={searchItems} />
          <Button href="/request-a-quote/" variant="cta" arrow className={styles.cta}>Request a Quote</Button>
          <MobileNav
            items={items}
            groups={{
              "/products/": productLinks,
              "/industries/": menus["/industries/"].links,
              "/about/": aboutNav,
              "/resources/": resourcesNav,
            }}
          />
        </div>
      </Container>
    </HeaderFrame>
  );
}
