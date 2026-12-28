import type { OrbPalette, OrbTone, Vec3 } from "./types";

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

let colourContext: CanvasRenderingContext2D | null | undefined;

function readCssColour(value: string): Vec3 | null {
  if (!value.trim()) return null;
  if (colourContext === undefined) {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    colourContext = canvas.getContext("2d", { willReadFrequently: true });
  }
  if (!colourContext) return null;
  colourContext.clearRect(0, 0, 1, 1);
  colourContext.fillStyle = value;
  colourContext.fillRect(0, 0, 1, 1);
  const pixel = colourContext.getImageData(0, 0, 1, 1).data;
  return [pixel[0]! / 255, pixel[1]! / 255, pixel[2]! / 255];
}

export function themedOrbPalette(
  element: HTMLElement,
  tone: OrbTone,
): OrbPalette {
  const fallback = defaultOrbPalette(tone);
  const styles = getComputedStyle(element);
  return {
    background:
      readCssColour(styles.getPropertyValue("--orb-background")) ??
      fallback.background,
    shade:
      readCssColour(styles.getPropertyValue("--orb-shade")) ?? fallback.shade,
    light:
      readCssColour(styles.getPropertyValue("--orb-light")) ?? fallback.light,
    impact:
      readCssColour(styles.getPropertyValue("--orb-impact")) ?? fallback.impact,
  };
}
