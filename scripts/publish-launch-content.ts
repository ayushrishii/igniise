import { createClient } from "@sanity/client";
import { sanitySettingsFromEnvironment } from "../app/sanity/config";
import {
  buildLaunchPublication,
  LAUNCH_DRAFT_IDS,
  type LaunchDocument,
} from "../app/lib/launch-publication";

const { projectId, dataset, editorToken } = sanitySettingsFromEnvironment(
  process.env,
);
if (!projectId || !dataset || !editorToken) {
  throw new Error("Sanity project, dataset, and editor token are required.");
}

const client = createClient({
  projectId,
  dataset,
  token: editorToken,
  apiVersion: process.env.SANITY_API_VERSION || "2026-12-27",
  useCdn: false,
  perspective: "drafts",
});

async function getDocuments(ids: readonly string[]) {
  const documents = await Promise.all(
    ids.map((id) => client.getDocument<LaunchDocument>(id)),
  );
  return documents.flatMap((document) => (document ? [document] : []));
}

const drafts = await getDocuments(LAUNCH_DRAFT_IDS);
const published = buildLaunchPublication(drafts, new Date().toISOString());
const publishedIds = published.map((document) => document._id);

if (!process.argv.includes("--publish")) {
  console.log(
    `Dry run validated ${published.length} launch documents. No Sanity changes made. Run with --publish to create the published versions.`,
  );
} else {
  let transaction = client.transaction();
  for (const document of published) {
    transaction = transaction.createOrReplace(document);
  }
  await transaction.commit();

  const readBack = await getDocuments(publishedIds);
  if (readBack.length !== published.length) {
    throw new Error(
      `Publication read-back returned ${readBack.length} of ${published.length} documents.`,
    );
  }
  if (JSON.stringify(readBack).includes('"_ref":"drafts.')) {
    throw new Error("Publication read-back contains a draft reference.");
  }
  console.log(
    `Published and verified ${readBack.length} launch documents. Drafts remain available for editorial revision.`,
  );
}
