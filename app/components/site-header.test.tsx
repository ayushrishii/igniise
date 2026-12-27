import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteHeader } from "./site-header";

describe("SiteHeader", () => {
  it("exposes the primary editorial destinations in a semantic navigation", () => {
    const Stub = createRoutesStub([
      { path: "/", Component: SiteHeader },
      { path: "/research", Component: () => <p>Research</p> },
    ]);

    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByRole("navigation", { name: "Primary" })).toBeVisible();
    expect(
      screen.getByRole("link", { name: "Research", hidden: true }),
    ).toHaveAttribute("href", "/research");
    expect(
      screen.getByRole("link", { name: "Investigations", hidden: true }),
    ).toHaveAttribute("href", "/investigations");
    expect(
      screen.getByRole("link", { name: "Sovereign Builder", hidden: true }),
    ).toHaveAttribute("href", "/sovereign-builder");
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute(
      "aria-controls",
      "site-menu",
    );
  });
});
