import { defineField, defineType } from "sanity";

export const award = defineType({
  name: "award",
  type: "document",
  fields: [
    defineField({ name: "year", type: "string", validation: (r) => r.required() }),
    defineField({ name: "title", type: "string", validation: (r) => r.required() }),
    defineField({ name: "description", type: "text", rows: 2 }),
    defineField({ name: "order", type: "number" }),
  ],
});
