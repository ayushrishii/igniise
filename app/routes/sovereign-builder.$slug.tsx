import { useLoaderData } from "react-router";
import { stegaClean } from "@sanity/client/stega";
import { getPreviewState } from "~/sanity/session.server";
import { fetchArticle } from "~/services/content.server";
import { ArticleView } from "./research.$slug";
import { socialMeta } from "~/lib/seo";
import type { Route } from "./+types/sovereign-builder.$slug";

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData?.article)
    return [
      { title: "Essay not found — igniise" },
      { name: "robots", content: "noindex" },
    ];
  const title = `${loaderData.article.title} — The Sovereign Builder — igniise`;
  return [
    { title },
    { name: "description", content: loaderData.article.excerpt },
    ...socialMeta({
      title,
      description: loaderData.article.excerpt,
      path: `/sovereign-builder/${loaderData.article.slug}`,
      origin: process.env.APP_ORIGIN || "http://localhost:5050",
    }),
    ...(loaderData.preview
      ? [{ name: "robots", content: "noindex, nofollow" }]
      : []),
  ];
}

export async function loader({ request, params }: Route.LoaderArgs) {
  const { preview } = await getPreviewState(request);
  const article = await fetchArticle(params.slug, preview);
  if (!article || stegaClean(article.section) !== "sovereign-builder")
    throw new Response("Essay not found", { status: 404 });
  return { article, preview };
}

export default function SovereignBuilderArticle() {
  const { article, preview } = useLoaderData<typeof loader>();
  return <ArticleView article={article} preview={preview} />;
}
