import type { CollectionKey } from "@/lib/cms/defaults";
import { aboutNav, mainNav, menuKey, resourcesNav, type NavItem } from "@/lib/constants";

/** Describes every admin form. Shared by the browser (to draw it) and the server (to check it). */
export type Option = { value: string; label: string };
export type Field = {
  /** Dot path inside the item, e.g. "specs.capacity". */
  name: string;
  label: string;
  type:
    | "text" | "textarea" | "paragraphs" | "lines" | "tags" | "number" | "checkbox" | "select" | "multiselect"
    | "image" | "images" | "file" | "objects" | "blocks" | "slug" | "link" | "date";
  help?: string;
  required?: boolean;
  options?: Option[];
  optionsFrom?: "lines" | "industries";
  /** Fields of each row for "objects". */
  fields?: Field[];
  /** One word for the add button of "objects". */
  item?: string;
  /** Keep an empty list instead of removing the value. */
  keep?: boolean;
  half?: boolean;
};
export type Group = { title: string; fields: Field[] };

export interface CollectionDef {
  key: CollectionKey;
  label: string;
  one: string;
  intro: string;
  groups: Group[];
  /** Forms that differ per item, by its slug. */
  groupsBySlug?: Record<string, Group[]>;
  /** Item can be added and removed. */
  editable: boolean;
  /** Order on the site follows the order of the list. */
  sortable?: boolean;
  blank?: Record<string, unknown>;
}

const opts = (...v: string[]): Option[] => v.map((x) => ({ value: x, label: x }));
const ART: Option[] = [
  ["jerrycan", "Jerry can"], ["jerrycan-stack", "Stackable can"], ["jerrycan-rect", "Rectangular can"], ["barrel", "Barrel"],
  ["widemouth", "Wide-mouth container"], ["sharps", "Sharps collector"], ["chute", "Chute"], ["float", "Float"],
  ["closure", "Closure"], ["factory", "Factory"],
].map(([value, label]) => ({ value, label }));

const seo: Group = {
  title: "Google search (optional)",
  fields: [
    { name: "seo.title", label: "Page title", type: "text", help: "Leave empty to use the name." },
    { name: "seo.description", label: "Description", type: "textarea", help: "About 150 letters. Leave empty to use the short text." },
  ],
};
const slug: Field = { name: "slug", label: "Page address", type: "slug", required: true, help: "Small letters, numbers and hyphens. It cannot be changed after the first save, so old links keep working." };
const rows: Field[] = [
  { name: "label", label: "Label", type: "text", required: true, half: true },
  { name: "value", label: "Value", type: "text", required: true, half: true },
];
const heading: Field = { name: "heading", label: "Heading", type: "text" };

export const blockDefs: Record<string, { label: string; fields: Field[]; auto?: boolean }> = {
  text: { label: "Text", fields: [heading, { name: "body", label: "Paragraphs", type: "paragraphs", required: true, keep: true }] },
  list: { label: "Bullet list", fields: [heading, { name: "intro", label: "Intro", type: "textarea" }, { name: "items", label: "Points, one per line", type: "lines", required: true, keep: true }] },
  facts: { label: "Facts table", fields: [heading, { name: "items", label: "Rows", type: "objects", item: "row", fields: rows, keep: true }] },
  links: {
    label: "Links",
    fields: [heading, {
      name: "items", label: "Links", type: "objects", item: "link", keep: true,
      fields: [
        { name: "label", label: "Label", type: "text", required: true, half: true },
        { name: "href", label: "Link", type: "link", required: true, half: true },
        { name: "description", label: "Description", type: "text" },
      ],
    }],
  },
  video: {
    label: "YouTube video",
    fields: [
      heading,
      { name: "youtubeId", label: "YouTube video ID", type: "text", required: true, half: true, help: "The 11 letters after watch?v=" },
      { name: "title", label: "Title", type: "text", required: true, half: true },
      { name: "caption", label: "Caption", type: "text" },
    ],
  },
  documents: {
    label: "Letters and certificates",
    fields: [heading, { name: "intro", label: "Intro", type: "textarea" }, {
      name: "items", label: "Scans", type: "objects", item: "scan", keep: true,
      fields: [
        { name: "", label: "Scan", type: "image", required: true },
        { name: "from", label: "From", type: "text", required: true, half: true },
        { name: "year", label: "Year", type: "text", half: true },
        { name: "title", label: "Title", type: "text", required: true },
      ],
    }],
  },
  placeholder: { label: "Note: content still to come", fields: [heading, { name: "note", label: "Note shown on the page", type: "textarea", required: true }] },
  timeline: { label: "Legacy timeline", fields: [], auto: true },
  awards: { label: "Awards list", fields: [], auto: true },
  clients: { label: "Client list", fields: [], auto: true },
  faqs: { label: "FAQ list", fields: [], auto: true },
  downloads: { label: "Downloads list", fields: [], auto: true },
};
/** Blocks an editor can add. The automatic ones stay where the page already has them. */
export const addableBlocks = ["text", "list", "facts", "links", "video", "documents"];

