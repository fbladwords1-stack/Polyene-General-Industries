import { defineField, defineType } from "sanity";
import { artOptions, imageWithAlt } from "./shared";

export const milestone = defineType({
  name: "milestone",
  title: "Legacy milestone",
  type: "document",
  fields: [
    defineField({ name: "year", type: "string", description: "e.g. 1958, 1980s, 2006-07", validation: (r) => r.required() }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 3 }),
    imageWithAlt("image", "Image"),
    defineField({ name: "art", title: "Placeholder illustration", type: "string", options: { list: artOptions } }),
    defineField({ name: "order", type: "number" }),
  ],
});
