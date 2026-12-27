export function clampCrabPosition({
  x,
  y,
  width,
  height,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
}) {
  return {
    x: Math.min(Math.max(16, x), Math.max(16, width - 96)),
    y: Math.min(Math.max(16, y), Math.max(16, height - 56)),
  };
}
