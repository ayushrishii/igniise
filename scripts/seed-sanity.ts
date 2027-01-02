import { createClient } from "@sanity/client";
import { articles, investigations } from "../app/lib/editorial-data";
import { sanitySettingsFromEnvironment } from "../app/sanity/config";

const {
  projectId,
  dataset,
  editorToken: token,
} = sanitySettingsFromEnvironment(process.env);
if (!projectId || !dataset || !token) {
  throw new Error(
    "SANITY_PROJECT_ID, SANITY_DATASET, and SANITY_EDITOR_TOKEN are required.",
  );
}

const client = createClient({
  projectId,
  dataset,
  token,
  apiVersion: process.env.SANITY_API_VERSION || "2026-12-27",
  useCdn: false,
});
const investigationId = "drafts.seed-powering-intelligence";
const articleId = (slug: string) => `drafts.seed-${slug}`;
const block = (text: string) => ({
  _type: "block",
  _key: crypto.randomUUID(),
  style: "normal",
  markDefs: [],
  children: [{ _type: "span", _key: crypto.randomUUID(), text, marks: [] }],
});

for (const article of articles) {
  await client.createOrReplace({
    _id: articleId(article.slug),
    _type: "article",
    title: article.title,
    slug: { _type: "slug", current: article.slug },
    section: article.section,
    publicationStatus:
      article.publicationStatus === "published"
        ? "draft"
        : article.publicationStatus,
    decisionQuestion: article.decisionQuestion,
    currentAnswer: article.currentAnswer,
    excerpt: article.excerpt,
    publishedAt: article.publishedAt
      ? new Date(article.publishedAt).toISOString()
      : undefined,
    updatedAt: article.updatedAt
      ? new Date(article.updatedAt).toISOString()
      : undefined,
    readingMinutes: article.readingMinutes ?? undefined,
    supportingArguments: article.supportingArguments,
    unresolvedRisk: article.unresolvedRisk,
    body: article.body.flatMap((section) =>
      "heading" in section
        ? [
            { ...block(section.heading), style: "h2" },
            ...section.paragraphs.map(block),
          ]
        : [],
    ),
    countercase: article.countercase,
    openItems: article.openItems,
    nextAction: article.nextAction,
    requiresSources: article.requiresSources,
    illustrative: true,
  });
}

for (const investigation of investigations) {
  for (const claim of investigation.claims) {
    await client.createOrReplace({
      _id: `drafts.seed-${claim.id.toLowerCase()}`,
      _type: "claim",
      claimId: claim.id,
      text: claim.text,
      status: claim.status,
      evidenceStandard: claim.evidenceStandard,
      supportingEvidence: claim.supportingEvidence,
      contradictingEvidence: claim.contradictingEvidence,
      lastReviewed: claim.lastReviewed,
    });
  }
  for (const assumption of investigation.assumptions) {
    await client.createOrReplace({
      _id: `drafts.seed-${assumption.id.toLowerCase()}`,
      _type: "assumption",
      assumptionId: assumption.id,
      label: assumption.label,
      classification: assumption.classification,
      currentValue: assumption.currentValue,
      rationale: assumption.rationale,
      revisions: assumption.revisions,
    });
  }
  await client.createOrReplace({
    _id: investigationId,
    _type: "investigation",
    title: investigation.title,
    slug: { _type: "slug", current: investigation.slug },
    number: investigation.number,
    decisionQuestion: investigation.decisionQuestion,
    status: investigation.status,
    workingConviction: investigation.workingConviction,
    currentVerdict: investigation.currentVerdict,
    nextUnresolvedQuestion: investigation.nextUnresolvedQuestion,
    analystPerspective: investigation.analystPerspective,
    decisionAudience: investigation.decisionAudience,
    scope: investigation.scope,
    informationBoundaries: investigation.informationBoundaries,
    deliverables: investigation.deliverables,
    claims: investigation.claims.map((claim) => ({
      _type: "reference",
      _key: claim.id,
      _ref: `drafts.seed-${claim.id.toLowerCase()}`,
    })),
    assumptions: investigation.assumptions.map((assumption) => ({
      _type: "reference",
      _key: assumption.id,
      _ref: `drafts.seed-${assumption.id.toLowerCase()}`,
    })),
    relatedArticles: investigation.relatedArticleSlugs.map((slug) => ({
      _type: "reference",
      _key: slug,
      _ref: articleId(slug),
    })),
    capitalStack: investigation.capitalStack,
    breakpointConsiderations: investigation.breakpointConsiderations,
    verdicts: investigation.verdicts.map((verdict) => ({
      ...verdict,
      verdictId: verdict.id,
      date: new Date(verdict.date).toISOString(),
    })),
    forthcomingInstallments: investigation.forthcomingInstallments,
  });
  await client
    .patch(articleId("the-mandate"))
    .set({ investigation: { _type: "reference", _ref: investigationId } })
    .commit();
}

console.log(
  `Seeded ${articles.length} articles and ${investigations.length} investigation as drafts. Review them in Sanity Studio before publishing.`,
);
