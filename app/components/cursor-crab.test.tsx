import { fireEvent, render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CursorCrab } from "./cursor-crab";
import { clampCrabPosition } from "~/lib/crab-position";

describe("CursorCrab", () => {
  it("appears after deliberate pointer movement without intercepting interactions", () => {
    vi.stubGlobal(
      "matchMedia",
      vi
        .fn()
        .mockReturnValue({
          matches: false,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }),
    );
    const { container } = render(<CursorCrab />);
    const crab = container.firstElementChild!;
    expect(crab).toHaveAttribute("data-visible", "false");
    fireEvent.pointerMove(window, { clientX: 400, clientY: 300 });
    expect(crab).toHaveAttribute("data-visible", "true");
    expect(crab).toHaveAttribute("aria-hidden", "true");
    expect(crab).toHaveStyle({ pointerEvents: "none" });
  });

  it("remains hidden for reduced motion", () => {
    vi.stubGlobal(
      "matchMedia",
      vi
        .fn()
        .mockReturnValue({
          matches: true,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }),
    );
    const { container } = render(<CursorCrab />);
    fireEvent.pointerMove(window, { clientX: 400, clientY: 300 });
    expect(container.firstElementChild).toHaveAttribute(
      "data-visible",
      "false",
    );
  });
});

describe("clampCrabPosition", () => {
  it("keeps the crab within the viewport", () => {
    expect(
      clampCrabPosition({ x: 1200, y: 900, width: 1000, height: 700 }),
    ).toEqual({ x: 904, y: 644 });
  });
});
