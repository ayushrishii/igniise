import { ArrowRight, CircleAlert } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import { EvidenceBadge } from "~/components/evidence-badge";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticles, fetchInvestigation } from "~/services/content.server";
import type { Route } from "./+types/investigations.$slug";
import { socialMeta } from "~/lib/seo";

const modules = [
  ["mandate", "Mandate"],
  ["ledger", "Thesis ledger"],
  ["assumptions", "Assumption log"],
  ["capital-stack", "Capital stack"],
  ["breakpoint", "Breakpoint exhibit"],
  ["verdict", "Verdict"],
];

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.investigation)
    return [{ title: "Investigation not found — igniise" }];
  const title = `${loaderData.investigation.title} — Investigation ${loaderData.investigation.number} — igniise`;
  return [
    { title },
    { name: "description", content: loaderData.investigation.decisionQuestion },
    ...socialMeta({
      title,
      description: loaderData.investigation.decisionQuestion,
      path: `/investigations/${loaderData.investigation.slug}`,
      origin: process.env.APP_ORIGIN || "http://localhost:5050",
    }),
    ...(loaderData.preview
      ? [{ name: "robots", content: "noindex, nofollow" }]
      : []),
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const investigation = await fetchInvestigation(params.slug, preview);
  if (!investigation)
    throw new Response("Investigation not found", { status: 404 });
  const research = await fetchArticles("research", preview);
  return {
    investigation,
    preview,
    relatedArticles: research.filter((article) =>
      investigation.relatedArticleSlugs.includes(article.slug),
    ),
  };
}

