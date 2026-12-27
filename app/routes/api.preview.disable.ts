import { redirect } from "react-router";
import { disablePreviewCookie } from "~/sanity/session.server";
import { safePreviewRedirect } from "~/sanity/config";

export async function loader({ request }: { request: Request }) {
  const origin = new URL(request.url).origin;
  const destination = safePreviewRedirect(
    new URL(request.url).searchParams.get("redirect"),
    origin,
  );
  return redirect(destination, {
    headers: { "Set-Cookie": await disablePreviewCookie() },
  });
}
