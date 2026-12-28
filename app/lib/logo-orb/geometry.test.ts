import { describe, expect, it } from "vitest";
import {
  createFibonacciPoints,
  createOrbGeometry,
  isOpaquePixel,
  parseSvgViewBox,
  projectLogoPoints,
} from "./geometry";
import type { RasterizedLogo } from "./types";

function fakeRaster(red: number, green: number, blue: number): RasterizedLogo {
  const width = 64;
  const height = 32;
  const pixels = new Uint8ClampedArray(width * height * 4);
  for (let y = 8; y < 24; y += 1) {
    for (let x = 8; x < 56; x += 1) {
      const offset = (y * width + x) * 4;
      pixels[offset] = red;
      pixels[offset + 1] = green;
      pixels[offset + 2] = blue;
      pixels[offset + 3] = 255;
    }
  }
  return { width, height, pixels };
}

describe("logo orb geometry", () => {
  it("creates stable unit-sphere points", () => {
    const first = createFibonacciPoints(12_000);
    const second = createFibonacciPoints(12_000);
    expect(first).toEqual(second);
    expect(first).toHaveLength(36_000);
    for (let i = 0; i < first.length; i += 3) {
      expect(Math.hypot(first[i]!, first[i + 1]!, first[i + 2]!)).toBeCloseTo(
        1,
        5,
      );
    }
  });

  it("parses viewBox, attribute dimensions, and opacity", () => {
    expect(parseSvgViewBox('<svg viewBox="0 0 256 128"></svg>')).toEqual({
      x: 0,
      y: 0,
      width: 256,
      height: 128,
    });
    expect(parseSvgViewBox('<svg width="320" height="160"></svg>')).toEqual({
      x: 0,
      y: 0,
      width: 320,
      height: 160,
    });
    expect(isOpaquePixel(127)).toBe(false);
    expect(isOpaquePixel(128)).toBe(true);
  });

  it("normalizes the silhouette and scales it onto the front hemisphere", () => {
    const projected = projectLogoPoints(
      [
        { x: 0, y: 0, r: 255, g: 255, b: 255 },
        { x: 256, y: 128, r: 255, g: 255, b: 255 },
      ],
      { logoScale: 1, logoAspectFix: true },
    );
    expect(projected).toHaveLength(6);
    expect(projected[0]).toBeCloseTo(-0.85);
    expect(projected[3]).toBeCloseTo(0.85);
    expect(projected[1]).toBeLessThan(0);
    expect(projected[4]).toBeGreaterThan(0);
    expect(projected[2]).toBeGreaterThan(0);
    expect(projected[5]).toBeGreaterThan(0);
  });

  it("builds identical 17,800-vertex buffers with fibre offsets", async () => {
    const rasterize = async () => fakeRaster(255, 255, 255);
    const options = {
      rasterize,
      logoScale: 0.59,
      logoAspectFix: true,
      logoColorSource: "uniform" as const,
    };
    const first = await createOrbGeometry(
      '<svg viewBox="0 0 256 128"><path d="M0 0h256v128H0z" /></svg>',
      options,
    );
    const second = await createOrbGeometry(
      '<svg viewBox="0 0 256 128"><path d="M0 0h256v128H0z" /></svg>',
      options,
    );

    expect(first.positions).toHaveLength(17_800 * 3);
    expect(first.seeds).toHaveLength(17_800);
    expect(first.tips).toHaveLength(17_800);
    expect(first.colours).toHaveLength(17_800 * 4);
    expect(first.logoCount).toBe(5_800);
    expect(first.positions).toEqual(second.positions);
    expect(first.seeds).toEqual(second.seeds);
    expect(first.colours).toEqual(second.colours);
    expect(first.tips.slice(0, 6)).toEqual(
      new Float32Array([0, 1 / 3, 1 / 3, 2 / 3, 2 / 3, 1]),
    );
  });

  it("preserves SVG colours only when requested", async () => {
    const rasterize = async () => fakeRaster(51, 102, 204);
    const coloured = await createOrbGeometry(
      '<svg viewBox="0 0 256 128"><path d="M0 0h256v128H0z" /></svg>',
      { rasterize, logoColorSource: "svg" },
    );
    const uniform = await createOrbGeometry(
      '<svg viewBox="0 0 256 128"><path d="M0 0h256v128H0z" /></svg>',
      { rasterize, logoColorSource: "uniform" },
    );
    const logoColourOffset = 12_000 * 4;
    expect(
      coloured.colours.slice(logoColourOffset, logoColourOffset + 4),
    ).toEqual(new Float32Array([51 / 255, 102 / 255, 204 / 255, 1]));
    expect(
      Array.from(uniform.colours.slice(logoColourOffset, logoColourOffset + 4)),
    ).toEqual([1, 1, 1, 1]);
  });
});
