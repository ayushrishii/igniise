declare global {
  interface Window {
    plausible?: (event: string) => void;
  }
}

export function trackEvent(
  event:
    | "Subscription Confirmed"
    | "Participation Submitted"
    | "Executive Brief Download",
) {
  if (typeof window !== "undefined") window.plausible?.(event);
}
