import { createClient } from "@sanity/client";
import { sanitySettingsFromEnvironment } from "../app/sanity/config";

const { projectId, dataset, editorToken } = sanitySettingsFromEnvironment(
  process.env,
);
if (!projectId || !dataset || !editorToken) {
  throw new Error("Sanity project, dataset, and editor token are required.");
}

const client = createClient({
  projectId,
  dataset,
  token: editorToken,
  apiVersion: process.env.SANITY_API_VERSION || "2026-12-27",
  useCdn: false,
});
const accessedAt = new Date().toISOString().slice(0, 10);
const sources = [
  {
    id: "estruxture-financing-2025",
    title:
      "eStruxture Secures $1.35B Financing to Expand and Power Canada’s Digital Infrastructure",
    publisher: "eStruxture Data Centers",
    publicationDate: "2025-07-30",
    url: "https://www.estruxture.com/press-releases/estruxture-secures-1.35b-financing-to-expand-and-power-canadas-digital-infrastructure",
    sourceType: "Company disclosure",
    classification: "Observed",
    limitations:
      "Company announcement. It identifies the financing components and advisors but not note pricing, detailed covenants, tenant maturities, or accordion conditions.",
  },
  {
    id: "dbrs-estruxture-rating-2025",
    title:
      "Morningstar DBRS Finalizes Its Provisional Credit Ratings on eStruxture Issuer Limited Partnership at BBB With Stable Trends",
    publisher: "Morningstar DBRS",
    publicationDate: "2025-07-25",
    url: "https://dbrs.morningstar.com/research/459485/morningstar-dbrs-finalizes-its-provisional-credit-ratings-on-estruxture-issuer-limited-partnership-at-bbb-with-stable-trends",
    sourceType: "Credit-rating report",
    classification: "Observed",
    limitations:
      "Solicited rating based partly on management and internal documents unavailable to readers. Coverage ratios and repayment outcomes depend on forward-looking rating-case assumptions.",
  },
  {
    id: "cal3-calgary-herald-2024",
    title:
      "New $750M data centre to be built in Calgary area, the largest in Alberta",
    publisher: "Calgary Herald",
    publicationDate: "2024-10-30",
    url: "https://calgaryherald.com/opinion/columnists/varcoe-new-750m-data-centre-built-calgary-area-largest-alberta",
    sourceType: "News report",
    classification: "Reported",
    limitations:
      "Early project description. Construction timing, delivery, costs, leasing, and power availability require current project-level verification.",
  },
  {
    id: "estruxture-upsize-2026",
    title:
      "eStruxture Secures $150M Additional Financing to Expand and Power Canada’s Digital Infrastructure",
    publisher: "eStruxture Data Centers",
    publicationDate: "2026-03-25",
    url: "https://www.estruxture.com/press-releases/estruxture-secures-150m-additional-financing-to-expand-and-power-canadas-digital-infrastructure",
    sourceType: "Company disclosure",
    classification: "Disputed",
    limitations:
      "The announcement states C$1.55B of total ABS and DevCo debt. The original C$1.35B components plus this C$150M issuance total C$1.50B, so the aggregate requires a reconciled breakdown.",
  },
] as const;

for (const source of sources) {
  await client.createOrReplace({
    _id: `drafts.source-${source.id}`,
    _type: "source",
    sourceId: source.id,
    title: source.title,
    publisher: source.publisher,
    publicationDate: source.publicationDate,
    accessedAt,
    url: source.url,
    sourceType: source.sourceType,
    supportedClaimIds: [],
    classification: source.classification,
    limitations: source.limitations,
  });
}

