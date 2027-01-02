import { StaticDocument } from "~/components/static-document";
import { withPreviewNoindex } from "~/lib/seo";
import type { Route } from "./+types/about";

export function meta({ matches }: Route.MetaArgs) {
  return withPreviewNoindex(matches, [
    { title: "About Ayush — igniise" },
    {
      name: "description",
      content:
        "Why Ayush Rishi is building igniise, what he investigates, and which professional conversations he welcomes.",
    },
  ]);
}

export default function About() {
  return (
    <StaticDocument
      eyebrow="Independent research by Ayush Rishi"
      title="About Ayush"
      introduction="I study how private capital finances the physical economy—and how trusted relationships become ownership."
      sections={[
        {
          title: "What I am building",
          paragraphs: [
            "igniise is an open investment office: a public deal lab and evolving body of investment judgment. It documents how I evaluate real assets, private companies, transactions, and the path toward origination and ownership.",
            "I am a serious practitioner-in-training, not a finished authority. The work is the proof readers can inspect: decision questions, sources, assumptions, countercases, revisions, and verdicts.",
          ],
        },
        {
          title: "What I investigate",
          bullets: [
            "Capital formation around infrastructure and real assets",
            "Public-transaction mechanics and financing constraints",
            "Private-company ownership and durable cash flow",
            "Career capital, trust, apprenticeship, and origination",
          ],
        },
        {
          title: "Conversations I welcome",
          paragraphs: [
            "I welcome practitioners who can correct an assumption, contribute operating evidence, compare notes on a related question, or discuss a role, transaction, or project connected to the work. A useful disagreement is often the best reason to start a conversation.",
          ],
        },
        {
          title: "Independence and boundaries",
          paragraphs: [
            "igniise is independent. It does not represent, and is not sponsored or endorsed by, ATB or any other employer. It does not use client information, internal materials, identifiable account stories, or non-public transaction information.",
            "Published research is general and educational, not personalized investment advice. Relevant financial or professional interests and any paid promotion must be disclosed.",
          ],
        },
      ]}
      action={{ label: "Discuss the work", to: "/participate?type=discuss" }}
    />
  );
}
