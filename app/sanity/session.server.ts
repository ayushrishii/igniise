import { createCookie } from "react-router";

const previewCookie = createCookie("igniise-preview", {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.APP_ORIGIN?.startsWith("https:"),
  secrets: [
    process.env.SANITY_PREVIEW_SECRET || "local-preview-secret-change-me",
  ],
  path: "/",
  maxAge: 60 * 60 * 8,
});

export async function getPreviewState(request: Request) {
  const value = await previewCookie.parse(request.headers.get("Cookie"));
  return { preview: value?.enabled === true };
}

export async function enablePreviewCookie() {
  return previewCookie.serialize({ enabled: true });
}

export async function disablePreviewCookie() {
  return previewCookie.serialize({ enabled: false }, { maxAge: 0 });
}
