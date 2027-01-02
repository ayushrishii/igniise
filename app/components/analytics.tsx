import { Analytics } from "@vercel/analytics/react";
import { useEffect } from "react";
import { trackEvent } from "~/lib/analytics";

export function WebAnalytics() {
  if (!process.env.VERCEL) return null;
  return <Analytics />;
}

export function AnalyticsEvent({
  name,
}: {
  name: Parameters<typeof trackEvent>[0];
}) {
  useEffect(() => trackEvent(name), [name]);
  return null;
}
