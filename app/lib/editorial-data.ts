import type { Article, Investigation } from "./editorial-types";

export const articles: Article[] = [
  {
    slug: "the-mandate",
    title: "The Mandate",
    section: "research",
    publicationStatus: "published",
    decisionQuestion:
      "Can a hypothetical Alberta AI-data-centre project attract private debt and equity without relying on heroic assumptions?",
    currentAnswer:
      "Unallocated. The question is open; demand alone is insufficient evidence of financeability.",
    excerpt:
      "Why power-constrained AI infrastructure is worth underwriting, and what this investigation will require before capital can be allocated.",
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readingMinutes: 4,
    supportingArguments: [
      "Power delivery may constrain the project before demand can become revenue.",
      "Tenant quality and contract structure determine whether projected revenue is bankable.",
      "Construction and financing discipline determine whether downside capital is protected.",
    ],
    unresolvedRisk:
      "The difference between announced electrical capacity and power that is deliverable to a specific project remains unresolved.",
    body: [
      {
        heading: "The decision under evaluation",
        paragraphs: [
          "Investigation 001 evaluates a hypothetical Alberta AI-data-centre project. It does not represent a live transaction, a client, or an offering. The purpose is to learn whether a project with this profile could attract responsible private capital without depending on assumptions that conceal the downside.",
          "The analysis starts from the perspective of a cautious capital allocator. The intended reader is a practitioner who wants to inspect the decision process, identify weak evidence, and contribute relevant operating or financing knowledge.",
        ],
      },
      {
        heading: "The evidence standard",
        paragraphs: [
          "Material claims will be tied to dated public sources or explicitly labelled as reported, estimated, assumed, or disputed. Working beliefs are not conclusions. Each major claim must expose both supporting and contradicting evidence, including the absence of evidence where that absence matters.",
          "The final deliverable is a dated verdict: invest, invest only under stated conditions, or decline. Until that standard is met, the project remains unallocated—not yet ready for capital.",
        ],
      },
    ],
    countercase:
      "The constraint-first framing could undervalue credible demand, strategic tenants, or a power-delivery solution that is already well advanced. Those possibilities must be demonstrated with evidence rather than accepted as a substitute for it.",
    openItems: [
      "Identify project-level evidence for power delivery and interconnection.",
      "Establish what tenant contracts would be considered bankable by lenders.",
      "Build comparable project-cost and construction-delay evidence.",
    ],
    nextAction:
      "Investigate the difference between announced power and deliverable power.",
    sources: [],
    requiresSources: false,
    investigationSlug: "powering-intelligence",
    illustrative: true,
  },
  {
    slug: "announced-power-deliverable-power",
    title: "Announced Power Versus Deliverable Power",
    section: "research",
    publicationStatus: "forthcoming",
    decisionQuestion:
      "What evidence distinguishes announced electrical capacity from power deliverable to a specific project?",
    currentAnswer: "Research forthcoming.",
    excerpt: "The next research question in Investigation 001.",
    publishedAt: null,
    updatedAt: null,
    readingMinutes: null,
    supportingArguments: [],
    unresolvedRisk: "Project-level power delivery evidence.",
    body: [],
    countercase: "",
    openItems: [],
    nextAction: "Evidence gathering.",
    sources: [],
    requiresSources: true,
    investigationSlug: "powering-intelligence",
    illustrative: true,
  },
  {
    slug: "tenant-quality-bankable-revenue",
    title: "Tenant Quality and Bankable Revenue",
    section: "research",
    publicationStatus: "forthcoming",
    decisionQuestion:
      "Which tenant and contract characteristics can support project debt?",
    currentAnswer: "Research forthcoming.",
    excerpt: "A planned financing analysis in Investigation 001.",
    publishedAt: null,
    updatedAt: null,
    readingMinutes: null,
    supportingArguments: [],
    unresolvedRisk: "Contract and financing evidence.",
    body: [],
    countercase: "",
    openItems: [],
    nextAction: "Evidence gathering.",
    sources: [],
    requiresSources: true,
    investigationSlug: "powering-intelligence",
    illustrative: true,
  },
  ...[
    [
      "investment-office-before-capital",
      "Why I’m Building an Investment Office Before I Have the Capital",
    ],
    [
      "judgment-gets-you-trusted",
      "Credentials Get You Considered. Judgment Gets You Trusted.",
    ],
    [
      "become-an-originator",
      "The Goal Isn’t to Become Employable. It’s to Become an Originator.",
    ],
  ].map(([slug, title]): Article => ({
    slug,
    title,
    section: "sovereign-builder",
    publicationStatus: "forthcoming",
    decisionQuestion:
      "What does this career decision reveal about trust, judgment, or ownership?",
    currentAnswer: "Essay forthcoming.",
    excerpt:
      "A planned Sovereign Builder essay, grounded in actual work and career decisions.",
    publishedAt: null,
    updatedAt: null,
    readingMinutes: null,
    supportingArguments: [],
    unresolvedRisk: "The essay is still being developed.",
    body: [],
    countercase: "",
    openItems: [],
    nextAction: "Drafting and review.",
    sources: [],
    requiresSources: false,
    illustrative: true,
  })),
];

