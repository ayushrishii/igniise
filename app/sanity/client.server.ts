import { createClient } from "@sanity/client";

export function getSanityClient(preview = false) {
  const projectId = process.env.SANITY_PROJECT_ID;
  const dataset = process.env.SANITY_DATASET;
  if (!projectId || !dataset) throw new Error("Sanity is not configured.");

  return createClient({
    projectId,
    dataset,
    apiVersion: process.env.SANITY_API_VERSION || "2026-12-27",
    token: preview ? process.env.SANITY_VIEWER_TOKEN : undefined,
    useCdn: !preview,
    perspective: preview ? "drafts" : "published",
    stega: preview,
  });
}
