import { defineArrayMember, defineField, defineType } from "sanity";

export const article = defineType({
  name: "article",
  title: "Editorial article",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "section",
      type: "string",
      options: {
        list: [
          { title: "Research", value: "research" },
          { title: "Sovereign Builder", value: "sovereign-builder" },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publicationStatus",
      type: "string",
      options: { list: ["draft", "forthcoming", "published", "revised"] },
      initialValue: "draft",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "decisionQuestion",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "currentAnswer", type: "text", rows: 4 }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required().max(280),
    }),
    defineField({ name: "publishedAt", type: "datetime" }),
    defineField({ name: "updatedAt", type: "datetime" }),
    defineField({
      name: "readingMinutes",
      type: "number",
      validation: (rule) => rule.min(1).max(120),
    }),
    defineField({
      name: "supportingArguments",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "unresolvedRisk", type: "text", rows: 3 }),
    defineField({
      name: "body",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              type: "string",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({ name: "countercase", type: "text", rows: 5 }),
    defineField({
      name: "openItems",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({ name: "nextAction", type: "text", rows: 2 }),
    defineField({
      name: "requiresSources",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "sources",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "source" }] })],
    }),
    defineField({
      name: "investigation",
      type: "reference",
      to: [{ type: "investigation" }],
    }),
    defineField({ name: "illustrative", type: "boolean", initialValue: false }),
    defineField({
      name: "executiveBrief",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({ name: "socialImage", type: "image" }),
    defineField({
      name: "corrections",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "date",
              type: "datetime",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "summary",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "impact", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "publicationChecklist",
      type: "object",
      fields: [
        defineField({
          name: "sourcesReviewed",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "countercaseReviewed",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "confidentialityReviewed",
          type: "boolean",
          initialValue: false,
        }),
        defineField({
          name: "disclosuresReviewed",
          type: "boolean",
          initialValue: false,
        }),
      ],
    }),
  ],
  validation: (rule) =>
    rule.custom((document) => {
      if (
        !document ||
        !["published", "revised"].includes(String(document.publicationStatus))
      )
        return true;
      if (!document.currentAnswer)
        return "Published articles require a current answer.";
      if (!document.countercase)
        return "Published articles require a substantive countercase.";
      if (
        document.requiresSources &&
        (!Array.isArray(document.sources) || document.sources.length === 0)
      )
        return "This article requires at least one dated source.";
      if (!document.publishedAt)
        return "Published articles require a publication date.";
      return true;
    }),
  preview: {
    select: {
      title: "title",
      subtitle: "decisionQuestion",
      media: "socialImage",
    },
  },
});
