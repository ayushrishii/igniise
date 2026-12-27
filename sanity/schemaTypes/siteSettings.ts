import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      initialValue: "igniise",
      readOnly: true,
    }),
    defineField({ name: "aboutBiography", type: "text", rows: 6 }),
    defineField({ name: "disclosureBoundaries", type: "text", rows: 6 }),
    defineField({
      name: "contactEmail",
      type: "string",
      validation: (rule) => rule.email(),
    }),
    defineField({
      name: "linkedInUrl",
      type: "url",
      validation: (rule) => rule.uri({ scheme: ["https"] }),
    }),
    defineField({
      name: "activeInvestigation",
      type: "reference",
      to: [{ type: "investigation" }],
    }),
  ],
});
