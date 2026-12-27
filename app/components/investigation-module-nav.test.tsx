import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { InvestigationModuleNav } from "./investigation-module-nav";

describe("InvestigationModuleNav", () => {
  it("marks the visible investigation module as the current location", () => {
    let notify!: (entries: IntersectionObserverEntry[]) => void;
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(callback: (entries: IntersectionObserverEntry[]) => void) {
          notify = callback;
        }
        observe() {}
        disconnect() {}
      },
    );
    const { container } = render(
      <InvestigationModuleNav
        modules={[
          ["mandate", "Mandate"],
          ["ledger", "Thesis ledger"],
        ]}
      />,
    );
    const ledger = document.createElement("section");
    ledger.id = "ledger";
    container.append(ledger);
    expect(screen.getByRole("link", { name: "/0.1Mandate" })).toHaveAttribute(
      "aria-current",
      "location",
    );
    act(() =>
      notify([
        {
          target: ledger,
          isIntersecting: true,
        } as unknown as IntersectionObserverEntry,
      ]),
    );
    expect(
      screen.getByRole("link", { name: "/0.2Thesis ledger" }),
    ).toHaveAttribute("aria-current", "location");
  });
});
