import type { Vec2, Vec3 } from "./types";

export function exponentialAlpha(
  dtSeconds: number,
  timeConstant: number,
): number {
  return 1 - Math.exp(-dtSeconds / timeConstant);
}

export function pressStrength(pressMs: number): number {
  return 0.15 + 0.85 * Math.exp(-Math.max(0, pressMs - 80) / 350);
}

export function clampAngularVelocity(value: number): number {
  return Math.max(-3, Math.min(3, value));
}

export function easeOutCubic(value: number): number {
  const progress = Math.max(0, Math.min(1, value));
  return 1 - (1 - progress) ** 3;
}

function normalize(vector: Vec3): Vec3 {
  const length = Math.hypot(...vector) || 1;
  return [vector[0] / length, vector[1] / length, vector[2] / length];
}

function rotateX(vector: Vec3, angle: number): Vec3 {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  return [
    vector[0],
    vector[1] * cosine - vector[2] * sine,
    vector[1] * sine + vector[2] * cosine,
  ];
}

function rotateY(vector: Vec3, angle: number): Vec3 {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  return [
    vector[0] * cosine + vector[2] * sine,
    vector[1],
    -vector[0] * sine + vector[2] * cosine,
  ];
}

export function screenToSphereDirection(
  x: number,
  y: number,
  size: Vec2,
  center: Vec2,
  rotation: Vec2,
): Vec3 {
  const radius = Math.max(
    0.001,
    Math.min(size[0] * 0.29, size[1] * 0.275),
  );
  let localX = (x - size[0] * center[0]) / radius;
  let localY = (y - size[1] * center[1]) / radius;
  const planarLength = Math.hypot(localX, localY);
  if (planarLength > 1) {
    localX /= planarLength;
    localY /= planarLength;
  }
  const direction = normalize([
    localX,
    localY,
    Math.sqrt(Math.max(0, 1 - localX * localX - localY * localY)),
  ]);
  return rotateX(rotateY(direction, -rotation[0]), -rotation[1]);
}
