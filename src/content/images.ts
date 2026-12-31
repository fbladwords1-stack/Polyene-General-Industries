import type { ImageAsset } from "@/types";

/**
 * TEMPORARY PLACEHOLDER PHOTOS (Unsplash, free licence), hotlinked.
 * Every photo on the site comes from this file, so swapping in the client's
 * own photography means editing only this file (or uploading in the CMS,
 * which overrides these).
 * [CLIENT TO PROVIDE: real photos of products, plant, people and sites]
 */

const W = 1800;
const H = 1200;

function photo(path: string, alt: string): ImageAsset {
  return {
    src: `https://images.unsplash.com/${path}?auto=format&fit=crop&w=${W}&h=${H}&q=80`,
    alt,
    width: W,
    height: H,
  };
}

export const photos = {
  factoryFloor: photo("photo-1764185800646-f75f7e16e465", "Factory floor with machinery and yellow safety lines"),
  largeMachine: photo("photo-1717386255773-1e3037c81788", "Large industrial machine inside a factory hall"),
  machineRow: photo("photo-1675176785803-bffbbb0cd2f4", "A row of industrial machines"),
  emptyHall: photo("photo-1783263406501-30faa1f9e38d", "Empty industrial hall with skylights and concrete floor"),
  warehouseLit: photo("photo-1776090188315-c481a5753867", "Large industrial warehouse with overhead lighting"),
  metalCeiling: photo("photo-1771970472779-6452fbce94d6", "Building interior with corrugated metal ceiling"),
  inspection: photo("photo-1748256086767-8974ee677f77", "Engineer inspecting machinery in a factory"),
  lab: photo("photo-1602052577122-f73b9710adba", "Laboratory workbench with analytical equipment"),
  labTubes: photo("photo-1606206591513-adbfbdd7a177", "Rows of sample tubes with coloured caps in a lab rack"),

  cansRow: photo("photo-1729614355406-6dd60eaa2a64", "A row of plastic jerry cans on the ground"),
  canSingle: photo("photo-1796144123371-d3cc70f78cc8", "A plastic jerry can on dry leaves"),
  container: photo("photo-1630487378070-ec90568485b3", "Plastic container close up"),
  blueBarrel: photo("photo-1557444582-0694a0d0e405", "Blue plastic barrel on the ground"),
  carboys: photo("photo-1561328963-e8ddb9aaf49f", "Two blue plastic carboys on a shore"),
  crates: photo("photo-1789921528292-1390702e632e", "Stacked plastic crates in sunlight"),
  cratesWarehouse: photo("photo-1794673261340-76bad2e95898", "Stacks of plastic crates in a warehouse"),
  jarsShelf: photo("photo-1640348784724-93f7b14d8047", "Shelf of food jars"),
  caps: photo("photo-1637730177972-0bb1d3a05c43", "Close up of many coloured plastic caps"),
  capsTable: photo("photo-1613176630633-06eb50bd8cdb", "Assorted bottle caps on a table"),
  bottlesCage: photo("photo-1642631171488-23d631eba638", "Plastic bottles collected for recycling"),
  motorOil: photo("photo-1635437536607-b8572f443763", "Bottles of motor oil"),
  paintCans: photo("photo-1643822308521-1da534425d82", "Group of paint cans"),

  medicalSupplies: photo("photo-1603398938378-e54eab446dde", "Medical supplies on a white surface"),
  hospitalRoom: photo("photo-1648224394432-8830fec15349", "Hospital room with bed and medical equipment"),
  operatingRoom: photo("photo-1551076805-e1869033e561", "Operating room with surgical table and lights"),

  towerCranes: photo("photo-1706437524158-6ca925ce5a06", "Tall building under construction with cranes"),
  craneLift: photo("photo-1655975719898-8f3432eed322", "Crane lifting materials on a building site"),
  siteAerial: photo("photo-1689574666551-52eb11c37bcd", "Aerial view of a construction site in a city"),

  jettyLong: photo("photo-1618492324677-01aa211ec093", "Long jetty extending into water"),
  jettyLake: photo("photo-1643779161320-188301d04df6", "Jetty beside a body of water"),
  pier: photo("photo-1648870610626-ba30746a09d3", "Pier stretching into the sea"),
  waterTower: photo("photo-1638294834907-d11608bc11d2", "Water tower in a field"),
  tanks: photo("photo-1646488993053-8c182b628696", "Two large storage tanks"),

  tractor: photo("photo-1593463897552-69da7e8343eb", "Tractor on a green field"),
  tractorField: photo("photo-1558906307-1a1c52b5ac8a", "Tractor on a grass field"),
  warehousePallets: photo("photo-1672552226380-486fe900b322", "Warehouse filled with boxes and pallets"),
  forklift: photo("photo-1620388640785-892616248ec8", "Forklift in a warehouse"),
  shelving: photo("photo-1627309366653-2dedc084cdf1", "Warehouse shelving with boxes"),
  truckStreet: photo("photo-1635774152029-17bf0a3e1cb4", "Truck on a city street in India"),
  truckGhat: photo("photo-1791216514247-8b2c908ffb23", "Truck on a mountain road in Malshej Ghat, India"),
};

