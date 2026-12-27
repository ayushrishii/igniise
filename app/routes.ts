import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("studio/*", "routes/studio.tsx"),
  route("api/preview/enable", "routes/api.preview.enable.ts"),
  route("api/preview/disable", "routes/api.preview.disable.ts"),
] satisfies RouteConfig;
