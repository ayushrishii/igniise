import { validatePreviewUrl } from "@sanity/preview-url-secret";
import { redirect } from "react-router";
import { getSanityClient } from "~/sanity/client.server";
import {
  safePreviewRedirect,
  sanitySettingsFromEnvironment,
} from "~/sanity/config";
import { enablePreviewCookie } from "~/sanity/session.server";

export async function loader({ request }: { request: Request }) {
  const { viewerToken } = sanitySettingsFromEnvironment(process.env);
  if (!viewerToken || !process.env.SANITY_PREVIEW_SECRET) {
    throw new Response("Preview is not configured.", { status: 503 });
  }

  const { isValid, redirectTo } = await validatePreviewUrl(
    getSanityClient(true),
    request.url,
  );
  if (!isValid)
    throw new Response("Invalid preview signature.", { status: 401 });
  const origin = new URL(request.url).origin;

  return redirect(safePreviewRedirect(redirectTo, origin), {
    headers: { "Set-Cookie": await enablePreviewCookie() },
  });
}
