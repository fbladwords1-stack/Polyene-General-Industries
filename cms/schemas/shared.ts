import { defineField } from "sanity";

export const artOptions = [
  "jerrycan", "jerrycan-stack", "jerrycan-rect", "barrel", "widemouth", "sharps", "chute", "float", "closure", "factory",
];

export const seoField = defineField({
  name: "seo",
  title: "SEO",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({ name: "title", type: "string", description: "Page title. Leave empty to use the name.", validation: (r) => r.max(60) }),
    defineField({ name: "description", type: "text", rows: 3, validation: (r) => r.max(160) }),
    defineField({ name: "ogImage", title: "Social sharing image", type: "image" }),
    defineField({ name: "noindex", title: "Hide from search engines", type: "boolean", initialValue: false }),
  ],
});

/** Image with a required alt text. */
export const imageWithAlt = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "image",
    options: { hotspot: true },
    fields: [
      defineField({
        name: "alt",
        title: "Alt text",
        type: "string",
        description: "Describe the photo, e.g. \"20 L stackable jerry can in natural HDPE, front view\".",
        validation: (r) => r.required(),
      }),
    ],
  });
