# igniise — MVP Product Handover

**Handover recipient:** Kimi Codex  
**Document status:** Product definition approved for technical planning  
**Design status:** Awaiting explicit design instructions  
**Primary product:** Public investment-research platform and relationship engine  
**First flagship investigation:** Alberta AI Data Centre Financeability Case

---

## 0. Design Gate

**Do not make or implement visual-design decisions yet.** Typography, colours, art direction, imagery, motion language, detailed layout, and component styling will be supplied in a separate design handover.

Until that handover arrives, this document may be used for:

- Product architecture and route planning
- Content and data modelling
- Functional dependency assessment
- Publishing and subscription workflow planning
- Technical implementation planning

Do not substitute placeholder branding or an invented design system for the pending design brief.

---

## 1. Product Thesis

**igniise is an open investment office: a public deal lab, evolving body of investment judgment, and professional relationship engine disguised as a publication.**

It investigates how capital moves into real assets, private companies, and enduring ownership—and lets readers watch that judgment develop in real time.

The product is not:

- A generic finance blog
- A daily newsletter
- A stock-picking service
- A motivational personal-brand site
- A static resume with articles attached
- A paid community or content business at launch

The product’s central loop is:

> **Discover a consequential question → inspect the work → challenge the thesis → watch it improve → return for the verdict.**

The broader career loop is:

> **Active research produces evidence → evidence starts relevant conversations → conversations create trust → trust creates career and ownership opportunities.**

### Opening Proposition

> **I study how private capital finances the physical economy—and how trusted relationships become ownership.**

---

## 2. Product Objectives

### Primary Objective

Enable a relevant practitioner to discover Ayush’s work, evaluate his reasoning, follow an active investigation, and identify a natural reason to start a conversation.

### Secondary Objectives

1. Convert sustained learning into inspectable professional proof.
2. Build a focused audience around capital, infrastructure, private enterprise, and ownership.
3. Create a repeatable publishing workflow that does not interfere with CFA preparation or full-time professional development.
4. Accumulate a durable archive of research, revisions, and decision-making.
5. Generate qualified career, sponsorship, collaboration, and origination opportunities.

### Non-Goals for the MVP

- Maximizing page views or social followers
- Competing with financial-news outlets
- Selling subscriptions
- Building a large general-interest audience
- Publishing daily market commentary
- Creating a second full-time job

---

## 3. Audiences and Reader Jobs

### Primary Audience

Time-constrained practitioners, including:

- Energy and infrastructure investors
- Corporate, project-finance, and investment bankers
- Private-credit professionals
- Private-company owners and operators
- Wealth and family-office professionals
- Recruiters, mentors, collaborators, and potential sponsors

Within a few minutes, this reader must understand:

1. What is Ayush investigating?
2. Why is his thinking worth their time?
3. What conversation would be productive to have with him?

### Secondary Audience

Ambitious finance students and early-career professionals interested in career capital, private markets, wealth creation, and ownership.

This audience may support distribution and community, but the product must not optimize around generic self-improvement demand.

### Reader Jobs to Be Done

- Understand the active investigation quickly.
- Inspect evidence, assumptions, counterarguments, and conclusions.
- Follow an investigation without hunting through disconnected posts.
- Download a concise executive brief.
- Subscribe to selected content categories.
- Challenge an assumption or contribute relevant expertise.
- Contact Ayush when the work relates to a role, project, or transaction.

---

## 4. Editorial Architecture

The product has two distinct but mutually reinforcing editorial doors.

### 4.1 Capital & Infrastructure

Rigorous research, transaction analysis, financing cases, sector primers, and living investigations.

This section demonstrates **how Ayush evaluates opportunities**.

### 4.2 The Sovereign Builder

Essays on career capital, wealth creation, ownership, trust, apprenticeship, and building a consequential professional life.

This section explains **why Ayush is building toward ownership**.

The sections must remain clearly separated in navigation, subscriptions, metadata, and reader expectations.

The editorial relationship is:

- Capital & Infrastructure: “Here is how this project attracts capital.”
- Sovereign Builder: “How does a person eventually earn the right to originate, allocate, and own capital?”

---

## 5. Public Information Architecture

Primary navigation:

- **Research**
- **Investigations**
- **Sovereign Builder**
- **About**
- **Subscribe**

A contact or participation action appears within relevant contexts rather than requiring a broad additional navigation category.

### 5.1 Research

A permanent library of completed analysis.

Supported content types:

- Investment research
- Public-transaction teardowns
- Financing explainers
- Sector primers
- Assumption challenges
- Investment-committee-style memos

Every item addresses a defined decision question. Titles should communicate the question or consequence rather than a vague topic.

Weak title:

> The Future of AI Data Centres in Alberta

Preferred title:

> What Would Make an Alberta AI Data Centre Financeable?

### 5.2 Investigations

The signature product surface: a living research project with a mandate, visible evidence, evolving assumptions, challenges, and an eventual verdict.

The first investigation is:

**Investigation 001: Powering Intelligence**

**Decision question:** Can a hypothetical Alberta AI-data-centre project attract private debt and equity without relying on heroic assumptions?

**Initial status:** Evidence gathering

**Initial working conviction:** Demand alone does not make the project investable; power delivery, tenant quality, and construction discipline determine whether capital can enter safely.

**Initial verdict:** Unallocated—not yet ready for capital

The initial conviction is editorial working copy, not a researched factual conclusion. It must remain revisable as evidence develops.

### 5.3 Sovereign Builder

Personal but disciplined essays grounded in actual work and career decisions.

Suitable subjects include:

- Trust before scale
- Apprenticeship without surrendering ambition
- Origination as an ownership asset
- Why AI can increase the value of accountable judgment
- Institutional credibility versus independent identity
- Looking successful versus becoming difficult to replace
- Building wealth without inherited access

This is not a public diary. Each essay must reveal a useful principle concerning wealth, judgment, trust, career capital, or ownership.

### 5.4 About

The About page must communicate:

- Who Ayush is
- What he is studying
- Which problems he investigates
- What proof readers can inspect
- Which conversations he welcomes
- Employment, confidentiality, and disclosure boundaries
- His long-term interest in capital, private enterprise, and ownership

Do not inflate authority or present the project as an established investment firm.

### 5.5 Subscribe

One email address with clear preferences:

- Research and investigations only
- Sovereign Builder only
- Everything

Subscription promise:

> **Follow active investigations into capital, infrastructure, and ownership—and see what changes before the final verdict. No daily market noise.**

---

## 6. Homepage Functional Specification

The homepage must immediately answer:

> **What is Ayush trying to figure out right now?**

Required content and functionality:

1. Opening product proposition.
2. Current active investigation.
3. Current investigation status and verdict.
4. Next unresolved research question.
5. Latest research memo.
6. Most recent assumption or thesis change.
7. Strongest recent counterargument, when available.
8. Downloadable executive brief.
9. Latest Sovereign Builder essay.
10. Specific invitation to contribute expertise.
11. Subscription entry point.
12. Clear routes into Research, Investigations, Sovereign Builder, and About.

The page must feel active through current research state and revision history, not through decorative motion or fabricated activity.

---

## 7. Investigation Room Specification

Every investigation receives a permanent route containing six modules.

### 7.1 Mandate

Defines:

- The decision under evaluation
- Analyst perspective
- Intended decision audience
- Scope and constraints
- Information boundaries
- Final deliverables

### 7.2 Thesis Ledger

A running record of major claims with evidence status.

Example working structure:

| Claim                                        | Status                   | Evidence standard                             |
| -------------------------------------------- | ------------------------ | --------------------------------------------- |
| Power delivery is a primary constraint       | Supported but incomplete | Requires project and interconnection evidence |
| Tenant quality affects debt capacity         | Working hypothesis       | Requires financing documentation              |
| Alberta has a durable project-cost advantage | Contested                | Requires comparable project economics         |
| Demand can support projected utilization     | Unresolved               | Requires contract and demand evidence         |

This is illustrative working content, not pre-approved research fact.

Each claim should expose:

- Claim identifier
- Claim text
- Confidence or status
- Supporting evidence
- Contradicting evidence
- Last reviewed date
- Related article or model exhibit

### 7.3 Assumption Log

Every material assumption receives one of these labels:

- **Observed** — directly supported by a cited source
- **Reported** — attributed to a third party but not independently verified
- **Estimated** — calculated from cited inputs
- **Assumed** — explicitly chosen for analysis
- **Disputed** — materially contested or uncertain

When an assumption changes, record:

- Previous assumption
- Revised assumption
- Reason for revision
- Evidence causing the revision
- Impact on the investment case
- Revision date

### 7.4 Capital Stack

Explain the project through each participant’s incentives:

- Developer
- Tenant
- Construction lender
- Long-term lender
- Equity investor
- Power supplier
- Government or regulator

For each participant, answer:

> **What do they want, what risk do they carry, and what makes them walk away?**

### 7.5 Breakpoint Exhibit

Each investigation may contain one flagship interactive exhibit. The purpose is to show where the investment case fails, not to create a complex modelling playground.

For Investigation 001, candidate user-adjustable variables are:

- Construction delay
- Capital-cost overrun
- Tenant utilization
- Financing cost
- Power-delivery delay

Required outputs depend on the eventual model and may include:

- Debt-service or financing headroom
- Project returns
- Financing feasibility
- First failed constraint
- Key downside warning

All inputs and outputs must identify whether they are sourced, estimated, or hypothetical. Do not imply that a hypothetical case represents a live project.

Implement this exhibit only after the underlying model has been reviewed. Until then, provide a clearly labelled static model exhibit or downloadable summary; never fabricate interactivity.

### 7.6 Verdict

The final verdict must be one of:

- Invest
- Invest only under stated conditions
- Decline

The verdict records:

- Decision and rationale
- Conditions that must be satisfied
- Original beliefs that failed
- Remaining unknowns
- Evidence that could reopen the decision
- Dated revision history

A verdict can be revised later, but prior versions must remain visible.

---

## 8. Research Article Specification

Each research article follows a consistent intellectual structure.

### 8.1 Decision Brief

At the beginning, expose:

- Decision question
- Current answer
- Why the answer matters
- Two or three principal supporting arguments
- Most important unresolved risk

### 8.2 Evidence and Analysis

The body develops the case through:

- Public evidence
- Clearly identified assumptions
- Financial and commercial drivers
- Transaction mechanics
- Counterarguments
- Scenario or sensitivity analysis where appropriate

Facts, third-party estimates, and Ayush’s assumptions must remain distinguishable. Sources are linked and dated.

### 8.3 Countercase

Every substantial research article includes a substantive section answering:

> **Why might this conclusion be wrong?**

This is not a token disclaimer. It is a core credibility feature.

### 8.4 Decision and Open Items

End with:

- Current conclusion
- Remaining unknowns
- Evidence that could change the conclusion
- Next research action
- Related investigation module or article
- Relevant participation prompt

No article may end in a dead archive. It must lead to a next research action, related work, subscription, or meaningful conversation.

---

## 9. Deal Room Specification

The Deal Room is a recurring research format within the Research section for public-transaction teardowns.

Each teardown answers:

1. Who needs capital?
2. Who supplies it?
3. Who gets paid first?
4. Who carries the downside?
5. What had to be true for this transaction to happen?

Recurring analytical devices:

- **The Hidden Constraint:** an underappreciated transaction limitation
- **The Other Side:** the strongest case against the author’s interpretation
- **The Walk-Away Price:** the point at which capital should refuse the risk
- **What I Would Verify:** documents or evidence required before a decision

Only use public, cited information. Do not present speculative transaction mechanics as confirmed facts.

---

## 10. Sovereign Builder Specification

Sovereign Builder essays explain the personal economics and professional doctrine behind the research.

Preferred starting points include:

- A rejected assumption
- A difficult career decision
- A practitioner correcting a misunderstanding
- A realization from CFA preparation
- A tension between institutional employment and eventual ownership
- A specific lesson from building igniise

The author’s position is a serious practitioner-in-training developing a doctrine in public—not a finished authority dispensing success advice.

---

## 11. Reader Participation

Do not rely solely on a generic “Contact me” form. Provide structured participation routes.

### Challenge an Assumption

Prompt:

> Which claim do you believe is weakest, and what evidence would correct it?

### Add a Missing Variable

Prompt:

> What have practitioners learned that public research routinely misses?

### Compare Notes

Prompt:

> I am investigating a related question and would like to exchange perspectives.

### Discuss the Work

Prompt:

> Your research is relevant to a role, transaction, or project I am working on.

Functional requirements:

- Clear participation categories
- Minimal required fields
- Input validation
- Submission success and failure states
- Spam protection appropriate to the implementation
- Privacy notice and no unnecessary personal-data collection
- Working contact fallback if form delivery is unavailable

Do not add public comments or scheduling software in the MVP.

---

## 12. Core User Journeys

### 12.1 Practitioner from LinkedIn

1. Practitioner clicks a research post.
2. Article immediately exposes the decision question and current answer.
3. Reader inspects assumptions and countercase.
4. Reader opens the full investigation.
5. Reader downloads an executive brief or examines earlier installments.
6. Reader subscribes to research updates or challenges an assumption.