let blockIndex = 0;
const block = (text: string, style = "normal") => ({
  _type: "block",
  _key: `estruxture-block-${++blockIndex}`,
  style,
  markDefs: [],
  children: [{ _type: "span", _key: `span-${blockIndex}`, text, marks: [] }],
});
const sections = [
  {
    heading: "Start with the capital stack, not the headline",
    paragraphs: [
      "eStruxture’s July 2025 announcement combines two different sources of debt capacity. The first is C$750M of asset-backed securities issued against an operating portfolio. The second is a development-company revolving credit facility of up to C$600M. Only C$300M of that facility was underwritten at announcement; the other C$300M was an accordion available as needed. Treating the full C$1.35B as cash already drawn would overstate what the announcement establishes.",
      "Guggenheim Securities led the ABS structuring, with Scotiabank and National Bank also involved in the securitization and development facility. These lenders and noteholders supply capital before equity receives residual value. Their claims are supported by contract revenue, security, reserves, and a cash-flow waterfall—not by AI demand in the abstract.",
    ],
  },
  {
    heading: "Who gets paid first",
    paragraphs: [
      "Morningstar DBRS reports that the ABS notes are serviced by contract payments from approximately 390 tenants across six wholesale-focused colocation data centres: three in Montréal, two in Calgary, and one in Toronto. The structure includes a comprehensive security package, a six-month interest-service reserve account, a cash-flow waterfall, and a restricted-payment test with a minimum DSCR of 1.25x.",
      "The notes have a 30-year legal maturity, but the more important date is the anticipated repayment date five years after closing. The first five years are interest-only. After that, available cash is swept to principal until the notes are refinanced or repaid. A failure to refinance does not itself trigger default under the described soft-refinance structure; it changes where the cash goes. That protection for noteholders is also a limitation for equity: cash can remain inside the structure instead of funding new expansion.",
    ],
  },
  {
    heading: "What supports the credit",
    paragraphs: [
      "The operating portfolio has genuine strengths. DBRS cites a mixture of approximately 38% hyperscale, 34% wholesale, and 28% enterprise contracts, regional and industry diversity, and historically low churn. The BBB ratings have stable trends. DBRS calculates a minimum DSCR of approximately 1.94x before the anticipated repayment date and a refinance project-life coverage ratio of approximately 1.43x through 2055.",
      "The stress case is also informative. DBRS says cash flows up to 45% below management’s assumptions would still be sufficient to amortize the debt fully. This is meaningful downside analysis, but it belongs to the rating case and its assumptions. It does not guarantee tenant renewals, site leases, asset values, or refinancing terms.",
    ],
  },
  {
    heading: "Where the risk returns",
    paragraphs: [
      "DBRS identifies recontracting as the key transaction risk. Initial tenant terms commonly average one to five years before renewal options, so customers can leave or demand concessions as their capacity needs change. Approximately 40.5% of revenue comes from leasehold rather than fee-simple sites, adding landlord-renewal risk. Technical obsolescence, competitive deterioration, and lower-rated or unrated counterparties complete the credit concerns.",
      "The five-year refinancing assumption creates a separate vulnerability. DBRS explicitly notes material refinancing risk from high remaining leverage and future interest rates. A BBB rating and a 30-year legal maturity do not remove that risk; they describe how the structure addresses it. The walk-away question for new capital is therefore not simply whether the notes are investment grade, but which assumptions would have to remain true through renewal, refinancing, and the next development cycle.",
    ],
  },
  {
    heading: "What CAL-3 adds—and what it does not prove",
    paragraphs: [
      "The Alberta project gives the financing a relevant development context. In October 2024, eStruxture announced a C$750M, 90 MW facility in Rocky View County near Calgary, with power contracted from the Alberta grid and operations then expected by the end of 2026. The Calgary Herald reported a roughly 24-month build cycle and an early modular design.",
      "Those details do not prove that the operating ABS portfolio funds CAL-3 specifically, that the full development facility was drawn, or that construction and lease-up risks disappeared. The operating-asset securitization and new-project financing must be evaluated separately. Power contracted is a meaningful project input, but it is not the same as energization, tenant acceptance, or debt service on a new asset.",
    ],
  },
  {
    heading: "The follow-up evidence and the walk-away price",
    paragraphs: [
      "A March 2026 company announcement added C$150M of ABS issuance and described total ABS and DevCo debt as C$1.55B. The original C$1.35B components plus C$150M total C$1.50B, so the aggregate requires reconciliation before it can be used in a capital-stack model. Continued market access is useful evidence; an unexplained total is not a substitute for the underlying schedule.",
      "Before assigning a walk-away price, I would verify the offering memorandum, note pricing and yields, advance rates, management and rating-case DSCRs, tenant concentration and maturity schedules, site-lease expiries, accordion conditions, and the amount actually drawn. For CAL-3, I would separately verify energization, construction status, tenant commitments, and the funding link to the ABS or DevCo programs. Until then, the financing demonstrates substantial debt capacity and equally specific renewal and refinancing constraints—not a blanket validation of AI-infrastructure leverage.",
    ],
  },
];

