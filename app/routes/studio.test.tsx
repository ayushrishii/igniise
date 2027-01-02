import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import StudioRoute from "./studio";

describe("StudioRoute", () => {
  it("explains missing configuration without loading Studio", async () => {
    const Stub = createRoutesStub([
      {
        path: "/studio",
        Component: StudioRoute,
        HydrateFallback: () => null,
        loader: () => ({ configured: false }),
      },
    ]);

    render(<Stub initialEntries={["/studio"]} />);

    expect(
      await screen.findByRole("heading", {
        name: "Editorial office not configured",
      }),
    ).toBeVisible();
    expect(
      screen.getByText("SANITY_PROJECT_ID", { exact: true }),
    ).toBeVisible();
  });
});
