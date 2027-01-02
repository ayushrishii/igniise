import { ArrowRight } from "lucide-react";
import { Link, useLoaderData } from "react-router";
import { PageHeader } from "~/components/page-header";
import { getPreviewState } from "~/sanity/session.server";
import { fetchInvestigation } from "~/services/content.server";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/investigations";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "Investigations — igniise" },
    {
      name: "description",
      content:
        "Living investment research with visible mandates, evidence, assumptions, revisions, and verdicts.",
    },
  ]);
}

export async function loader({ request }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  return { active: await fetchInvestigation("powering-intelligence", preview) };
}

export default function Investigations() {
  const { active } = useLoaderData<typeof loader>();
  return (
    <main id="main-content">
      <PageHeader
        eyebrow="Research in public"
        title="Investigations"
        introduction="Follow a consequential decision as evidence develops. A living investigation exposes its mandate, claims, assumptions, capital stack, breakpoints, and verdict history."
      />
      <section className="site-container section-space">
        {active ? (
          <Link
            to={`/investigations/${active.slug}`}
            className="investigation-card group"
          >
            <span className="eyebrow">
              Investigation {active.number} · {active.status}
            </span>
            <h2>{active.title}</h2>
            <p>{active.decisionQuestion}</p>
            <span className="text-link">
              Open investigation room <ArrowRight aria-hidden="true" />
            </span>
          </Link>
        ) : (
          <p className="empty-state">No active investigation is published.</p>
        )}
      </section>
    </main>
  );
}
