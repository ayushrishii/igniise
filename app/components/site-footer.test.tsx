import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { describe, expect, it } from "vitest";
import { SiteFooter } from "./site-footer";

describe("SiteFooter", () => {
  it("links the public profile to Substack", () => {
    const Stub = createRoutesStub([{ path: "/", Component: SiteFooter }]);
    render(<Stub initialEntries={["/"]} />);

    expect(screen.getByRole("link", { name: "Substack" })).toHaveAttribute(
      "href",
      "https://ayushrishi.substack.com",
    );
  });
});
