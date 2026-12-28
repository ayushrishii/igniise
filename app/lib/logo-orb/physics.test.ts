import { inertia, spring } from "motion";
import { describe, expect, it } from "vitest";
import {
  clampAngularVelocity,
  easeOutCubic,
  exponentialAlpha,
  pressStrength,
  screenToSphereDirection,
} from "./math";

describe("logo orb physics", () => {
  it("uses stable smoothing, press strength, and clamped release velocity", () => {
    expect(exponentialAlpha(0.045, 0.045)).toBeCloseTo(1 - Math.exp(-1));
    expect(pressStrength(80)).toBeCloseTo(1);
    expect(pressStrength(430)).toBeCloseTo(0.15 + 0.85 * Math.exp(-1));
    expect(clampAngularVelocity(9)).toBe(3);
    expect(clampAngularVelocity(-9)).toBe(-3);
  });

  it("uses cubic entrance easing and unit-sphere pointer directions", () => {
    expect(easeOutCubic(0)).toBe(0);
    expect(easeOutCubic(1)).toBe(1);
    expect(easeOutCubic(0.5)).toBeCloseTo(0.875);
    expect(
      screenToSphereDirection(530, 470, [1000, 1000], [0.53, 0.47], [0, 0]),
    ).toEqual([0, 0, 1]);
    const direction = screenToSphereDirection(
      700,
      400,
      [1000, 1000],
      [0.53, 0.47],
      [0.4, -0.2],
    );
    expect(Math.hypot(...direction)).toBeCloseTo(1, 5);
  });

  it("steps Motion inertia and spring generators by elapsed milliseconds", () => {
    const spin = inertia({
      keyframes: [0],
      velocity: 2,
      power: 1.6,
      timeConstant: 1600,
      restDelta: 0.001,
    });
    const pulse = spring({ keyframes: [0, 1], stiffness: 100, damping: 8 });
    expect(spin.next(0).value).toBe(0);
    expect(spin.next(100).value).not.toBe(0);
    expect(pulse.next(0).value).toBe(0);
  });
});
