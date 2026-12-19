import { defineField, defineType } from "sanity";

export const download = defineType({
  name: "download",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "file", type: "file", options: { accept: "application/pdf" } }),
    defineField({ name: "type", type: "string", options: { list: ["datasheet", "brochure", "guide"] }, validation: (r) => r.required() }),
    defineField({ name: "productLine", type: "reference", to: [{ type: "productLine" }] }),
  ],
});
