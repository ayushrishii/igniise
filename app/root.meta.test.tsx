import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as root from "./root";
import { enablePreviewCookie } from "./sanity/session.server";

const originalEnvironment = { ...process.env };

describe("root preview metadata", () => {
  beforeEach(() => {
    process.env.SANITY_PREVIEW_SECRET = "test-preview-secret";
  });

  afterEach(() => {
    process.env = { ...originalEnvironment };
  });

  it("marks signed preview responses as noindex", async () => {
    expect(root.meta).toBeTypeOf("function");
    const cookie = await enablePreviewCookie();
    const request = new Request("https://www.igniise.com/", {
      headers: { Cookie: cookie.split(";")[0] },
    });

    const data = await root.loader({ request } as never);
    expect(
      root.meta?.({
        matches: [{ id: "root", loaderData: data }],
      } as never),
    ).toEqual([{ name: "robots", content: "noindex, nofollow" }]);
  });

  it("leaves normal public metadata unchanged", async () => {
    const request = new Request("https://www.igniise.com/");
    const data = await root.loader({ request } as never);
    expect(
      root.meta?.({
        matches: [{ id: "root", loaderData: data }],
      } as never),
    ).toEqual([]);
  });
});
