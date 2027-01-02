export function sanitySettingsFromEnvironment(
  environment: Record<string, string | undefined>,
) {
  return {
    projectId:
      environment.SANITY_PROJECT_ID ||
      environment.SANITY_API_PROJECT_ID ||
      environment.SANITY_STUDIO_PROJECT_ID ||
      environment.NEXT_PUBLIC_SANITY_PROJECT_ID,
    dataset:
      environment.SANITY_DATASET ||
      environment.SANITY_API_DATASET ||
      environment.SANITY_STUDIO_DATASET ||
      environment.NEXT_PUBLIC_SANITY_DATASET,
    viewerToken:
      environment.SANITY_VIEWER_TOKEN || environment.SANITY_API_READ_TOKEN,
    editorToken:
      environment.SANITY_EDITOR_TOKEN || environment.SANITY_API_WRITE_TOKEN,
  };
}

export function contentStoreFromEnvironment(
  environment: Record<string, string | undefined>,
) {
  const { projectId, dataset } = sanitySettingsFromEnvironment(environment);
  return projectId && dataset ? "sanity" : "local";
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
