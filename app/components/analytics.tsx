import { useEffect } from "react";
import { trackEvent } from "~/lib/analytics";

export function PlausibleAnalytics() {
  const domain = process.env.PUBLIC_PLAUSIBLE_DOMAIN;
  if (!domain) return null;
  return (
    <script
      defer
      data-domain={domain}
      src={
        process.env.PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js"
      }
    />
  );
}

export function AnalyticsEvent({
  name,
}: {
  name: Parameters<typeof trackEvent>[0];
}) {
  useEffect(() => trackEvent(name), [name]);
  return null;
}
