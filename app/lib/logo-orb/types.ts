export type OrbTone = "gold" | "white";
export type LogoColorSource = "uniform" | "svg";
export type Vec2 = [number, number];
export type Vec3 = [number, number, number];

export interface OrbGeometry {
  positions: Float32Array;
  seeds: Float32Array;
  tips: Float32Array;
  colours: Float32Array;
  logoCount: number;
}

export interface RasterizedLogo {
  width: number;
  height: number;
  pixels: Uint8ClampedArray;
}

export type SvgRasterizer = (svgRaw: string) => Promise<RasterizedLogo>;

export interface LogoSample {
  x: number;
  y: number;
  r: number;
  g: number;
  b: number;
}

export interface LogoBounds {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
}

export interface ProjectLogoOptions {
  logoScale?: number;
  logoAspectFix?: boolean;
  bounds?: LogoBounds;
}

export interface OrbGeometryOptions extends ProjectLogoOptions {
  logoColorSource?: LogoColorSource;
  rasterize?: SvgRasterizer;
}

export interface OrbPalette {
  background: Vec3;
  shade: Vec3;
  light: Vec3;
  impact: Vec3;
}

export interface OrbImpact {
  direction: Vec3;
  startTime: number;
  strength: number;
}

export interface OrbBurst {
  direction: Vec3;
  rotation: Vec2;
  spin: number;
  startTime: number;
  seed: number;
  life: number;
  power: number;
}

export interface OrbRenderState {
  time: number;
  size: Vec2;
  center: Vec2;
  rotation: Vec2;
  pointer: Vec3;
  enter: Vec2;
  impacts: readonly OrbImpact[];
  bursts: readonly OrbBurst[];
  pulse: number;
  debris: boolean;
}
