import { ArrowDownRight, ArrowRight, FileDown } from "lucide-react";
import { Link } from "react-router";
import { PowerMosaic } from "../components/power-mosaic";

export function meta() {
  return [
    { title: "igniise — private capital, physical economy, ownership" },
    {
      name: "description",
      content:
        "An open investment office making private-capital research, evolving assumptions, and investment judgment inspectable.",
    },
  ];
}

export default function Home() {
  return (
    <main id="main-content">
      <section className="hero-grid grid-lines">
        <div className="hero-copy">
          <p className="eyebrow">An open investment office · Alberta, Canada</p>
          <h1>
            I study how <span>private capital</span> finances the physical
            economy—and how trusted relationships become ownership.
          </h1>
          <p className="hero-intro">
            Follow consequential questions into real assets, private companies,
            and enduring ownership. Inspect the evidence. Challenge the thesis.
            See what changes before the verdict.
          </p>
          <div className="split-actions">
            <Link
              to="/investigations/powering-intelligence"
              className="split-action split-action-primary"
            >
              Inspect the investigation <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/subscribe" className="split-action">
              Follow the work <ArrowDownRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <PowerMosaic />
      </section>

      <section className="active-investigation" aria-labelledby="active-title">
        <div className="site-container">
          <div className="section-topline">
            <p className="eyebrow">Currently under investigation</p>
            <span className="status-dot">Evidence gathering</span>
          </div>
          <div className="investigation-grid">
            <div>
              <p className="font-mono text-sm text-blue-soft">
                Investigation 001
              </p>
              <h2 id="active-title">Powering Intelligence</h2>
              <p className="decision-question">
                Can a hypothetical Alberta AI-data-centre project attract
                private debt and equity without relying on heroic assumptions?
              </p>
              <Link
                to="/investigations/powering-intelligence"
                className="text-link text-link-light"
              >
                Enter the investigation room <ArrowRight aria-hidden="true" />
              </Link>
            </div>
            <dl className="investigation-state">
              <div>
                <dt>Working conviction</dt>
                <dd>
                  Demand alone does not make the project investable. Power
                  delivery, tenant quality, and construction discipline
                  determine whether capital can enter safely.
                </dd>
              </div>
              <div>
                <dt>Current verdict</dt>
                <dd>Unallocated—not yet ready for capital.</dd>
              </div>
              <div>
                <dt>Next unresolved question</dt>
                <dd>
                  What separates announced power capacity from power that can
                  actually be delivered to the project?
                </dd>
              </div>
            </dl>
          </div>
          <p className="working-note">
            Illustrative working content from the approved product mandate.
            Claims remain revisable as cited evidence develops.
          </p>
        </div>
      </section>

      <section
        className="site-container section-space"
        aria-labelledby="research-desk-title"
      >
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">The research desk</p>
            <h2 id="research-desk-title">Questions before conclusions.</h2>
          </div>
          <Link to="/research" className="text-link">
            View research architecture <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="index-list">
          <Link
            to="/investigations/powering-intelligence#mandate"
            className="index-row group"
          >
            <span className="index-number">/0.1</span>
            <span>
              <span className="row-kicker">The mandate</span>
              <strong>
                Why power-constrained AI infrastructure is worth underwriting
              </strong>
            </span>
            <span className="row-state">Active</span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            to="/investigations/powering-intelligence#ledger"
            className="index-row group"
          >
            <span className="index-number">/0.2</span>
            <span>
              <span className="row-kicker">The bottleneck</span>
              <strong>Announced power versus deliverable power</strong>
            </span>
            <span className="row-state">Unresolved</span>
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            to="/investigations/powering-intelligence#ledger"
            className="index-row group"
          >
            <span className="index-number">/0.3</span>
            <span>
              <span className="row-kicker">The customer</span>
              <strong>Why infrastructure depends on bankable revenue</strong>
            </span>
            <span className="row-state">Working hypothesis</span>
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="editorial-split">
        <div className="editorial-panel editorial-panel-blue">
          <p className="eyebrow">Latest thesis state</p>
          <h2>Demand is not the same thing as financeability.</h2>
          <p>
            The investigation starts with a constraint hierarchy: deliverable
            power, bankable tenants, and disciplined construction before
            projected utilization.
          </p>
          <Link
            to="/investigations/powering-intelligence#assumptions"
            className="text-link text-link-light"
          >
            Inspect the assumption log <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="editorial-panel">
          <p className="eyebrow">The Sovereign Builder · In preparation</p>
          <h2>
            Why I’m Building an Investment Office Before I Have the Capital
          </h2>
          <p>
            A developing doctrine of career capital, trust, origination, and
            ownership—grounded in actual work rather than finished-authority
            advice.
          </p>
          <Link to="/sovereign-builder" className="text-link">
            Explore Sovereign Builder <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section
        className="site-container participation-callout"
        aria-labelledby="participate-title"
      >
        <div>
          <p className="eyebrow">Contribute to the work</p>
          <h2 id="participate-title">Which assumption would you challenge?</h2>
        </div>
        <div>
          <p>
            Practitioner evidence can correct the thesis. Identify the weakest
            claim, add a missing variable, compare notes, or discuss a related
            role, transaction, or project.
          </p>
          <div className="split-actions">
            <Link
              to="/participate?type=challenge"
              className="split-action split-action-primary"
            >
              Challenge an assumption <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to="/investigations/powering-intelligence#breakpoint"
              className="split-action"
            >
              <FileDown aria-hidden="true" /> View static exhibit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
