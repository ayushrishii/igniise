import { render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Preloader } from "./preloader";

describe("Preloader", () => {
  it("plays the v0 stroke-and-fill startup sequence once per session", async () => {
    sessionStorage.clear();
    vi.stubGlobal(
      "matchMedia",
      vi.fn().mockReturnValue({
        matches: false,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      }),
    );
    Object.defineProperty(SVGElement.prototype, "getTotalLength", {
      value: () => 100,
      configurable: true,
    });
    render(<Preloader />);
    await waitFor(() =>
      expect(screen.getByText("Loading igniise")).toBeInTheDocument(),
    );
    expect(document.documentElement).toHaveAttribute("data-preloading");
  });

  it("skips the sequence when already shown", async () => {
    sessionStorage.setItem("igniise_preloader_shown", "1");
    const { container } = render(<Preloader />);
    await waitFor(() => expect(container).toBeEmptyDOMElement());
  });
});