await client.createOrReplace({
  _id: "drafts.estruxture-abs-teardown",
  _type: "article",
  title: "What eStruxture’s C$1.35B Financing Actually Funds",
  slug: { _type: "slug", current: "estruxture-abs-financing-teardown" },
  section: "research",
  publicationStatus: "draft",
  decisionQuestion:
    "What does eStruxture’s C$1.35B financing reveal about who funds AI-ready data centres—and who carries renewal and refinancing risk?",
  currentAnswer:
    "The financing expands debt capacity, but it does not remove recontracting, site-lease, technical-obsolescence, or five-year refinancing risk. The operating ABS portfolio and development facility must be evaluated separately.",
  excerpt:
    "The C$750M ABS is debt against six operating data centres; the C$600M development facility includes a conditional accordion. The difference matters.",
  updatedAt: new Date().toISOString(),
  readingMinutes: 8,
  supportingArguments: [
    "The C$750M ABS is backed by contract payments from six operating data centres and approximately 390 tenants.",
    "DBRS rates the notes BBB with stable trends, citing tenant diversity, low churn, security, reserves, and coverage profiles.",
    "The C$600M DevCo facility included C$300M underwritten and a further C$300M accordion, so headline capacity is not the same as cash drawn.",
    "Recontracting, site-lease renewal, technical change, and the five-year refinancing date remain explicit constraints.",
  ],
  unresolvedRisk:
    "Public documents do not provide every note covenant, tenant maturity, draw schedule, or development-facility condition required for a complete capital-stack model.",
  body: sections.flatMap((section) => [
    block(section.heading, "h2"),
    ...section.paragraphs.map((paragraph) => block(paragraph)),
  ]),
  countercase:
    "The bullish case is credible: sticky contracts, low churn, regional and tenant diversity, a comprehensive security package, and a soft-refinance cash sweep may justify investor demand and BBB ratings. DBRS also finds that substantially lower cash flows could still amortize the debt. Those protections make the structure resilient; they do not eliminate the shorter tenant terms, leverage, leased-site exposure, or future refinancing price that equity and new-project lenders must still underwrite.",
  openItems: [
    "Verify note pricing, yields, advance rates, covenant schedules, and amounts actually drawn.",
    "Obtain tenant concentration, contract maturity, renewal, and site-lease schedules.",
    "Reconcile the March 2026 C$1.55B headline with the C$1.50B arithmetic from the announced components.",
    "Verify CAL-3 energization, construction progress, tenant commitments, and any direct funding link to the ABS or DevCo programs.",
  ],
  nextAction:
    "Review the offering documents and project-level delivery evidence before comparing this financing with a hypothetical AI-data-centre project.",
  requiresSources: true,
  sources: sources.map((source, index) => ({
    _type: "reference",
    _key: `source-${index + 1}`,
    _ref: `drafts.source-${source.id}`,
  })),
  illustrative: false,
  publicationChecklist: {
    sourcesReviewed: false,
    countercaseReviewed: false,
    confidentialityReviewed: false,
    disclosuresReviewed: false,
  },
});

console.log(
  "Created or updated the eStruxture teardown and four source documents as drafts. Review them in Sanity Studio before publishing.",
);
