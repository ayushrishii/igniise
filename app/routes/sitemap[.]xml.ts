import { canonicalUrl } from "~/lib/seo";
import { fetchArticles, fetchInvestigations } from "~/services/content.server";

export async function loader() {
  const origin = process.env.APP_ORIGIN || "http://localhost:5050";
  const [research, essays, investigations] = await Promise.all([
    fetchArticles("research"),
    fetchArticles("sovereign-builder"),
    fetchInvestigations(),
  ]);
  const staticPaths = [
    "/",
    "/research",
    "/investigations",
    "/sovereign-builder",
    "/about",
    "/subscribe",
    "/editorial-policy",
    "/corrections",
    "/privacy",
  ];
  const entries = [
    ...staticPaths.map((path) => ({ path, modified: null as string | null })),
    ...[...research, ...essays].map((article) => ({
      path: `/${article.section}/${article.slug}`,
      modified: article.updatedAt || article.publishedAt,
    })),
    ...investigations.map((investigation) => ({
      path: `/investigations/${investigation.slug}`,
      modified: investigation.verdicts[0]?.date || null,
    })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.map((entry) => `<url><loc>${canonicalUrl(entry.path, origin)}</loc>${entry.modified ? `<lastmod>${new Date(entry.modified).toISOString()}</lastmod>` : ""}</url>`).join("")}</urlset>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=900",
    },
  });
}
