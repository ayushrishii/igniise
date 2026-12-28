import type { OrbPalette, OrbTone } from "./types";

export function defaultOrbPalette(tone: OrbTone): OrbPalette {
  if (tone === "white") {
    return {
      background: [8 / 255, 8 / 255, 8 / 255],
      shade: [0.36, 0.37, 0.38],
      light: [1, 1, 0.98],
      impact: [0.94, 0.94, 0.91],
    };
  }
  return {
    background: [8 / 255, 8 / 255, 8 / 255],
    shade: [0.85, 0.29, 0.055],
    light: [1, 0.86, 0.43],
    impact: [1, 0.52, 0.16],
  };
}
