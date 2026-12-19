import { defineField, defineType } from "sanity";
import { artOptions, imageWithAlt, seoField } from "./shared";

export const productLine = defineType({
  name: "productLine",
  title: "Product line",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "One-line summary", type: "string", validation: (r) => r.required().max(90) }),
    defineField({ name: "description", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "audience", title: "Who uses it", type: "text", rows: 2 }),
    imageWithAlt("heroImage", "Hero image"),
    defineField({ name: "art", title: "Placeholder illustration", type: "string", options: { list: artOptions } }),
    defineField({ name: "showComparison", title: "Show comparison table", type: "boolean", initialValue: false }),
    defineField({ name: "order", type: "number", validation: (r) => r.required() }),
    seoField,
  ],
  orderings: [{ title: "Order", name: "order", by: [{ field: "order", direction: "asc" }] }],
});
