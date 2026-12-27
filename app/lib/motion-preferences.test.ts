import { describe, expect, it, vi } from "vitest";
import { shouldEnableSmoothScroll, scrollToTarget } from "./motion-preferences";

describe("motion preferences", () => {
  it("enables inertial scrolling only for fine pointers without reduced motion", () => {
    expect(
      shouldEnableSmoothScroll({ reducedMotion: false, coarsePointer: false }),
    ).toBe(true);
    expect(
      shouldEnableSmoothScroll({ reducedMotion: true, coarsePointer: false }),
    ).toBe(false);
    expect(
      shouldEnableSmoothScroll({ reducedMotion: false, coarsePointer: true }),
    ).toBe(false);
  });
});

describe("scrollToTarget", () => {
  it("scrolls smoothly and focuses the target heading without a second scroll", async () => {
    const heading = { focus: vi.fn(), setAttribute: vi.fn() };
    const target = {
      scrollIntoView: vi.fn().mockResolvedValue(undefined),
      querySelector: vi.fn().mockReturnValue(heading),
      matches: vi.fn().mockReturnValue(false),
    } as unknown as HTMLElement;
    await scrollToTarget(target, { reducedMotion: false });
    expect(target.scrollIntoView).toHaveBeenCalledWith({
      behavior: "smooth",
      block: "start",
    });
    expect(heading.focus).toHaveBeenCalledWith({ preventScroll: true });
  });

  it("focuses only the latest target after an interrupted scroll", async () => {
    let finishFirst!: () => void;
    const firstHeading = { focus: vi.fn(), setAttribute: vi.fn() };
    const secondHeading = { focus: vi.fn(), setAttribute: vi.fn() };
    const first = {
      scrollIntoView: vi.fn().mockReturnValue(
        new Promise<void>((resolve) => {
          finishFirst = resolve;
        }),
      ),
      querySelector: vi.fn().mockReturnValue(firstHeading),
      matches: vi.fn().mockReturnValue(false),
    } as unknown as HTMLElement;
    const second = {
      scrollIntoView: vi.fn().mockResolvedValue(undefined),
      querySelector: vi.fn().mockReturnValue(secondHeading),
      matches: vi.fn().mockReturnValue(false),
    } as unknown as HTMLElement;
    const pending = scrollToTarget(first, { reducedMotion: false });
    await scrollToTarget(second, { reducedMotion: false });
    finishFirst();
    await pending;
    expect(firstHeading.focus).not.toHaveBeenCalled();
    expect(secondHeading.focus).toHaveBeenCalledOnce();
  });
});
