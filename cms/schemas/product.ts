import { defineField, defineType } from "sanity";
import { artOptions, imageWithAlt, seoField } from "./shared";

/**
 * Product. Price fields sit in their own group at the top so the client can
 * update prices weekly without touching anything else.
 */
export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  groups: [
    { name: "price", title: "Price & MOQ", default: true },
    { name: "content", title: "Content" },
    { name: "specs", title: "Specifications" },
    { name: "links", title: "Links & tags" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({ name: "name", type: "string", group: "content", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", group: "content", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "productLine", type: "reference", to: [{ type: "productLine" }], group: "content", validation: (r) => r.required() }),
    defineField({ name: "productCode", type: "string", group: "content" }),
    defineField({ name: "status", type: "string", group: "content", options: { list: ["active", "hidden"], layout: "radio" }, initialValue: "active" }),

    defineField({ name: "priceINR", title: "Price (₹)", type: "number", group: "price", validation: (r) => r.min(0) }),
    defineField({ name: "priceUnit", title: "Per", type: "string", group: "price", options: { list: ["piece", "metre", "sq. metre", "set"] }, initialValue: "piece" }),
    defineField({ name: "moq", title: "Minimum order (e.g. 3,000 pieces)", type: "string", group: "price" }),
    defineField({ name: "priceOnRequest", title: "Show \"Price on request\" instead of a price", type: "boolean", group: "price", initialValue: false }),

    defineField({ name: "shortDescription", type: "string", group: "content", validation: (r) => r.required().max(140) }),
    defineField({ name: "useCase", title: "Use case", type: "text", rows: 3, group: "content", validation: (r) => r.required() }),
    defineField({ name: "images", type: "array", group: "content", of: [imageWithAlt("image", "Image")] }),
    defineField({ name: "art", title: "Placeholder illustration", type: "string", group: "content", options: { list: artOptions } }),

    defineField({ name: "capacityLitres", title: "Capacity in litres (for filters)", type: "number", group: "specs" }),
    defineField({ name: "capacity", type: "string", group: "specs" }),
    defineField({ name: "material", type: "string", group: "specs" }),
    defineField({ name: "colour", type: "string", group: "specs" }),
    defineField({ name: "closureType", type: "string", group: "specs" }),
    defineField({ name: "weight", type: "string", group: "specs" }),
    defineField({ name: "dimensions", type: "string", group: "specs" }),
    defineField({
      name: "extraSpecs",
      title: "Other specifications",
      type: "array",
      group: "specs",
      of: [{ type: "object", fields: [{ name: "label", type: "string" }, { name: "value", type: "string" }] }],
    }),
    defineField({ name: "foodGrade", type: "boolean", group: "specs", initialValue: false }),
    defineField({
      name: "pdOption",
      title: "Poly Dispenser option",
      type: "boolean",
      group: "specs",
      initialValue: false,
      description: "Only for the 5 L, 20 L and 35 L Stackable Jerry Cans.",
    }),

    defineField({ name: "industries", type: "array", group: "links", of: [{ type: "reference", to: [{ type: "industry" }] }] }),
    defineField({ name: "datasheet", title: "Datasheet (PDF)", type: "file", group: "links", options: { accept: "application/pdf" } }),
    defineField({ name: "relatedProducts", type: "array", group: "links", of: [{ type: "reference", to: [{ type: "product" }] }] }),
    { ...seoField, group: "seo" },
  ],
  preview: {
    select: { title: "name", price: "priceINR", unit: "priceUnit", line: "productLine.name", onRequest: "priceOnRequest" },
    prepare: ({ title, price, unit, line, onRequest }) => ({
      title,
      subtitle: `${line ?? ""} · ${onRequest || price == null ? "Price on request" : `₹ ${price} / ${unit ?? "piece"}`}`,
    }),
  },
});
