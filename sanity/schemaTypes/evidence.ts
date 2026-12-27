import { defineArrayMember, defineField, defineType } from "sanity";

const evidenceClassifications = [
  "Observed",
  "Reported",
  "Estimated",
  "Assumed",
  "Disputed",
];

export const source = defineType({
  name: "source",
  title: "Source register entry",
  type: "document",
  fields: [
    defineField({
      name: "sourceId",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publisher",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publicationDate",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "accessedAt",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "url",
      type: "url",
      validation: (rule) => rule.required().uri({ scheme: ["http", "https"] }),
    }),
    defineField({
      name: "sourceType",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "supportedClaimIds",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
    }),
    defineField({
      name: "classification",
      type: "string",
      options: { list: evidenceClassifications },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "limitations", type: "text", rows: 4 }),
  ],
  preview: { select: { title: "title", subtitle: "publisher" } },
});

export const claim = defineType({
  name: "claim",
  title: "Thesis claim",
  type: "document",
  fields: [
    defineField({
      name: "claimId",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "text",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "status",
      type: "string",
      options: {
        list: [
          "Supported but incomplete",
          "Working hypothesis",
          "Contested",
          "Unresolved",
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "evidenceStandard",
      type: "text",
      rows: 3,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "supportingEvidence", type: "text", rows: 4 }),
    defineField({ name: "contradictingEvidence", type: "text", rows: 4 }),
    defineField({
      name: "lastReviewed",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "sources",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "source" }] })],
    }),
    defineField({
      name: "relatedArticle",
      type: "reference",
      to: [{ type: "article" }],
    }),
  ],
  preview: { select: { title: "text", subtitle: "claimId" } },
});

export const assumption = defineType({
  name: "assumption",
  title: "Assumption log entry",
  type: "document",
  fields: [
    defineField({
      name: "assumptionId",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "label",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "classification",
      type: "string",
      options: { list: evidenceClassifications },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "currentValue",
      type: "text",
      rows: 4,
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "rationale", type: "text", rows: 4 }),
    defineField({
      name: "revisions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({
              name: "previous",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "revised",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "reason",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "evidence",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "impact",
              type: "text",
              rows: 3,
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: "date",
              type: "datetime",
              validation: (rule) => rule.required(),
            }),
          ],
        }),
      ],
    }),
  ],
  preview: { select: { title: "label", subtitle: "assumptionId" } },
});
