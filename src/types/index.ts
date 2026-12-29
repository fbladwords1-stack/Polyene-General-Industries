/** Illustration used as a neutral placeholder until client photography arrives. */
export type ArtKind =
  | "jerrycan"
  | "jerrycan-stack"
  | "jerrycan-rect"
  | "barrel"
  | "widemouth"
  | "sharps"
  | "chute"
  | "float"
  | "closure"
  | "factory";

export interface ImageAsset {
  src: string;
  alt: string; // required: descriptive alt text
  width: number;
  height: number;
}

export interface Seo {
  title?: string;
  description?: string;
  ogImage?: string;
  noindex?: boolean;
}

export interface ProductLine {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  audience: string;
  order: number;
  art: ArtKind;
  image?: ImageAsset;
  showComparison?: boolean;
  seo?: Seo;
}

export interface SpecRow {
  label: string;
  value: string;
}

export interface ProductSpecs {
  capacity?: string;
  material?: string;
  colour?: string;
  closureType?: string;
  weight?: string;
  dimensions?: string;
  extra?: SpecRow[];
}

export interface Product {
  slug: string;
  line: string; // ProductLine slug
  name: string;
  productCode?: string;
  /** Short code for the team. Not shown on the website. */
  code?: string;
  shortDescription: string;
  useCase: string;
  highlights?: string[]; // short benefit points from the source site
  images: ImageAsset[];
  art: ArtKind;
  capacityLitres?: number; // for filters and sorting
  specs: ProductSpecs;
  priceINR?: number;
  priceUnit?: string; // "piece", "metre", "sq. metre"
  moq?: string;
  priceOnRequest: boolean;
  pdOption: boolean;
  foodGrade: boolean;
  industries: string[]; // Industry slugs
  datasheet?: string; // PDF URL
  relatedProducts?: string[]; // Product slugs in the same line
  status: "active" | "hidden";
  note?: string; // internal note shown as a placeholder flag
  seo?: Seo;
}

export interface Industry {
  slug: string;
  name: string;
  intro: string;
  need: string;
  icon: ArtKind;
  image?: ImageAsset;
  toConfirm?: boolean;
  seo?: Seo;
}

export interface Client {
  name: string;
  logo?: ImageAsset;
  sector: string;
  quote?: string;
  letter?: string; // file URL
  order: number;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  image?: ImageAsset;
  art?: ArtKind;
}

export interface Award {
  year: string;
  title: string;
  description: string;
}

export interface Download {
  title: string;
  file?: string;
  type: "datasheet" | "brochure" | "guide";
  productLine?: string;
}

export interface NewsItem {
  slug: string;
  title: string;
  date?: string; // ISO date when known
  dateLabel: string; // what we can honestly say, e.g. "2024"
  kind?: "Exhibition" | "Endowment Lecture" | "Training" | "Company news";
  summary: string;
  body: string[];
  /** Card photo. [CLIENT TO PROVIDE: real event photos] */
  cover?: ImageAsset;
  /** Event programme, in order. */
  programme?: { time: string; item: string }[];
  /** Hashtags from the original post, without the # sign. */
  tags?: string[];
  images?: ImageAsset[];
  /** Saved in the admin but not shown on the site. */
  hidden?: boolean;
  seo?: Seo;
}

export interface Faq {
  question: string;
  answer: string;
  category: "Ordering" | "Delivery" | "Products" | "Poly Dispenser";
  order: number;
}

/** Flexible content blocks for About, Capabilities and Resources pages. */
export type ContentBlock =
  | { type: "text"; heading?: string; body: string[] }
  | { type: "list"; heading?: string; intro?: string; items: string[]; columns?: 2 | 3 }
  | { type: "facts"; heading?: string; items: SpecRow[] }
  | { type: "placeholder"; heading?: string; note: string }
  | { type: "timeline" }
  | { type: "awards" }
  | { type: "clients" }
  | { type: "downloads"; filter: Download["type"] }
  | { type: "faqs" }
  | { type: "links"; heading?: string; items: { label: string; href: string; description?: string }[] }
  | { type: "video"; heading?: string; youtubeId: string; title: string; caption?: string }
  | { type: "documents"; heading?: string; intro?: string; items: DocumentScan[] };

/** A scanned letter or certificate shown as a paper thumbnail that opens full size. */
export interface DocumentScan {
  src: string;
  width: number;
  height: number;
  alt: string;
  from: string;
  title: string;
  year: string;
}

export interface ContentPage {
  slug: string;
  section: "about" | "capabilities" | "resources";
  title: string;
  kicker: string;
  intro: string;
  /** Banner photo on Resources pages, photo beside the opening text on the others. */
  photo?: ImageAsset;
  blocks: ContentBlock[];
  seo?: Seo;
}

export interface LegalPage {
  slug: string;
  title: string;
  sections: { heading: string; body: string[] }[];
}

export interface SiteSettings {
  name: string;
  legalName: string;
  tagline: string;
  foundingYear: number;
  address: {
    street: string;
    locality: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  email: string;
  enquiryEmail: string;
  indiamartUrl: string;
  mapEmbedUrl: string;
  social: { label: string; href: string }[];
  /** For example "2 hours". Fills "We reply within ...". */
  replyTime: string;
  capabilitiesEnabled: boolean;
}
