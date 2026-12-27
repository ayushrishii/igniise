import { defineArrayMember, defineField, defineType } from "sanity";

export const investigation = defineType({
  name: "investigation",
  title: "Living investigation",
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
      name: "number",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "decisionQuestion",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "workingConviction", type: "text", rows: 4 }),
    defineField({
      name: "currentVerdict",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "executiveBrief",
      type: "file",
      options: { accept: "application/pdf" },
    }),
    defineField({ name: "nextUnresolvedQuestion", type: "text", rows: 3 }),
    defineField({ name: "analystPerspective", type: "text", rows: 3 }),
    defineField({ name: "decisionAudience", type: "text", rows: 3 }),
    defineField({ name: "scope", type: "text", rows: 4 }),
    defineField({ name: "informationBoundaries", type: "text", rows: 4 }),
    defineField({
      name: "deliverables",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "claims",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "claim" }] })],
    }),
    defineField({
      name: "assumptions",
      type: "array",
      of: [
        defineArrayMember({ type: "reference", to: [{ type: "assumption" }] }),
      ],
    }),
    defineField({
      name: "relatedArticles",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "article" }] })],
    }),
    defineField({
      name: "capitalStack",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "name",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "wants", type: "text", rows: 3 }),
            defineField({ name: "risk", type: "text", rows: 3 }),
            defineField({ name: "walkAway", type: "text", rows: 3 }),
          ],
        }),
      ],
    }),
    defineField({
      name: "breakpointConsiderations",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "variable",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "failureQuestion", type: "text", rows: 3 }),
            defineField({
              name: "classification",
              type: "string",
              initialValue: "Hypothetical",
              readOnly: true,
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "verdicts",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "verdictId",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "decision",
              type: "string",
              options: {
                list: [
                  "Unallocated",
                  "Invest",
                  "Invest only under stated conditions",
                  "Decline",
                ],
              },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "rationale", type: "text", rows: 4 }),
            defineField({
              name: "conditions",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "failedBeliefs",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({
              name: "remainingUnknowns",
              type: "array",
              of: [defineArrayMember({ type: "string" })],
            }),
            defineField({ name: "reopeningEvidence", type: "text", rows: 3 }),
            defineField({
              name: "date",
              type: "datetime",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "forthcomingInstallments",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "title",
              type: "string",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "description", type: "text", rows: 2 }),
          ],
        }),
      ],
    }),
  ],
  preview: { select: { title: "title", subtitle: "status" } },
});
