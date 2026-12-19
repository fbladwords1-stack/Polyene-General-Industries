import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", initialValue: "Polyene" }),
    defineField({ name: "legalName", type: "string", initialValue: "Polyene General Industries Private Limited" }),
    defineField({ name: "tagline", type: "string" }),
    defineField({ name: "foundingYear", type: "number", initialValue: 1958 }),
    defineField({
      name: "address",
      type: "object",
      fields: ["street", "locality", "city", "region", "postalCode", "country"].map((n) => defineField({ name: n, type: "string" })),
    }),
    defineField({ name: "phone", type: "string" }),
    defineField({ name: "email", type: "string" }),
    defineField({ name: "enquiryEmail", title: "Enquiry email (receives quote requests)", type: "string" }),
    defineField({ name: "indiamartUrl", title: "IndiaMART store URL", type: "url" }),
    defineField({ name: "mapEmbedUrl", type: "url" }),
    defineField({
      name: "social",
      type: "array",
      of: [{ type: "object", fields: [{ name: "label", type: "string" }, { name: "href", type: "url" }] }],
    }),
    defineField({
      name: "capabilitiesEnabled",
      title: "Show Capabilities section",
      type: "boolean",
      initialValue: false,
      description: "Keep off until design team and lab content is ready.",
    }),
  ],
});
