import { defineField, defineType } from "sanity";
import { artOptions, imageWithAlt, seoField } from "./shared";

export const industry = defineType({
  name: "industry",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({ name: "need", title: "Buyer's need (one line)", type: "string" }),
    defineField({ name: "intro", type: "text", rows: 3 }),
    defineField({ name: "icon", type: "string", options: { list: artOptions } }),
    imageWithAlt("image", "Image"),
    defineField({ name: "order", type: "number" }),
    seoField,
  ],
});
