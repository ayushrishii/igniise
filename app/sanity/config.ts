export function contentStoreFromEnvironment(
  environment: Record<string, string | undefined>,
) {
  return environment.SANITY_PROJECT_ID && environment.SANITY_DATASET
    ? "sanity"
    : "local";
}

export function safePreviewRedirect(
  value: string | null | undefined,
  origin: string,
) {
  if (!value) return "/";
  try {
    const destination = new URL(value, origin);
    if (destination.origin !== new URL(origin).origin) return "/";
    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return "/";
  }
}