const title: Field = { name: "title", label: "Heading", type: "textarea", required: true, help: "Put *stars* around words to colour them." };
/** Fields of one part of a main page, written as "part.field". */
const part = (at: string, name: string, fields: Field[]): Group => ({ title: name, fields: fields.map((f) => ({ ...f, name: `${at}.${f.name}` })) });
const words = (name: string, label: string, half = false): Field => ({ name, label, type: "text", required: true, half });
const long = (name: string, label: string): Field => ({ name, label, type: "textarea", required: true });
const pic = (label = "Photo"): Field => ({ name: "image", label, type: "image", required: true });
const plainTitle: Field = { ...title, type: "text", help: undefined };
const links = (list: NavItem[]): Field[] => list.map((n) => ({ ...words(menuKey(n.href), n.label, true), help: `Opens ${n.href}` }));
const pageBanner: Group[] = [{ title: "Top of the page", fields: [words("kicker", "Small label"), plainTitle, { ...long("intro", "Introduction"), help: "{count} becomes the number of products." }, { name: "image", label: "Banner photo", type: "image" }] }];

const mainPages: Record<string, Group[]> = {
  home: [
    part("hero", "Top of the page", [words("kicker", "Small label"), { ...title, help: "Press Enter where a new line should start." }, long("text", "Text"), words("button", "Button text"), pic("Photo shown before the videos start")]),
    part("range", "What we make", [title, long("text", "Text after the product count")]),
    part("industries", "Industries", [plainTitle]),
    part("who", "Who we are", [title, long("text", "Text"), pic(), words("caption", "Words under the photo")]),
    part("why", "Why Polyene", [title, long("text", "Text"), pic(), { name: "reasons", label: "Reasons", type: "objects", item: "reason", keep: true, fields: [words("title", "Title"), long("text", "Text")] }]),
    part("work", "Products at work", [plainTitle, { name: "items", label: "Examples", type: "objects", item: "example", required: true, keep: true, fields: [words("title", "Title"), long("text", "Text"), words("stat", "Big figure", true), words("label", "Words under the figure", true), { name: "href", label: "Link", type: "link", required: true }, pic()] }]),
  ],
  about: [
    part("hero", "Top of the page", [words("kicker", "Small label"), plainTitle, long("intro", "Introduction"), pic()]),
    part("story", "Our story", [title, { name: "body", label: "Paragraphs", type: "paragraphs", required: true, keep: true }, { name: "photos", label: "Photos", type: "images", keep: true }, { name: "facts", label: "Facts", type: "objects", item: "fact", keep: true, fields: [words("value", "Big figure", true), words("title", "Title", true), long("text", "Text")] }]),
    part("legacy", "Our legacy", [title, long("text", "Text"), words("year", "Year", true), words("yearText", "Words under the year", true), words("countText", "Words under the number of milestones"), pic()]),
    part("reach", "Who we supply", [words("label", "Card label"), long("text", "Card text"), { name: "number", label: "Number", type: "number", required: true, half: true }, words("numberText", "Words under the number", true), title, pic()]),
    part("people", "People", [title, long("text", "Text"),
      { name: "leaders", label: "Leaders", type: "objects", item: "person", keep: true, fields: [words("name", "Name", true), words("role", "Role", true), long("note", "About them")] },
      { name: "teams", label: "Teams", type: "objects", item: "team", keep: true, fields: [words("name", "Name", true), words("role", "What they do", true), long("note", "Text"), pic()] }]),
    part("practice", "How we work", [title]),
    part("clients", "Clients", [title, words("cardTitle", "Card heading"), long("cardText", "Card text")]),
    part("awards", "Awards", [title, long("text", "Text in the last box")]),
  ],
  menu: [part("main", "Main menu", links(mainNav.filter((n) => !n.hidden))), part("about", "About Us menu", links(aboutNav)), part("resources", "Resources menu", links(resourcesNav))],
  search: [{ title: "Other names", fields: [{ name: "names", label: "When someone types one of these, the search also looks for the Polyene name", type: "objects", item: "word", keep: true, fields: [words("word", "They type", true), words("means", "Show results for", true)] }] }],
  talk: [{ title: "Let's talk band", fields: [plainTitle, long("text", "Text"), pic()] }],
};

