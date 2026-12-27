import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("research", "routes/research.tsx"),
  route("research/:slug", "routes/research.$slug.tsx"),
  route("investigations", "routes/investigations.tsx"),
  route("investigations/:slug", "routes/investigations.$slug.tsx"),
  route("sovereign-builder", "routes/sovereign-builder.tsx"),
  route("sovereign-builder/:slug", "routes/sovereign-builder.$slug.tsx"),
  route("about", "routes/about.tsx"),
  route("editorial-policy", "routes/editorial-policy.tsx"),
  route("corrections", "routes/corrections.tsx"),
  route("privacy", "routes/privacy.tsx"),
  route("subscribe", "routes/subscribe.tsx"),
  route("subscribe/confirm", "routes/subscribe.confirm.tsx"),
  route("subscribe/preferences", "routes/subscribe.preferences.tsx"),
  route("subscribe/unsubscribe", "routes/subscribe.unsubscribe.tsx"),
  route("participate", "routes/participate.tsx"),
  route("studio/*", "routes/studio.tsx"),
  route("api/preview/enable", "routes/api.preview.enable.ts"),
  route("api/preview/disable", "routes/api.preview.disable.ts"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
