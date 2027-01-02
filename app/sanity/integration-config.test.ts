import { describe, expect, it } from "vitest";
import * as config from "./config";

describe("Vercel Sanity integration configuration", () => {
  it("reads project, dataset, and credential aliases", () => {
    const environment = {
      SANITY_API_PROJECT_ID: "integration-project",
      SANITY_API_DATASET: "integration-dataset",
      SANITY_API_READ_TOKEN: "reader",
      SANITY_API_WRITE_TOKEN: "writer",
    };

    expect(config.contentStoreFromEnvironment(environment)).toBe("sanity");
    expect(config.sanitySettingsFromEnvironment(environment)).toEqual({
      projectId: "integration-project",
      dataset: "integration-dataset",
      viewerToken: "reader",
      editorToken: "writer",
    });
  });

  it("prefers explicit application settings over integration aliases", () => {
    expect(
      config.sanitySettingsFromEnvironment({
        SANITY_PROJECT_ID: "application-project",
        SANITY_API_PROJECT_ID: "integration-project",
        SANITY_DATASET: "application-dataset",
        SANITY_API_DATASET: "integration-dataset",
        SANITY_VIEWER_TOKEN: "application-reader",
        SANITY_API_READ_TOKEN: "integration-reader",
        SANITY_EDITOR_TOKEN: "application-writer",
        SANITY_API_WRITE_TOKEN: "integration-writer",
      }),
    ).toEqual({
      projectId: "application-project",
      dataset: "application-dataset",
      viewerToken: "application-reader",
      editorToken: "application-writer",
    });
  });
});