export const collections: CollectionDef[] = [
  {
    key: "site", label: "Main pages", one: "page", editable: false, intro: "Headings, texts and photos of the home page, the About page and the page banners.",
    groups: pageBanner, groupsBySlug: mainPages,
  },
  {
    key: "products", label: "Products", one: "product", editable: true, sortable: true,
    intro: "Every product, inside its category. Drafts stay here and do not show on the website.",
    blank: { images: [], specs: {}, pdOption: false, foodGrade: false, industries: [], status: "active", priceOnRequest: true, art: "jerrycan" },
    groups: [
      {
        title: "Basics",
        fields: [
          { name: "name", label: "Product name", type: "text", required: true }, slug,
          { name: "line", label: "Category", type: "select", optionsFrom: "lines", required: true, half: true },
          { name: "code", label: "Short code", type: "text", half: true, help: "Only for the team, up to 8 letters and numbers. Leave empty to get the next one." },
          { name: "shortDescription", label: "Short description", type: "textarea", required: true, help: "For Polychute, keep it simple: no drawings, design details or detailed specs." },
          { name: "useCase", label: "What it is used for", type: "textarea", required: true },
          { name: "highlights", label: "Key points, one per line", type: "lines" },
        ],
      },
      { title: "Photos", fields: [{ name: "images", label: "Product photos", type: "images", keep: true, help: "The first photo is the main one." }, { name: "art", label: "Drawing shown when there is no photo", type: "select", options: ART, required: true }] },
      {
        title: "Price and order",
        fields: [
          { name: "priceOnRequest", label: "Price on request (hide the price)", type: "checkbox" },
          { name: "priceINR", label: "Price in rupees", type: "number", half: true },
          { name: "priceUnit", label: "Price per", type: "text", half: true, help: "For example: piece, metre" },
          { name: "moq", label: "Minimum order", type: "text", half: true },
          { name: "productCode", label: "Full product code", type: "text", half: true, help: "Polyene's own long code. It shows on the website." },
        ],
      },
      {
        title: "Details",
        fields: [
          { name: "capacityLitres", label: "Capacity in litres", type: "number", half: true, help: "Used for filters and sorting." },
          { name: "specs.capacity", label: "Capacity as shown", type: "text", half: true },
          { name: "specs.material", label: "Material", type: "text", half: true },
          { name: "specs.colour", label: "Colour", type: "text", half: true },
          { name: "specs.closureType", label: "Closure", type: "text", half: true },
          { name: "specs.weight", label: "Weight", type: "text", half: true },
          { name: "specs.dimensions", label: "Dimensions", type: "text" },
          { name: "specs.extra", label: "More rows", type: "objects", item: "row", fields: rows },
          { name: "foodGrade", label: "Food grade", type: "checkbox", half: true },
          { name: "pdOption", label: "Takes the Poly Dispenser cap", type: "checkbox", half: true },
          { name: "industries", label: "Industries", type: "multiselect", optionsFrom: "industries", keep: true },
          { name: "datasheet", label: "Datasheet (PDF)", type: "file" },
        ],
      },
      seo,
    ],
  },
  {
    key: "lines", label: "Product categories", one: "category", editable: true, sortable: true,
    intro: "The product families, such as Jerry Cans and Barrels.", blank: { art: "jerrycan" },
    groups: [
      {
        title: "Category",
        fields: [
          { name: "name", label: "Name", type: "text", required: true }, slug,
          { name: "tagline", label: "One line summary", type: "text", required: true },
          { name: "description", label: "Description", type: "textarea", required: true },
          { name: "audience", label: "Who uses it", type: "textarea", required: true },
          { name: "image", label: "Photo", type: "image" },
          { name: "art", label: "Drawing shown when there is no photo", type: "select", options: ART, required: true },
          { name: "showComparison", label: "Show the size comparison table", type: "checkbox" },
        ],
      },
      seo,
    ],
  },
  {
    key: "industries", label: "Industries", one: "industry", editable: true, sortable: true,
    intro: "The industries Polyene supplies.", blank: { icon: "jerrycan" },
    groups: [
      {
        title: "Industry",
        fields: [
          { name: "name", label: "Name", type: "text", required: true }, slug,
          { name: "need", label: "What this industry needs", type: "textarea", required: true },
          { name: "intro", label: "Introduction", type: "textarea", required: true },
          { name: "image", label: "Photo", type: "image" },
          { name: "icon", label: "Drawing", type: "select", options: ART, required: true },
          { name: "toConfirm", label: "Still to be confirmed by Polyene", type: "checkbox" },
        ],
      },
      seo,
    ],
  },
  {
    key: "news", label: "News and events", one: "news item", editable: true, sortable: true,
    intro: "Exhibitions, lectures, training and company news. The first item is the newest.", blank: { body: [], kind: "Company news" },
    groups: [
      {
        title: "News item",
        fields: [
          { name: "title", label: "Title", type: "text", required: true }, slug,
          { name: "kind", label: "Type", type: "select", options: opts("Exhibition", "Endowment Lecture", "Training", "Company news"), half: true, required: true },
          { name: "dateLabel", label: "Date as shown", type: "text", required: true, half: true, help: "For example: 2026, or March 2026" },
          { name: "date", label: "Exact date (if known)", type: "date", half: true },
          { name: "summary", label: "Summary", type: "textarea", required: true },
          { name: "body", label: "Full text", type: "paragraphs", required: true, keep: true },
          { name: "cover", label: "Main photo", type: "image" },
          { name: "images", label: "More photos", type: "images" },
          { name: "programme", label: "Programme", type: "objects", item: "row", fields: [
            { name: "time", label: "Time", type: "text", required: true, half: true }, { name: "item", label: "Session", type: "text", required: true, half: true }] },
          { name: "tags", label: "Tags", type: "tags", help: "Press Enter after each tag. The # is added for you." },
        ],
      },
      seo,
    ],
  },
  {
    key: "milestones", label: "Legacy timeline", one: "milestone", editable: true, sortable: true, intro: "The company history, oldest first.",
    groups: [{ title: "Milestone", fields: [
      { name: "year", label: "Year or decade", type: "text", required: true, half: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Text", type: "textarea", required: true },
      { name: "image", label: "Photo", type: "image" },
    ] }],
  },
  {
    key: "awards", label: "Awards", one: "award", editable: true, sortable: true, intro: "Awards and recognition.",
    groups: [{ title: "Award", fields: [
      { name: "year", label: "Year", type: "text", half: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "What it was given for", type: "textarea", required: true },
    ] }],
  },
  {
    key: "clients", label: "Clients", one: "client", editable: true, sortable: true, intro: "Client names and logos. Add only clients who have agreed to be named.",
    groups: [{ title: "Client", fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true },
      { name: "sector", label: "Sector", type: "text", required: true, half: true },
      { name: "logo", label: "Logo", type: "image" },
      { name: "quote", label: "Testimonial", type: "textarea", help: "Only the client's own words, with their permission." },
      { name: "letter", label: "Letter (PDF)", type: "file" },
    ] }],
  },
  {
    key: "faqs", label: "FAQs", one: "question", editable: true, sortable: true, intro: "Questions and answers.",
    groups: [{ title: "Question", fields: [
      { name: "category", label: "Topic", type: "select", options: opts("Ordering", "Delivery", "Products", "Poly Dispenser"), required: true },
      { name: "question", label: "Question", type: "text", required: true },
      { name: "answer", label: "Answer", type: "textarea", required: true },
    ] }],
  },
  {
    key: "downloads", label: "Downloads", one: "download", editable: true, sortable: true,
    intro: "Datasheets, brochures and guides. Without a file the site shows \"coming soon\".",
    groups: [{ title: "Download", fields: [
      { name: "title", label: "Title", type: "text", required: true },
      { name: "type", label: "Type", type: "select", required: true, half: true, options: [{ value: "datasheet", label: "Datasheet" }, { value: "brochure", label: "Brochure" }, { value: "guide", label: "Guide" }] },
      { name: "productLine", label: "Product line", type: "select", optionsFrom: "lines", half: true },
      { name: "file", label: "File (PDF)", type: "file" },
    ] }],
  },
  {
    key: "pages", label: "Pages", one: "page", editable: false,
    intro: "Every page of the website. Open a page, then choose the section to change.",
    groups: [
      { title: "Top of the page", fields: [
        { name: "kicker", label: "Small label", type: "text", required: true, half: true },
        { name: "title", label: "Heading", type: "text", required: true },
        { name: "intro", label: "Introduction", type: "textarea", required: true },
        { name: "photo", label: "Page photo", type: "image" },
      ] },
      { title: "Content", fields: [{ name: "blocks", label: "Sections", type: "blocks", keep: true }] },
      seo,
    ],
  },
  {
    key: "legal", label: "Legal pages", one: "page", editable: false, intro: "Privacy policy and terms of use.",
    groups: [{ title: "Sections", fields: [{ name: "sections", label: "Sections", type: "objects", item: "section", keep: true, fields: [
      { name: "heading", label: "Heading", type: "text", required: true },
      { name: "body", label: "Paragraphs", type: "paragraphs", required: true, keep: true },
    ] }] }],
  },
  {
    key: "settings", label: "Contact details", one: "contact details", editable: false, intro: "Shown in the footer, on the Contact page and in Google results.",
    groups: [
      { title: "Contact", fields: [
        { name: "phone", label: "Phone", type: "text", required: true, half: true },
        { name: "email", label: "Email", type: "text", required: true, half: true },
        { name: "enquiryEmail", label: "Email for enquiries", type: "text", required: true, half: true },
        { name: "replyTime", label: "Reply time", type: "text", required: true, half: true, help: "For example: 2 hours. Fills \"We reply within ...\" on every page and form." },
      ] },
      { title: "Address", fields: [
        { name: "legalName", label: "Company name", type: "text", required: true },
        { name: "address.street", label: "Street", type: "text", required: true },
        { name: "address.locality", label: "Area", type: "text", required: true, half: true },
        { name: "address.city", label: "City", type: "text", required: true, half: true },
        { name: "address.region", label: "State", type: "text", required: true, half: true },
        { name: "address.postalCode", label: "PIN code", type: "text", required: true, half: true },
      ] },
      { title: "Links", fields: [
        { name: "indiamartUrl", label: "IndiaMART page", type: "link", required: true },
        { name: "mapEmbedUrl", label: "Google map link", type: "link", required: true, help: "Must start with https://www.google.com/maps" },
        { name: "social", label: "Social pages", type: "objects", item: "page", keep: true, fields: [
          { name: "label", label: "Name", type: "text", required: true, half: true }, { name: "href", label: "Link", type: "link", required: true, half: true }] },
      ] },
    ],
  },
];