export default function InvestigationRoom() {
  const { investigation, relatedArticles } = useLoaderData<typeof loader>();

  return (
    <main id="main-content">
      <header className="investigation-hero">
        <div className="site-container">
          <p className="eyebrow">
            Investigation {investigation.number} · {investigation.status}
          </p>
          <h1>{investigation.title}</h1>
          <p className="decision-question">{investigation.decisionQuestion}</p>
          <dl className="verdict-strip">
            <div>
              <dt>Current verdict</dt>
              <dd>{investigation.currentVerdict}</dd>
            </div>
            <div>
              <dt>Next unresolved question</dt>
              <dd>{investigation.nextUnresolvedQuestion}</dd>
            </div>
          </dl>
        </div>
      </header>

      <nav className="module-nav" aria-label="Investigation modules">
        <div className="site-container">
          {modules.map(([id, label], index) => (
            <a href={`#${id}`} key={id}>
              <span>/0.{index + 1}</span>
              {label}
            </a>
          ))}
        </div>
      </nav>

      <section
        id="mandate"
        className="investigation-module site-container"
        aria-labelledby="mandate-title"
      >
        <div className="module-heading">
          <p className="eyebrow">/0.1 · Decision frame</p>
          <h2 id="mandate-title">Mandate</h2>
        </div>
        <dl className="mandate-grid">
          <div>
            <dt>Analyst perspective</dt>
            <dd>{investigation.analystPerspective}</dd>
          </div>
          <div>
            <dt>Decision audience</dt>
            <dd>{investigation.decisionAudience}</dd>
          </div>
          <div>
            <dt>Scope and constraints</dt>
            <dd>{investigation.scope}</dd>
          </div>
          <div>
            <dt>Information boundaries</dt>
            <dd>{investigation.informationBoundaries}</dd>
          </div>
        </dl>
        <div className="deliverables">
          <h3>Final deliverables</h3>
          <ul>
            {investigation.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="ledger"
        className="investigation-module investigation-module-soft"
        aria-labelledby="ledger-title"
      >
        <div className="site-container">
          <div className="module-heading">
            <p className="eyebrow">/0.2 · Claims with receipts</p>
            <h2 id="ledger-title">Thesis ledger</h2>
            <p>
              Illustrative working claims. Status and evidence remain open to
              revision.
            </p>
          </div>
          <div
            className="table-wrapper"
            tabIndex={0}
            role="region"
            aria-labelledby="ledger-title"
          >
            <table className="claim-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Claim</th>
                  <th>Status</th>
                  <th>Evidence standard</th>
                </tr>
              </thead>
              <tbody>
                {investigation.claims.map((claim) => (
                  <tr key={claim.id}>
                    <th>{claim.id}</th>
                    <td>
                      <strong>{claim.text}</strong>
                      <span className="cell-detail">
                        Supporting: {claim.supportingEvidence}
                      </span>
                      <span className="cell-detail">
                        Contradicting: {claim.contradictingEvidence}
                      </span>
                      <span className="cell-detail">
                        Reviewed {claim.lastReviewed}
                      </span>
                    </td>
                    <td>{claim.status}</td>
                    <td>{claim.evidenceStandard}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        id="assumptions"
        className="investigation-module site-container"
        aria-labelledby="assumptions-title"
      >
        <div className="module-heading">
          <p className="eyebrow">/0.3 · Known inputs</p>
          <h2 id="assumptions-title">Assumption log</h2>
          <p>
            No material revision has yet been recorded. Numeric inputs remain
            unpublished until a reviewed model exists.
          </p>
        </div>
        <div className="assumption-list">
          {investigation.assumptions.map((assumption) => (
            <article key={assumption.id}>
              <div>
                <span className="font-mono text-xs">{assumption.id}</span>
                <EvidenceBadge value={assumption.classification} />
              </div>
              <h3>{assumption.label}</h3>
              <p>{assumption.currentValue}</p>
              <p className="text-muted">{assumption.rationale}</p>
              {assumption.revisions.map((revision) => (
                <details key={revision.date} className="revision-details">
                  <summary>Revision · {revision.date}</summary>
                  <dl>
                    <div>
                      <dt>Previous</dt>
                      <dd>{revision.previous}</dd>
                    </div>
                    <div>
                      <dt>Revised</dt>
                      <dd>{revision.revised}</dd>
                    </div>
                    <div>
                      <dt>Reason and evidence</dt>
                      <dd>
                        {revision.reason} {revision.evidence}
                      </dd>
                    </div>
                    <div>
                      <dt>Investment-case impact</dt>
                      <dd>{revision.impact}</dd>
                    </div>
                  </dl>
                </details>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section
        id="capital-stack"
        className="investigation-module investigation-module-dark"
        aria-labelledby="capital-title"
      >
        <div className="site-container">
          <div className="module-heading">
            <p className="eyebrow">/0.4 · Incentives</p>
            <h2 id="capital-title">Capital stack</h2>
            <p>
              An analytical framework for what each participant wants, carries,
              and refuses.
            </p>
          </div>
          <div className="capital-list">
            {investigation.capitalStack.map((participant, index) => (
              <article key={participant.name}>
                <span className="index-number">
                  /{String(index + 1).padStart(2, "0")}
                </span>
                <h3>{participant.name}</h3>
                <dl>
                  <div>
                    <dt>Wants</dt>
                    <dd>{participant.wants}</dd>
                  </div>
                  <div>
                    <dt>Carries</dt>
                    <dd>{participant.risk}</dd>
                  </div>
                  <div>
                    <dt>Walks away when</dt>
                    <dd>{participant.walkAway}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="breakpoint"
        className="investigation-module site-container"
        aria-labelledby="breakpoint-title"
      >
        <div className="module-heading">
          <p className="eyebrow">/0.5 · Where the case fails</p>
          <h2 id="breakpoint-title">Breakpoint exhibit</h2>
        </div>
        <div className="static-exhibit">
          <CircleAlert aria-hidden="true" />
          <div>
            <h3>Static research framework</h3>
            <p>
              This is a hypothetical analytical exhibit, not a live-project
              model. Interactive outputs will be added only after the underlying
              financial model is reviewed.
            </p>
          </div>
        </div>
        <div className="breakpoint-list">
          {investigation.breakpointConsiderations.map((item) => (
            <div key={item.variable}>
              <EvidenceBadge value={item.classification} />
              <h3>{item.variable}</h3>
              <p>{item.failureQuestion}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="verdict"
        className="investigation-module investigation-module-soft"
        aria-labelledby="verdict-title"
      >
        <div className="site-container">
          <div className="module-heading">
            <p className="eyebrow">/0.6 · Decision history</p>
            <h2 id="verdict-title">Verdict</h2>
          </div>
          <ol className="verdict-history">
            {investigation.verdicts.map((verdict) => (
              <li key={verdict.id}>
                <span className="font-mono text-xs">
                  {verdict.id} · {verdict.date}
                </span>
                <h3>{verdict.decision}</h3>
                <p>{verdict.rationale}</p>
                <div className="verdict-details">
                  <div>
                    <h4>Conditions to satisfy</h4>
                    <ul>
                      {verdict.conditions.map((condition) => (
                        <li key={condition}>{condition}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>Remaining unknowns</h4>
                    <ul>
                      {verdict.remainingUnknowns.map((unknown) => (
                        <li key={unknown}>{unknown}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p>
                  <strong>Evidence that could reopen the decision:</strong>{" "}
                  {verdict.reopeningEvidence}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="site-container investigation-module"
        aria-labelledby="installments-title"
      >
        <div className="module-heading">
          <p className="eyebrow">Published and planned work</p>
          <h2 id="installments-title">Investigation installments</h2>
        </div>
        <div className="index-list">
          {relatedArticles.map((article) => (
            <Link
              to={`/research/${article.slug}`}
              className="index-row"
              key={article.slug}
            >
              <span className="index-number">/✓</span>
              <span>
                <span className="row-kicker">Published</span>
                <strong>{article.title}</strong>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ))}
          {investigation.forthcomingInstallments.map((item) => (
            <div className="index-row is-forthcoming" key={item.title}>
              <span className="index-number">/—</span>
              <span>
                <span className="row-kicker">Forthcoming</span>
                <strong>{item.title}</strong>
                <span>{item.description}</span>
              </span>
              <span className="row-state">Not published</span>
            </div>
          ))}
        </div>
        <Link
          to="/participate?type=challenge&investigation=powering-intelligence"
          className="split-action split-action-primary mt-8"
        >
          Challenge the weakest claim <ArrowRight aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
