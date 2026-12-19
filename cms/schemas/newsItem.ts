import { defineField, defineType } from "sanity";
import { imageWithAlt, seoField } from "./shared";

export const newsItem = defineType({
  name: "newsItem",
  title: "News item",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", type: "slug", options: { source: "title" }, validation: (r) => r.required() }),
    defineField({ name: "date", type: "date" }),
    defineField({ name: "dateLabel", title: "Date as shown (if no exact date)", type: "string" }),
    defineField({ name: "summary", type: "text", rows: 2, validation: (r) => r.required().max(200) }),
    defineField({ name: "body", type: "array", of: [{ type: "text" }], description: "One entry per paragraph." }),
    defineField({ name: "images", type: "array", of: [imageWithAlt("image", "Image")] }),
    seoField,
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
});
