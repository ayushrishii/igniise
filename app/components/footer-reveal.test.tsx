import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { createRoutesStub } from "react-router";
import { FooterReveal } from "./footer-reveal";

describe("FooterReveal", () => {
  it("reveals the igniise banner as the final scroll space is reached", () => {
    Object.defineProperty(document.documentElement, "scrollHeight", {
      value: 1200,
      configurable: true,
    });
    Object.defineProperty(window, "innerHeight", {
      value: 800,
      configurable: true,
    });
    Object.defineProperty(window, "scrollY", {
      value: 400,
      configurable: true,
    });
    const Stub = createRoutesStub([{ path: "/", Component: FooterReveal }]);
    const { container } = render(<Stub />);
    fireEvent.scroll(window);
    expect(container.querySelector("section")).toHaveStyle({
      transform: "translateY(0px)",
    });
    expect(screen.getByRole("link", { name: "Back to top" })).toHaveAttribute(
      "href",
      "/",
    );
  });
});
