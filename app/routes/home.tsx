import { ArrowDownRight, ArrowRight, FileDown } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router";
import logoRaw from "../../assets/brand/logo-icon.svg?raw";
import { LogoOrbHero } from "~/components/logo-orb-hero";
import { Reveal } from "~/components/reveal";
import { HeroGradient } from "~/components/hero-gradient";
import { DownloadLink } from "~/components/download-link";
import { socialMeta, withPreviewNoindex } from "~/lib/seo";
import { getPreviewState } from "~/sanity/session.server";
import {
  fetchArticles,
  fetchForthcoming,
  fetchInvestigation,
} from "~/services/content.server";
import type { Route } from "./+types/home";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "igniise — private capital, physical economy, ownership" },
    {
      name: "description",
      content:
        "An open investment office making private-capital research, evolving assumptions, and investment judgment inspectable.",
    },
    ...socialMeta({
      title: "igniise — private capital, physical economy, ownership",
      description:
        "An open investment office making private-capital research, evolving assumptions, and investment judgment inspectable.",
      path: "/",
      origin: process.env.APP_ORIGIN || "http://localhost:5050",
    }),
  ]);
}

export async function loader({ request }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const [investigation, research, essays, forthcomingEssays] =
    await Promise.all([
      fetchInvestigation("powering-intelligence", preview),
      fetchArticles("research", preview),
      fetchArticles("sovereign-builder", preview),
      fetchForthcoming("sovereign-builder", preview),
    ]);
  if (!investigation)
    throw new Response("Active investigation unavailable", { status: 503 });
  return {
    investigation,
    latestResearch: research[0] ?? null,
    latestEssay: essays[0] ?? forthcomingEssays[0] ?? null,
  };
}

export default function Home() {
  const { investigation, latestResearch, latestEssay } =
    useLoaderData<typeof loader>();
  const [ambientPaused, setAmbientPaused] = useState(false);
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAmbientPaused(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const investigationUrl = `/investigations/${investigation.slug}`;
  return (
    <main id="main-content">
      <section className="hero-grid grid-lines">
        <HeroGradient
          paused={ambientPaused}
          onPausedChange={setAmbientPaused}
        />
        <div className="hero-copy">
          <p className="eyebrow">An open investment office · Alberta, Canada</p>
          <h1>
            <span className="hero-line">
              <span>
                I study how <em>private capital</em>
              </span>
            </span>
            <span className="hero-line">
              <span>finances the physical economy—</span>
            </span>
            <span className="hero-line">
              <span>and how trusted relationships</span>
            </span>
            <span className="hero-line">
              <span>become ownership.</span>
            </span>
          </h1>
          <p className="hero-intro">
            Follow consequential questions into real assets, private companies,
            and enduring ownership. Inspect the evidence. Challenge the thesis.
            See what changes before the verdict.
          </p>
          <div className="split-actions">
            <Link
              to={investigationUrl}
              className="split-action split-action-primary"
            >
              Inspect the investigation <ArrowRight aria-hidden="true" />
            </Link>
            <Link to="/subscribe" className="split-action">
              Follow the work <ArrowDownRight aria-hidden="true" />
            </Link>
          </div>
        </div>
        <LogoOrbHero logoSvgRaw={logoRaw} paused={ambientPaused} />
      </section>

      <section className="active-investigation" aria-labelledby="active-title">
        <Reveal>
          <div className="site-container">
            <div className="section-topline">
              <p className="eyebrow">Currently under investigation</p>
              <span className="status-dot">{investigation.status}</span>
            </div>
            <div className="investigation-grid">
              <div>
                <p className="font-mono text-sm text-blue-soft">
                  Investigation {investigation.number}
                </p>
                <h2 id="active-title">{investigation.title}</h2>
                <p className="decision-question">
                  {investigation.decisionQuestion}
                </p>
                <Link
                  to={investigationUrl}
                  className="text-link text-link-light"
                >
                  Enter the investigation room <ArrowRight aria-hidden="true" />
                </Link>
                {investigation.executiveBrief && (
                  <DownloadLink file={investigation.executiveBrief} />
                )}
              </div>
              <dl className="investigation-state">
                <div>
                  <dt>Working conviction</dt>
                  <dd>{investigation.workingConviction}</dd>
                </div>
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
            <p className="working-note">
              Illustrative working content from the approved product mandate.
              Claims remain revisable as cited evidence develops.
            </p>
          </div>
        </Reveal>
      </section>

      <section
        className="site-container section-space"
        aria-labelledby="research-desk-title"
      >
        <Reveal>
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
            {latestResearch && (
              <Link
                to={`/research/${latestResearch.slug}`}
                className="index-row group"
              >
                <span className="index-number">/0.1</span>
                <span>
                  <span className="row-kicker">
                    Latest research memo · {latestResearch.publishedAt}
                  </span>
                  <strong>{latestResearch.title}</strong>
                </span>
                <span className="row-state">Published</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            )}
            <Link to={`${investigationUrl}#ledger`} className="index-row group">
              <span className="index-number">/0.2</span>
              <span>
                <span className="row-kicker">The bottleneck</span>
                <strong>Announced power versus deliverable power</strong>
              </span>
              <span className="row-state">Unresolved</span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link to={`${investigationUrl}#ledger`} className="index-row group">
              <span className="index-number">/0.3</span>
              <span>
                <span className="row-kicker">The customer</span>
                <strong>Why infrastructure depends on bankable revenue</strong>
              </span>
              <span className="row-state">Working hypothesis</span>
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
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
            to={`${investigationUrl}#assumptions`}
            className="text-link text-link-light"
          >
            Inspect the assumption log <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="editorial-panel">
          <p className="eyebrow">
            The Sovereign Builder ·{" "}
            {latestEssay?.publicationStatus === "published"
              ? "Latest essay"
              : "In preparation"}
          </p>
          <h2>
            {latestEssay?.title ??
              "Sovereign Builder essays are in preparation"}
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
              to={`${investigationUrl}#breakpoint`}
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
