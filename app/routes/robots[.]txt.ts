export function loader() {
  const origin = process.env.APP_ORIGIN || "http://localhost:5050";
  const body = `User-agent: *\nAllow: /\nDisallow: /studio\nDisallow: /api/\nDisallow: /subscribe/confirm\nDisallow: /subscribe/preferences\nDisallow: /subscribe/unsubscribe\n\nSitemap: ${origin}/sitemap.xml\n`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