/** Home hero (LCP image). */
export const heroImage: ImageAsset = { src: "/images/hero-skyline.jpg", alt: "Silhouette of an industrial plant and gantry crane against an evening sky", width: 2400, height: 1600 };

/** Category cover: the client's own products, small enough in the picture to survive the wide banner crop. */
const lineCover = (line: string, alt: string): ImageAsset => ({ src: `/images/products/lines/${line}.jpg`, alt, width: 1600, height: 1200 });

/** One photo per product line. Three lines have no client photo yet and use a stock photo. */
export const lineImages: Record<string, ImageAsset> = {
  "jerry-cans": lineCover("jerry-cans", "White Polyene jerry can with a carry handle"),
  barrels: lineCover("barrels-light", "Blue PolyLring barrel with the Polyene sticker"),
  "wide-mouth-containers": photos.jarsShelf,
  polysharps: lineCover("polysharps", "Blue and white Polysharps collectors with yellow labels"),
  "polychute-system": photos.towerCranes,
  polyfloat: lineCover("polyfloat", "Blue Polyfloat cube"),
  closures: photos.caps,
};

/** Polychute products show a building site, never a drawing or the product design. */
const sitePhotos = [photos.towerCranes, photos.craneLift, photos.siteAerial];

export const industryImages: Record<string, ImageAsset> = {
  chemicals: photos.lab,
  "dyes-pigments-paints": photos.paintCans,
  "pesticides-agrochemicals": photos.tractor,
  "petroleum-oils-greases": photos.motorOil,
  "food-edible-oils": photos.jarsShelf,
  "medical-hospitals": photos.hospitalRoom,
  "construction-infrastructure": photos.craneLift,
  "water-marine": photos.jettyLake,
};

/** Milestones, matched by year. */
export const milestoneImages: Record<string, ImageAsset> = {
  "1958": photos.emptyHall,
  "1960s": photos.tanks,
  "1970s": photos.machineRow,
  "1980s": photos.warehousePallets,
  "2005": photos.jettyLong,
  "2006-07": photos.tractorField,
  "2014": photos.largeMachine,
  "2018": photos.siteAerial,
  "2023": photos.capsTable,
};

