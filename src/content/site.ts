import { heroImage, pageImages, photos, sectionImages, lineImages } from "@/content/images";
import { aboutNav, mainNav, menuKey, resourcesNav, type NavItem } from "@/lib/constants";
import type { ImageAsset } from "@/types";

/**
 * Wording and photos of the pages that are not made from a list: home, About and the page banners.
 * Starting content for "Main pages" in the admin. *Stars* around words give them the accent colour,
 * and {count} becomes the number of products on the website.
 */
const banner = (path: string, kicker: string, title: string, intro: string) => ({ kicker, title, intro, image: pageImages[path] as ImageAsset | undefined });

const words = (list: NavItem[]): Record<string, string> => Object.fromEntries(list.map((n) => [menuKey(n.href), n.label]));

export const siteText = {
  home: {
    slug: "home", name: "Home page",
    hero: {
      kicker: "HDPE blow moulding since 1958", title: "Tested in-house,\nevery batch.",
      text: "Leak, drop, pressure and stacking tests in our own lab, for the jerry cans, barrels, sharps collectors and chutes we mould in Chennai.",
      button: "Explore products", image: heroImage,
    },
    range: { title: "Hollow HDPE products for liquids, hospitals, water and *building sites*.", text: "Products in the range today, from small cans to modular chute segments." },
    industries: { title: "Find the right container for your sector" },
    who: {
      title: "One process, one plant, and a single focus on *one-piece HDPE* products.",
      text: "From small cans to the segments of a debris chute, every product is made and checked in-house before it ships to builders, hospitals and manufacturers across India.",
      caption: "Our plant in Guindy, Chennai", image: photos.machineRow,
    },
    why: {
      title: "Products you can count on",
      text: "Blow-moulded in our own plant in Guindy, Chennai, since 1958, and tested in our own lab.",
      image: sectionImages.why,
      reasons: [
        { title: "Moulded in one piece", text: "Hollow products blow-moulded whole, with no welded seams to fail." },
        { title: "Tested in our own lab", text: "Leak, drop, stacking and wall-thickness checks before anything leaves the plant." },
        { title: "One maker, a wide range", text: "From 0.5 L cans to 260 L barrels, sharps collectors, chutes and floating docks." },
        { title: "Systems that move with you", text: "Polychute and Polyfloat are taken apart and reused from one site to the next." },
      ],
    },
    work: {
      title: "Our products at work on real sites",
      items: [
        { title: "Debris chutes on construction sites", text: "Segmented HDPE chutes carry construction waste safely down from upper floors, then move to the next site.", stat: "12", label: "Cities with Polychute in use", href: "/products/polychute-system/", image: photos.towerCranes },
        { title: "Sharps collection on hospital wards", text: "Puncture-resistant collectors for used needles and trocars, sized for the bedside or the treatment room.", stat: "1 to 10 L", label: "Collector sizes", href: "/products/polysharps/", image: lineImages.polysharps },
        { title: "Storage for water and chemicals", text: "PolyLring and water barrels for storing water, chemicals and bulk liquids on site.", stat: "260 L", label: "Largest barrel in the range", href: "/products/barrels/", image: lineImages.barrels },
        { title: "Packing for lubricants and liquids", text: "Jerry cans for oils, chemicals and edible products, stackable and cylindrical.", stat: "0.5 to 35 L", label: "Jerry can sizes", href: "/products/jerry-cans/", image: lineImages["jerry-cans"] },
      ],
    },
  },
  about: {
    slug: "about", name: "About page",
    hero: {
      kicker: "Our story", title: "About Polyene",
      intro: "We are a family-run engineering company in Chennai, making hollow HDPE products in one piece since 1958. Our work is built on one process, clear prices and products that last on site.",
      image: { src: "/images/about-hero.avif", alt: "Two colleagues reviewing a blue folder together beside an office window", width: 1500, height: 790 } as ImageAsset,
    },
    story: {
      title: "Moulding trust and *quality* through six decades of hollow HDPE in Chennai.",
      body: [
        "Polyene was founded in Chennai in 1958 by the late M.\u00a0Parthasarathy, an engineer who began with blown film and moved into blow moulding. The company is led today by Managing Director M.\u00a0Narayan.",
        "Our core skill is extrusion blow moulding of HDPE: hollow products made in one piece. That one process covers everything we make, from a 0.5 L can to the segments of a debris chute, and every product is checked in-house before it ships.",
      ],
      photos: [photos.inspection, photos.factoryFloor],
      facts: [
        { value: "1958", title: "Founded in Chennai", text: "Started by the late Mr\u00a0M.\u00a0Parthasarathy, and family run since." },
        { value: "1 plant", title: "In Guindy, Chennai", text: "Moulding, testing and dispatch at the T.V.K. Industrial Estate." },
        { value: "1 piece", title: "One process", text: "Extrusion blow moulding of HDPE, so every product is made in one piece." },
        { value: "{count}+", title: "Products in the range", text: "From a 0.5\u00a0L can to the segments of a debris chute." },
      ],
    },
    legacy: {
      title: "From blown film to *debris chutes*",
      text: "Founded in Chennai in 1958, Polyene has moved from blown film to blow-moulded water pots, railway chutes, floating pumps and debris chutes for India's building sites.",
      year: "1958", yearText: "Founded in Chennai by the late Mr\u00a0M.\u00a0Parthasarathy.",
      countText: "Milestones on our timeline, from film to chutes.", image: sectionImages.legacy,
    },
    reach: {
      title: "Delivering quality across industries and *cities*.", label: "Who we supply", text: "Builders, hospitals and manufacturers across India.",
      number: 12, numberText: "Cities with Polychute projects.", image: photos.siteAerial,
    },
    people: {
      title: "The people behind Polyene, from the founder to the *quality lab*.",
      text: "A family-run company, with moulding, testing and dispatch at our plant in Guindy, Chennai.",
      leaders: [
        { name: "Late Mr\u00a0M.\u00a0Parthasarathy", role: "Founder (1924 to 2014)", note: "B.E. (Mechanical), 1949. Fellow, Institution of Engineers (India) and Institute of Materials, London. Lifetime Achievement Award, 2010." },
        { name: "Mr\u00a0M.\u00a0Narayan", role: "Managing Director", note: "Chairman, Indian Plastics Institute, Chennai Chapter. Leads the company today." },
      ],
      teams: [
        { name: "Production team", role: "Blow moulding", note: "Runs machines for products from 1 L up to 1,000 L at the Guindy plant.", image: photos.largeMachine },
        { name: "Quality lab", role: "Testing", note: "Leak, drop, pressure and stacking tests, with melt flow and tensile checks in-house.", image: photos.lab },
        { name: "Sales and dispatch", role: "Enquiries and delivery", note: "Quotations within {reply}, and loading for builders, hospitals and manufacturers across India.", image: photos.warehouseLit },
      ],
    },
    practice: { title: "Plant, quality and responsibility, built into every *product*" },
    clients: { title: "Builders and hospitals that work with *us*", cardTitle: "Open a conversation", cardText: "Not sure which product fits your job? Our team will help you choose." },
    awards: { title: "*60+ Years* of moulding, awards and recognition", text: "Read what each award was given for." },
  },
  aboutInner: { slug: "about-inner", name: "Banner on the inner About pages", ...banner("/about/", "About Polyene", "Inside Polyene", "Our profile, history, people, plant, quality, clients and recognition, one topic at a time.") },
  products: { slug: "products", name: "All products page", ...banner("/products/", "Products", "All product lines", "{count} products in seven lines, all blow moulded in HDPE at our Chennai plant. Prices and MOQ are listed on each product page.") },
  industries: { slug: "industries", name: "Industries page", ...banner("/industries/", "Industries", "Industries we serve", "Each industry has its own needs. Pick yours to see the products that fit.") },
  resources: { slug: "resources", name: "Resources page", ...banner("/resources/", "Resources", "Resources", "Downloads, guidance and news.") },
  news: { slug: "news", name: "News and events page", ...banner("/resources/news-events/", "News & events", "News and events", "Exhibitions, the annual Endowment Lecture and other news from Polyene.") },
  contact: { slug: "contact", name: "Contact page", ...banner("/contact/", "Contact", "Talk to our team", "Visit us in Guindy, call, or send a message. For prices, use Request a Quote.") },
  quote: { slug: "quote", name: "Request a Quote page", ...banner("/request-a-quote/", "Request a Quote", "Request a quote", "Tell us what you need. We reply with prices, MOQ and delivery terms.") },
  menu: { slug: "menu", name: "Website menu", main: words(mainNav.filter((n) => !n.hidden)), about: words(aboutNav), resources: words(resourcesNav) },
  search: {
    slug: "search", name: "Search words",
    names: [
      ["Drum", "Barrel"], ["Tank", "Barrel"], ["Water tank", "Water barrel"], ["Canister", "Jerry can"], ["Oil can", "Lube jerry can"], ["Jar", "Wide-mouth container"],
      ["Needle", "Polysharps"], ["Needle box", "Polysharps"], ["Syringe", "Polysharps"],
      ["Garbage chute", "Polychute"], ["Rubbish chute", "Polychute"], ["Waste chute", "Polychute"], ["Debris chute", "Polychute"],
      ["Pontoon", "Polyfloat"], ["Floating dock", "Polyfloat"], ["Floating jetty", "Polyfloat"], ["Cap", "Closures"], ["Lid", "Closures"],
      ["Price", "Request a Quote"], ["Rate", "Request a Quote"], ["Phone", "Contact"], ["Address", "Contact"],
    ].map(([word, means]) => ({ word, means })),
  },
  talk: { slug: "talk", name: "Let's talk band (foot of most pages)", title: "Let's talk", text: "Tell us the product, quantity and where it ships. Our team replies with a quotation within {reply}.", image: photos.warehouseLit },
};

export type SiteText = typeof siteText;
export type SiteTextItem = SiteText[keyof SiteText];
