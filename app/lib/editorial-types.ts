import type { PortableTextBlock } from "@portabletext/types";

export type EditorialSection = "research" | "sovereign-builder";
export type PublicationStatus =
  "draft" | "forthcoming" | "published" | "revised";
export type EvidenceClassification =
  "Observed" | "Reported" | "Estimated" | "Assumed" | "Disputed";

export interface DownloadableFile {
  url: string;
  originalFilename?: string;
  size?: number;
}

export interface Source {
  id: string;
  title: string;
  publisher: string;
  publicationDate: string;
  accessedAt: string;
  url: string;
  sourceType: string;
  supportedClaimIds: string[];
  classification: EvidenceClassification;
  limitations: string;
}

export interface EditorialBlock {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  section: EditorialSection;
  publicationStatus: PublicationStatus;
  decisionQuestion: string;
  currentAnswer: string;
  excerpt: string;
  publishedAt: string | null;
  updatedAt: string | null;
  readingMinutes: number | null;
  supportingArguments: string[];
  unresolvedRisk: string;
  body: EditorialBlock[] | PortableTextBlock[];
  countercase: string;
  openItems: string[];
  nextAction: string;
  sources: Source[] | null;
  requiresSources: boolean;
  investigationSlug?: string;
  illustrative: boolean;
  executiveBrief?: DownloadableFile | null;
}

export interface ThesisClaim {
  id: string;
  text: string;
  status:
    | "Supported but incomplete"
    | "Working hypothesis"
    | "Contested"
    | "Unresolved";
  evidenceStandard: string;
  supportingEvidence: string;
  contradictingEvidence: string;
  lastReviewed: string;
  relatedArticleSlug?: string;
}

export interface AssumptionRevision {
  previous: string;
  revised: string;
  reason: string;
  evidence: string;
  impact: string;
  date: string;
}

export interface Assumption {
  id: string;
  label: string;
  classification: EvidenceClassification;
  currentValue: string;
  rationale: string;
  revisions: AssumptionRevision[];
}

export interface CapitalParticipant {
  name: string;
  wants: string;
  risk: string;
  walkAway: string;
}

export interface VerdictVersion {
  id: string;
  decision:
    | "Unallocated"
    | "Invest"
    | "Invest only under stated conditions"
    | "Decline";
  rationale: string;
  conditions: string[];
  failedBeliefs: string[];
  remainingUnknowns: string[];
  reopeningEvidence: string;
  date: string;
}

export interface Investigation {
  slug: string;
  number: string;
  title: string;
  decisionQuestion: string;
  status: string;
  workingConviction: string;
  currentVerdict: string;
  nextUnresolvedQuestion: string;
  analystPerspective: string;
  decisionAudience: string;
  scope: string;
  informationBoundaries: string;
  deliverables: string[];
  claims: ThesisClaim[];
  assumptions: Assumption[];
  capitalStack: CapitalParticipant[];
  breakpointConsiderations: {
    variable: string;
    failureQuestion: string;
    classification: "Hypothetical";
  }[];
  verdicts: VerdictVersion[];
  relatedArticleSlugs: string[];
  forthcomingInstallments: { title: string; description: string }[];
  executiveBrief?: DownloadableFile | null;
}
