import { render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Reveal } from "./reveal";

describe("Reveal", () => {
  it("uses an observer fallback without hiding content when observers are unavailable", () => {
    const callback = vi.fn();
    vi.stubGlobal(
      "IntersectionObserver",
      class {
        constructor(handler: (entries: IntersectionObserverEntry[]) => void) {
          callback.mockImplementation(handler);
        }
        observe() {}
        unobserve() {}
        disconnect() {}
      },
    );
    vi.stubGlobal("CSS", { supports: () => false });
    const { container } = render(
      <Reveal>
        <p>Research evidence</p>
      </Reveal>,
    );
    const element = container.firstElementChild!;
    expect(element).toHaveAttribute("data-reveal-state", "pending");
    callback([
      { isIntersecting: true, target: element } as IntersectionObserverEntry,
    ]);
    expect(element).toHaveAttribute("data-reveal-state", "entered");
    expect(element).toHaveTextContent("Research evidence");
  });

  it("leaves content visible when IntersectionObserver is missing", () => {
    vi.stubGlobal("IntersectionObserver", undefined);
    const { container } = render(
      <Reveal>
        <p>Readable without motion</p>
      </Reveal>,
    );
    expect(container.firstElementChild).not.toHaveAttribute(
      "data-reveal-state",
      "pending",
    );
    expect(container.firstElementChild).toHaveTextContent(
      "Readable without motion",
    );
  });
});