/** Banner photos for inner pages, keyed by route. */
export const pageImages: Record<string, ImageAsset> = {
  "/products/": photos.cratesWarehouse,
  "/industries/": photos.warehousePallets,
  "/about/": photos.emptyHall,
  "/about/company-profile/": photos.factoryFloor,
  "/about/registration-directors/": photos.metalCeiling,
  "/about/corporate-video/": photos.machineRow,
  "/about/our-legacy/": photos.warehouseLit,
  "/about/founders-people/": photos.metalCeiling,
  "/about/endowment-lecture/": photos.lab,
  "/about/infrastructure/": photos.largeMachine,
  "/about/quality-certifications/": photos.inspection,
  "/about/clients-testimonials/": photos.towerCranes,
  "/about/awards-memberships/": photos.machineRow,
  "/about/sustainability-epr/": photos.bottlesCage,
  "/capabilities/": photos.inspection,
  "/capabilities/product-design-development/": photos.machineRow,
  "/capabilities/testing-quality-lab/": photos.labTubes,
  "/capabilities/pioneered-applications/": photos.jettyLong,
  "/resources/": photos.shelving,
  "/resources/product-datasheets/": photos.shelving,
  "/resources/brochure-catalogue/": photos.crates,
  "/resources/installation-guides/": photos.siteAerial,
  "/resources/faqs/": photos.forklift,
  "/resources/news-events/": photos.metalCeiling,
  "/contact/": photos.truckStreet,
  "/request-a-quote/": photos.forklift,
};

export const sectionImages = {
  why: photos.warehouseLit,
  legacy: photos.emptyHall,
  cta: photos.truckGhat,
  news: photos.metalCeiling,
};

/** Second photo inside About and Capabilities subpages, shown beside the opening text. */
export const contentImages: Record<string, ImageAsset> = {
  "/about/": photos.inspection,
  "/about/company-profile/": photos.emptyHall,
  "/about/registration-directors/": photos.shelving,
  "/about/corporate-video/": photos.largeMachine,
  "/about/our-legacy/": photos.machineRow,
  "/about/founders-people/": photos.inspection,
  "/about/endowment-lecture/": photos.labTubes,
  "/about/infrastructure/": photos.factoryFloor,
  "/about/quality-certifications/": photos.lab,
  "/about/clients-testimonials/": photos.craneLift,
  "/about/awards-memberships/": photos.warehouseLit,
  "/about/sustainability-epr/": photos.crates,
  "/capabilities/product-design-development/": photos.inspection,
  "/capabilities/testing-quality-lab/": photos.lab,
  "/capabilities/pioneered-applications/": photos.siteAerial,
};

/**
 * The client's own product photos (1600 × 1200), in public/images/products/<name>-photo.jpg.
 * Jerry cans stand on the studio wall and floor, barrels on plain light blue. Other products show "Photo coming soon".
 */
const CLIENT_PHOTOS = new Set<string>([
  "0-5-l-jerry-can",
  "1-l-lube-jerry-can",
  "1-l-rectangular-jerry-can",
  "2-5-l-jerry-can",
  "5-l-jerry-can",
  "5-l-picnic-jerry-can",
  "5-l-stackable",
  "5-l-rectangular-box",
  "12-l-sitwell",
  "20-l-cylindrical",
  "20-l-stackable",
  "35-l-stackable",
  "10-l-sharps-collector",
  "10-l-glass-sharps-container",
  "polyfloat-cube",
]);

/** The client photographed one L-ring barrel. Every L-ring size and the 260 L barrel use it; the 100 L barrel has no photo yet. */
const BARREL_PHOTOS = ["polylring-front", "polylring-top"];

export function productImages(slug: string, name: string, line: string, index: number): ImageAsset[] {
  const photo = (file: string, alt: string): ImageAsset => ({ src: `/images/products/${file}-photo.jpg`, alt, width: 1600, height: 1200 });
  if (CLIENT_PHOTOS.has(slug)) return [photo(slug, `${name}, product photo on a plain studio background`)];
  if (line === "barrels" && slug !== "100-l-barrel") return BARREL_PHOTOS.map((file, i) => photo(file, `${name}, ${i ? "lying on its side with the two caps showing" : "front view"}`));
  if (line === "polychute-system") return [sitePhotos[index % sitePhotos.length]];
  return [];
}