export const groupsFor = (def: CollectionDef, item: Record<string, unknown>) => def.groupsBySlug?.[String(item.slug)] ?? def.groups;
export const fieldsFor = (def: CollectionDef, item: Record<string, unknown>) => groupsFor(def, item).flatMap((g) => g.fields);

export const collectionDef = (key: string) => collections.find((c) => c.key === key);

/* ---------- reading and checking values ---------- */

type Obj = Record<string, unknown>;
export const getPath = (o: unknown, path: string): unknown =>
  path === "" ? o : path.split(".").reduce<unknown>((v, k) => (v && typeof v === "object" ? (v as Obj)[k] : undefined), o);

/** Returns a copy with the value set, or removed when undefined. */
export function setPath(o: Obj, path: string, value: unknown): Obj {
  if (path === "") return { ...o, ...(value as Obj) };
  const [k, ...rest] = path.split(".");
  const copy = { ...o };
  if (rest.length) {
    const child = setPath((copy[k] as Obj) ?? {}, rest.join("."), value);
    if (Object.keys(child).length || k === "specs") copy[k] = child; else delete copy[k];
  } else if (value === undefined) delete copy[k];
  else copy[k] = value;
  return copy;
}

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const okLink = (s: string) => /^\/(?![/\\])/.test(s) || /^(https?:\/\/|mailto:|tel:)[^\s]+$/i.test(s) || s.startsWith("#");
/** Only places the site can show photos from. */
const okImage = (s: string) => /^\/(?![/\\])[^\s?]+$/.test(s) || s.startsWith("https://images.unsplash.com/");