Success condition: the reader leaves associating Ayush with a specific, serious investigation.

### 12.2 Sovereign Builder Reader

1. Reader discovers an essay on origination, trust, or ownership.
2. Reader explores the related research section.
3. Reader sees that the philosophy is supported by actual work.
4. Reader subscribes to Sovereign Builder or both content categories.

Success condition: personal philosophy leads to professional proof rather than replacing it.

### 12.3 Author Publishing Workflow

1. Define the decision question.
2. Capture and classify evidence.
3. Separate facts, estimates, and assumptions.
4. Add countercase and open items.
5. Complete confidentiality and disclosure checks.
6. Update the investigation page and thesis ledger.
7. Publish the article.
8. Create a concise derivative social post.
9. Share selectively with relevant practitioners.
10. Record conversations, corrections, and resulting revisions.

The workflow must support publishing without developer involvement.

---

## 13. Subscription and Email Requirements

### MVP Requirements

- Email capture
- Content preferences
- Subscription confirmation
- Welcome email
- Working unsubscribe
- Exportable subscriber data
- Basic delivery analytics
- Clear privacy disclosure

Email updates emphasize continuity:

- What changed since the last update
- What was learned
- What remains unresolved
- What happens next

Do not launch paid subscriptions, tiered memberships, or a paywall.

The publishing platform and email provider are implementation choices, but Ayush must retain an exportable list and a practical migration path.

---

## 14. Launch Content Requirements

Do not launch with empty sections.

### Initial Research

1. The Alberta AI-data-centre mandate
2. Announced power versus deliverable power
3. Tenant quality and bankable revenue
4. One public transaction or financing teardown

### Initial Sovereign Builder Essays

1. **Why I’m Building an Investment Office Before I Have the Capital**
2. **Credentials Get You Considered. Judgment Gets You Trusted.**
3. **The Goal Isn’t to Become Employable. It’s to Become an Originator.**

### First Investigation Arc

**Investigation 001: Powering Intelligence**

1. **The Mandate** — why power-constrained AI infrastructure is worth underwriting
2. **The Bottleneck** — why announced capacity and deliverable power differ
3. **The Customer** — why infrastructure depends on bankable revenue
4. **The Capital Stack** — who finances the project and what each participant demands
5. **The Breakpoint** — which delays, overruns, and utilization assumptions damage the case
6. **The Verdict** — invest, conditionally invest, or decline

The live investigation page may launch before all installments exist. Future installments must be clearly labelled as forthcoming only if there is a genuine publication plan; do not create empty routes or dead cards.

---

## 15. Private Editorial Cockpit

A private operating workflow supports the public product. It does not require a custom public-facing application in the MVP.

Required operational entities:

- Research pipeline
- Source register
- Thesis ledger
- Assumption log
- Draft queue
- Publication checklist
- Distribution list
- Conversation log
- Thesis-change and correction record

### Suggested Research States

`Idea → Scoped → Researching → Draft → Review → Published → Revised → Closed`

### Suggested Source Fields

- Source ID
- Title
- Publisher or author
- Publication date
- Access date
- URL or document locator
- Source type
- Supported claim IDs
- Evidence classification
- Notes and limitations

The private cockpit may initially use existing publishing, spreadsheet, database, or note-taking tools. Optimize for reliability and low publishing friction before custom development.

---

## 16. MVP Feature Priorities

### P0 — Required for Launch

- Structured article publishing
- Separate Research and Sovereign Builder sections
- Living investigation pages
- Thesis-ledger and assumption-log presentation
- Email subscriptions with preferences
- Source citations and publication dates
- Corrections and version notes
- Downloadable executive summaries
- Structured participation and contact mechanism
- Social sharing
- Mobile-readable articles
- Search-engine metadata
- Basic privacy-conscious analytics
- Draft and preview workflow
- Publishing without developer involvement
- Responsive and keyboard-accessible interaction
- Working empty, loading, success, and error states where applicable

### P1 — After Initial Use

- Full-text search
- Topic filtering
- Enhanced series navigation
- Public capstone source register
- Downloadable model exhibits
- “What Changed My Mind” archive
- One reviewed interactive breakpoint exhibit

### Explicitly Postpone

- Public user accounts
- Public comments
- Paid memberships
- Community forums
- Personalized dashboards
- Job board
- Podcast
- Daily news
- Multiple complex financial models
- Automated social posting
- AI-generated article publishing
- Unreviewed AI research or claims

---

## 17. Trust, Compliance, and Editorial Rules

