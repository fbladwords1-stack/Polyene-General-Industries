import { defineField, defineType } from "sanity";
import { imageWithAlt } from "./shared";

export const client = defineType({
  name: "client",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "sector", type: "string" }),
    imageWithAlt("logo", "Logo"),
    defineField({ name: "quote", type: "text", rows: 3 }),
    defineField({ name: "letter", title: "Recommendation letter", type: "file" }),
    defineField({ name: "order", type: "number" }),
  ],
});