export const investigations: Investigation[] = [
  {
    slug: "powering-intelligence",
    number: "001",
    title: "Powering Intelligence",
    decisionQuestion:
      "Can a hypothetical Alberta AI-data-centre project attract private debt and equity without relying on heroic assumptions?",
    status: "Evidence gathering",
    workingConviction:
      "Demand alone does not make the project investable; power delivery, tenant quality, and construction discipline determine whether capital can enter safely.",
    currentVerdict: "Unallocated—not yet ready for capital",
    nextUnresolvedQuestion:
      "What separates announced power capacity from power that can actually be delivered to the project?",
    analystPerspective:
      "A cautious private-capital allocator evaluating whether downside risk is understood before projected returns.",
    decisionAudience:
      "Infrastructure, project-finance, private-credit, and private-company practitioners.",
    scope:
      "A hypothetical Alberta AI-data-centre project, evaluated through power, tenant revenue, construction, financing, and stakeholder incentives.",
    informationBoundaries:
      "Public, dated evidence only. No ATB client information, internal materials, non-public transaction information, or implication of institutional sponsorship.",
    deliverables: [
      "A public thesis ledger and assumption log",
      "A capital-stack analysis",
      "A reviewed breakpoint exhibit",
      "A dated, revisable investment verdict",
    ],
    claims: [
      {
        id: "C-001",
        text: "Power delivery is a primary constraint",
        status: "Supported but incomplete",
        evidenceStandard: "Requires project and interconnection evidence.",
        supportingEvidence:
          "Working editorial hypothesis; project-specific support has not yet been assembled.",
        contradictingEvidence:
          "A documented, timely power-delivery solution would weaken this constraint.",
        lastReviewed: "2026-12-27",
        relatedArticleSlug: "announced-power-deliverable-power",
      },
      {
        id: "C-002",
        text: "Tenant quality affects debt capacity",
        status: "Working hypothesis",
        evidenceStandard:
          "Requires financing documentation and contract analysis.",
        supportingEvidence: "The financing mechanism is under review.",
        contradictingEvidence:
          "Alternative revenue or guarantee structures could change the conclusion.",
        lastReviewed: "2026-12-27",
        relatedArticleSlug: "tenant-quality-bankable-revenue",
      },
      {
        id: "C-003",
        text: "Alberta has a durable project-cost advantage",
        status: "Contested",
        evidenceStandard: "Requires comparable project economics.",
        supportingEvidence: "No comparative cost base has yet been accepted.",
        contradictingEvidence:
          "Construction, power, and equipment costs may eliminate an apparent advantage.",
        lastReviewed: "2026-12-27",
      },
      {
        id: "C-004",
        text: "Demand can support projected utilization",
        status: "Unresolved",
        evidenceStandard: "Requires contract and demand evidence.",
        supportingEvidence: "No utilization assumption has been validated.",
        contradictingEvidence:
          "Weak tenant commitments or delayed delivery could undermine utilization.",
        lastReviewed: "2026-12-27",
      },
    ],
    assumptions: [
      {
        id: "A-001",
        label: "Project identity",
        classification: "Assumed",
        currentValue:
          "The case is hypothetical and does not represent a live project.",
        rationale:
          "Creates a bounded analytical exercise without implying a transaction exists.",
        revisions: [],
      },
      {
        id: "A-002",
        label: "Power delivery",
        classification: "Disputed",
        currentValue: "No deliverable-power date or capacity is accepted yet.",
        rationale: "Project and interconnection evidence is required.",
        revisions: [],
      },
      {
        id: "A-003",
        label: "Tenant utilization",
        classification: "Assumed",
        currentValue: "No numeric utilization case is published.",
        rationale: "Contract and demand evidence must precede a model.",
        revisions: [],
      },
      {
        id: "A-004",
        label: "Capital cost and delay",
        classification: "Assumed",
        currentValue: "No capital-cost overrun or delay inputs are published.",
        rationale: "Comparable evidence and a reviewed model are required.",
        revisions: [],
      },
      {
        id: "A-005",
        label: "Financing cost",
        classification: "Assumed",
        currentValue: "No financing rate is published.",
        rationale:
          "A future exhibit must distinguish sourced, estimated, and hypothetical inputs.",
        revisions: [],
      },
    ],
    capitalStack: [
      {
        name: "Developer",
        wants: "A deliverable project and sufficient equity value.",
        risk: "Development cost, delay, and execution.",
        walkAway: "Unfinanceable power, tenant, or construction terms.",
      },
      {
        name: "Tenant",
        wants:
          "Reliable capacity and economics aligned with its operating needs.",
        risk: "Delivery failure and inflexible commitments.",
        walkAway: "Unacceptable timing, reliability, or total occupancy cost.",
      },
      {
        name: "Construction lender",
        wants: "Controlled drawdown and a credible path to completion.",
        risk: "Cost overrun, delay, and weak completion support.",
        walkAway:
          "Unbounded exposure without adequate contingency or guarantees.",
      },
      {
        name: "Long-term lender",
        wants: "Predictable debt service from durable cash flow.",
        risk: "Revenue interruption and refinancing weakness.",
        walkAway: "Insufficient headroom under credible downside cases.",
      },
      {
        name: "Equity investor",
        wants: "Risk-adjusted ownership upside.",
        risk: "Residual losses after every senior claim.",
        walkAway:
          "Returns that depend on heroic assumptions or weak governance.",
      },
      {
        name: "Power supplier",
        wants: "Bankable demand and manageable delivery obligations.",
        risk: "Infrastructure commitment without dependable uptake.",
        walkAway:
          "Uncertain credit, timing, or responsibility for system costs.",
      },
      {
        name: "Government or regulator",
        wants: "Reliable system outcomes and accountable development.",
        risk: "Public infrastructure burden and policy failure.",
        walkAway:
          "Structures that transfer unreasonable costs or risks to the public.",
      },
    ],
    breakpointConsiderations: [
      {
        variable: "Construction delay",
        failureQuestion:
          "When does delay exhaust contingency and financing headroom?",
        classification: "Hypothetical",
      },
      {
        variable: "Capital-cost overrun",
        failureQuestion:
          "Which participant absorbs overruns, and when must new capital enter?",
        classification: "Hypothetical",
      },
      {
        variable: "Tenant utilization",
        failureQuestion:
          "What contracted utilization is required for sustainable debt service?",
        classification: "Hypothetical",
      },
      {
        variable: "Financing cost",
        failureQuestion:
          "Where does the cost of capital eliminate acceptable equity returns?",
        classification: "Hypothetical",
      },
      {
        variable: "Power-delivery delay",
        failureQuestion:
          "Which delay first breaks tenant, lender, or developer commitments?",
        classification: "Hypothetical",
      },
    ],
    verdicts: [
      {
        id: "V-001",
        decision: "Unallocated",
        rationale:
          "The investigation has not met the evidence standard for an investment decision.",
        conditions: [
          "Resolve deliverable power",
          "Establish bankable tenant revenue",
          "Review construction and financing downside",
        ],
        failedBeliefs: [],
        remainingUnknowns: [
          "Project-level power delivery",
          "Tenant commitments",
          "Comparable project economics",
        ],
        reopeningEvidence:
          "A complete, cited evidence base and reviewed model could support a formal invest, conditional-invest, or decline verdict.",
        date: "2026-12-27",
      },
    ],
    relatedArticleSlugs: [
      "the-mandate",
      "announced-power-deliverable-power",
      "tenant-quality-bankable-revenue",
    ],
    forthcomingInstallments: [
      {
        title: "The Bottleneck",
        description: "Why announced capacity and deliverable power differ.",
      },
      {
        title: "The Customer",
        description: "Why infrastructure depends on bankable revenue.",
      },
      {
        title: "The Capital Stack",
        description:
          "Who finances the project and what each participant demands.",
      },
      {
        title: "The Breakpoint",
        description:
          "Which delays, overruns, and utilization assumptions damage the case.",
      },
      {
        title: "The Verdict",
        description: "Invest, conditionally invest, or decline.",
      },
    ],
  },
];