The trust framework is a product requirement, not fine print.

1. **No claim without a receipt.** Material factual claims require a source or explicit assumption label.
2. **No thesis without a countercase.** Substantial research must address disconfirming evidence.
3. **No model without a breakpoint.** Scenario analysis must identify failure conditions.
4. **No revision hidden from the reader.** Corrections and material changes remain visible.
5. **No expertise claimed beyond the evidence.** The publication must not imply institutional status it does not have.

Additional requirements:

- No ATB client information, internal materials, or identifiable account stories
- No non-public transaction information
- No implication that ATB sponsors or endorses igniise
- No personalized investment advice
- No hypothetical inputs presented as actual project data
- Disclosure of relevant financial or professional interests
- No undisclosed paid promotion
- A visible publication-standard or editorial-policy page
- A clear correction mechanism

---

## 18. Analytics and Success Metrics

### North-Star Metric

> **Qualified professional conversations started or deepened by igniise.**

### Supporting Metrics

- Target-sector subscribers
- Senior practitioners who respond to research
- Returning readers within Research and Investigations
- Executive-summary downloads
- Assumption challenges received
- Invitations to discuss the work
- Interviews, sponsorship, collaborations, or opportunities attributable to igniise
- Relationships that continue after an investigation closes
- Time required to produce each publication

Page views and total followers remain secondary. Do not use invasive tracking merely to improve surface-level analytics.

---

## 19. Functional Acceptance Criteria

The MVP is functionally complete when:

1. A visitor can identify the active investigation and its decision question within the first screen or first meaningful scroll.
2. A visitor can move from any research article to its parent investigation and related installments.
3. An investigation exposes its mandate, current status, thesis ledger, assumptions, published work, and verdict state.
4. Facts, estimates, assumptions, and disputed claims are visibly distinguishable.
5. Every published article has dated sources where applicable and a route to corrections.
6. Subscription, unsubscribe, and content-preference flows work end to end.
7. Downloads resolve to real files with no placeholder links.
8. Participation forms validate input and provide observable success or error feedback.
9. Every visible navigation item, card, link, and button has a working destination or action.
10. Empty sections and forthcoming content are not presented as completed work.
11. Ayush can draft, preview, publish, update, and correct content without editing application code.
12. The site remains readable and operable on mobile, tablet, and desktop.
13. Interactive elements are keyboard-operable and accessible.
14. There are no fabricated reader metrics, live-project claims, testimonials, or social-proof indicators.
15. The underlying publishing workflow supports a sustainable low-frequency cadence.

---

## 20. Launch Cadence and Operating Boundaries

Recommended editorial cadence while CFA preparation remains active:

- One substantial research memo per month
- One concise derivative professional post per week
- One practitioner conversation every one to two weeks
- One quarterly flagship update or verdict

Cadence is an operating guideline, not a promise that requires low-quality output. Reduce publishing during exam pressure rather than lowering evidence standards.

---

## 21. Technical Handover Notes

The technical solution should prioritize:

- Maintainable structured content
- Portable content and subscriber data
- Straightforward article and investigation relationships
- Low publishing friction
- Reliable downloads and forms
- Accessible semantic content
- Fast reading performance
- Sensible metadata for individual articles and series
- A migration path for future interactive exhibits

Do not select a complex application architecture solely to support postponed features. The first release can be content-led, provided the content model supports investigation state, revisions, sources, assumptions, and series relationships.

If implementing before the design handover, confine work to architecture, schemas, route maps, content models, and functional planning. Do not ship an invented visual direction.

---

## 22. Final Product Definition

> **igniise makes Ayush’s judgment inspectable, his development visible, and his name professionally memorable.**

The product succeeds when a relevant practitioner can discover the work, assess the thinking, follow the active investigation, and see a compelling reason to speak with Ayush—without Ayush personally explaining the entire story first.

The ideal response is not merely:

> “Your article got a lot of views.”

It is:

> **“I read your investigation. I disagreed with one assumption. Let’s talk.”**

---

## 23. Awaiting Design Handover

The subsequent design brief should specify, at minimum:

- Brand personality and reference interpretation
- Typography system
- Colour and contrast system
- Editorial layout and grid
- Homepage composition
- Investigation Room presentation
- Research and Sovereign Builder differentiation
- Data and model-exhibit treatment
- Interaction and motion principles
- Mobile behaviour
- Signature product details
- Accessibility requirements

**Until those instructions arrive, the visual direction remains intentionally unresolved.**