const text = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/\r\n/g, "\n").trim().slice(0, max) : "");
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v.slice(0, 200) : []);

function cleanImage(v: unknown) {
  const o = (v ?? {}) as Obj;
  const src = text(o.src, 500);
  if (!okImage(src)) return undefined;
  const size = (n: unknown, d: number) => (Number.isInteger(n) && (n as number) > 0 && (n as number) < 20000 ? (n as number) : d);
  return { src, alt: text(o.alt, 300), width: size(o.width, 1200), height: size(o.height, 800) };
}

export type Errors = Record<string, string>;

/**
 * Builds a clean item from what the browser sent. Only known fields are taken; anything the
 * form does not show is kept from the original item. Errors are keyed by field path.
 */
export function clean(fields: Field[], input: unknown, original: Obj, errors: Errors, at = ""): Obj {
  let out = original;
  for (const f of fields) {
    const raw = getPath(input, f.name);
    const key = at + (f.name || "src");
    let value: unknown;
    switch (f.type) {
      case "number": {
        const n = raw === "" || raw == null ? undefined : Number(raw);
        if (n !== undefined && (!Number.isFinite(n) || n < 0)) errors[key] = "Please enter a number.";
        else value = n;
        break;
      }
      case "checkbox": value = raw === true; break;
      case "tags":
      case "lines":
      case "paragraphs": value = list(raw).map((x) => text(x, 5000)).filter(Boolean); break;
      case "multiselect": value = [...new Set(list(raw).map((x) => text(x, 120)).filter((x) => SLUG.test(x)))]; break;
      case "select": {
        const v = text(raw, 120);
        if (v && f.options && !f.options.some((o) => o.value === v)) errors[key] = "Please choose from the list.";
        value = v || undefined;
        break;
      }
      case "image": {
        const img = cleanImage(raw);
        if (img && !img.alt) errors[`${key}.alt`] = "Please describe the photo in a few words.";
        value = img;
        break;
      }
      case "images":
        value = list(raw).map(cleanImage).filter((x) => x !== undefined);
        if ((value as { alt: string }[]).some((i) => !i.alt)) errors[key] = "Please describe each photo in a few words.";
        break;
      case "objects":
        value = list(raw).map((row, i) => clean(f.fields!, row, {}, errors, `${key}.${i}.`));
        break;
      case "blocks": {
        const old = list(getPath(original, f.name)) as Obj[];
        value = list(raw).flatMap((b, i) => {
          const type = text((b as Obj)?.type, 40);
          const def = blockDefs[type];
          if (!def) return [];
          // Settings the form does not show (such as the number of columns) come from the page as it was.
          const extra: Obj = { type };
          if (type === "list" && [2, 3].includes((b as Obj).columns as number)) extra.columns = (b as Obj).columns;
          if (type === "downloads") extra.filter = old.find((x) => x.type === type && x.filter === (b as Obj).filter)?.filter ?? "datasheet";
          return [clean(def.fields, b, extra, errors, `${key}.${i}.`)];
        });
        break;
      }
      default: {
        const v = text(raw, f.type === "textarea" ? 5000 : 500);
        if (v && f.type === "slug" && !SLUG.test(v)) errors[key] = "Use small letters, numbers and hyphens only.";
        if (v && (f.type === "link" || f.type === "file") && !okLink(v)) errors[key] = "Please enter a full link, starting with https://";
        if (v && f.type === "date" && !/^\d{4}-\d{2}-\d{2}$/.test(v)) errors[key] = "Please choose a date.";
        if (v && f.name === "mapEmbedUrl" && !/^https:\/\/(www|maps)\.google\.(com|co\.in)\/maps/.test(v)) errors[key] = "This must be a Google Maps link.";
        if (v && f.name === "youtubeId" && !/^[\w-]{11}$/.test(v)) errors[key] = "A YouTube video ID has 11 letters or numbers.";
        value = v || undefined;
      }
    }
    if (Array.isArray(value) && !value.length && !f.keep) value = undefined;
    if (f.required && (value === undefined || (Array.isArray(value) && !value.length))) errors[key] ??= "Please fill this in.";
    if (f.name === "") { if (value) out = { ...out, ...(value as Obj) }; }
    else out = setPath(out, f.name, value);
  }
  return out;
}
