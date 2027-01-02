import { createClient } from "@sanity/client";
import { sanitySettingsFromEnvironment } from "./config";

export function getSanityClient(preview = false) {
  const { projectId, dataset, viewerToken } = sanitySettingsFromEnvironment(
    process.env,
  );
  if (!projectId || !dataset) throw new Error("Sanity is not configured.");

  return createClient({
    projectId,
    dataset,
    apiVersion: process.env.SANITY_API_VERSION || "2026-12-27",
    token: preview ? viewerToken : undefined,
    useCdn: !preview,
    perspective: preview ? "drafts" : "published",
    stega: preview
      ? {
          enabled: true,
          studioUrl:
            process.env.SANITY_STUDIO_URL ||
            `${process.env.APP_ORIGIN || "http://localhost:5050"}/studio`,
        }
      : false,
  });
}
