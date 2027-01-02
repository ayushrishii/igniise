import { track } from "@vercel/analytics/react";

export function trackEvent(
  event:
    | "Subscription Confirmed"
    | "Participation Submitted"
    | "Executive Brief Download",
) {
  if (typeof window !== "undefined") track(event);
}
