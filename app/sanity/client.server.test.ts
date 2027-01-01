// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { getSanityClient } from "./client.server";

const originalEnvironment = { ...process.env };

describe("Sanity preview client", () => {
  beforeEach(() => {
    process.env.SANITY_PROJECT_ID = "project";
    process.env.SANITY_DATASET = "production";
    process.env.SANITY_VIEWER_TOKEN = "viewer";
    process.env.APP_ORIGIN = "https://www.igniise.com";
    delete process.env.SANITY_STUDIO_URL;
  });

  afterEach(() => {
    process.env = { ...originalEnvironment };
  });

  it("provides the embedded Studio URL when enabling stega", () => {
    const client = getSanityClient(true);

    expect(client.config().stega).toEqual({
      enabled: true,
      studioUrl: "https://www.igniise.com/studio",
    });
  });
});
