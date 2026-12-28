import type {
  LogoBounds,
  LogoSample,
  OrbGeometry,
  OrbGeometryOptions,
  ProjectLogoOptions,
  RasterizedLogo,
} from "./types";

const SAMPLE_SIZE = 256;
const SPHERE_POINTS = 12_000;
const LOGO_POINTS = 5_800;
const TIP_OFFSETS = [0, 1 / 3, 1 / 3, 2 / 3, 2 / 3, 1] as const;

function hash(index: number): number {
  const value = Math.sin(index * 12.9898) * 43758.5453;
  return value - Math.floor(value);
}

function numericAttribute(svgRaw: string, name: string): number | null {
  const match = svgRaw.match(
    new RegExp(`${name}\\s*=\\s*["']\\s*(-?[\\d.eE]+)(?:px)?\\s*["']`),
  );
  if (!match) return null;
  const value = Number(match[1]);
  return Number.isFinite(value) && value > 0 ? value : null;
}

export function parseSvgViewBox(svgRaw: string): {
  x: number;
  y: number;
  width: number;
  height: number;
} {
  const match = svgRaw.match(
    /viewBox\s*=\s*["']\s*(-?[\d.eE]+)[\s,]+(-?[\d.eE]+)[\s,]+(-?[\d.eE]+)[\s,]+(-?[\d.eE]+)\s*["']/,
  );
  if (match) {
    const [x, y, width, height] = match.slice(1).map(Number);
    if (
      [x, y, width, height].every(Number.isFinite) &&
      width > 0 &&
      height > 0
    ) {
      return { x, y, width, height };
    }
  }
  const width = numericAttribute(svgRaw, "width");
  const height = numericAttribute(svgRaw, "height");
  if (width && height) return { x: 0, y: 0, width, height };
  return { x: 0, y: 0, width: SAMPLE_SIZE, height: SAMPLE_SIZE };
}

export function isOpaquePixel(alpha: number): boolean {
  return alpha > 127;
}

export function createFibonacciPoints(count = SPHERE_POINTS): Float32Array {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const angle = i * 2.39996323;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  return positions;
}

function boundsFor(samples: readonly LogoSample[]): LogoBounds {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const sample of samples) {
    minX = Math.min(minX, sample.x);
    minY = Math.min(minY, sample.y);
    maxX = Math.max(maxX, sample.x);
    maxY = Math.max(maxY, sample.y);
  }
  if (!Number.isFinite(minX) || maxX <= minX || maxY <= minY) {
    throw new Error("The SVG does not contain an opaque silhouette");
  }
  return { minX, minY, maxX, maxY };
}

export function projectLogoPoints(
  samples: readonly LogoSample[],
  options: ProjectLogoOptions = {},
): Float32Array {
  const { logoScale = 0.59, logoAspectFix = true } = options;
  const bounds = options.bounds ?? boundsFor(samples);
  const width = bounds.maxX - bounds.minX + 1;
  const height = bounds.maxY - bounds.minY + 1;
  const centerX = bounds.minX + width / 2;
  const centerY = bounds.minY + height / 2;
  const normalizer = logoAspectFix ? Math.max(width, height) : height;
  const tilt = (10 * Math.PI) / 180;
  const cosTilt = Math.cos(tilt);
  const sinTilt = Math.sin(tilt);
  const positions = new Float32Array(samples.length * 3);

  for (let i = 0; i < samples.length; i += 1) {
    const sample = samples[i]!;
    const x = ((sample.x + 0.5 - centerX) / normalizer) * 1.7 * logoScale;
    const y = -((sample.y + 0.5 - centerY) / normalizer) * 1.7 * logoScale;
    const zJitter = 1 + (hash(i * 5 + 4) * 0.44 - 0.22);
    const z = Math.sqrt(Math.max(0, 0.92 - x * x - y * y)) * zJitter;
    positions[i * 3] = x;
    positions[i * 3 + 1] = y * cosTilt - z * sinTilt;
    positions[i * 3 + 2] = y * sinTilt + z * cosTilt;
  }
  return positions;
}

function loadSvgImage(svgRaw: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svgRaw], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const image = new Image();
    image.onload = () => {
      URL.revokeObjectURL(url);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("The SVG could not be rasterized"));
    };
    image.src = url;
  });
}

export async function rasterizeSvg(svgRaw: string): Promise<RasterizedLogo> {
  const viewBox = parseSvgViewBox(svgRaw);
  const image = await loadSvgImage(svgRaw);
  const scale = Math.min(
    SAMPLE_SIZE / viewBox.width,
    SAMPLE_SIZE / viewBox.height,
  );
  const width = viewBox.width * scale;
  const height = viewBox.height * scale;
  const x = (SAMPLE_SIZE - width) / 2;
  const y = (SAMPLE_SIZE - height) / 2;
  const source = document.createElement("canvas");
  source.width = SAMPLE_SIZE;
  source.height = SAMPLE_SIZE;
  const sourceContext = source.getContext("2d", {
    willReadFrequently: true,
  });
  const mask = document.createElement("canvas");
  mask.width = SAMPLE_SIZE;
  mask.height = SAMPLE_SIZE;
  const maskContext = mask.getContext("2d", { willReadFrequently: true });
  if (!sourceContext || !maskContext) {
    throw new Error("A 2D canvas is required to sample the SVG");
  }

  sourceContext.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
  sourceContext.drawImage(image, x, y, width, height);
  maskContext.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
  maskContext.drawImage(image, x, y, width, height);
  maskContext.globalCompositeOperation = "source-in";
  maskContext.fillStyle = "white";
  maskContext.fillRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);

  const sourcePixels = sourceContext.getImageData(
    0,
    0,
    SAMPLE_SIZE,
    SAMPLE_SIZE,
  ).data;
  const maskPixels = maskContext.getImageData(
    0,
    0,
    SAMPLE_SIZE,
    SAMPLE_SIZE,
  ).data;
  for (let i = 3; i < sourcePixels.length; i += 4) {
    sourcePixels[i] = maskPixels[i]!;
  }
  return { width: SAMPLE_SIZE, height: SAMPLE_SIZE, pixels: sourcePixels };
}

function sampleLogo(raster: RasterizedLogo): {
  samples: LogoSample[];
  bounds: LogoBounds;
} {
  const opaque: LogoSample[] = [];
  for (let y = 0; y < raster.height; y += 1) {
    for (let x = 0; x < raster.width; x += 1) {
      const offset = (y * raster.width + x) * 4;
      if (!isOpaquePixel(raster.pixels[offset + 3]!)) continue;
      opaque.push({
        x,
        y,
        r: raster.pixels[offset]!,
        g: raster.pixels[offset + 1]!,
        b: raster.pixels[offset + 2]!,
      });
    }
  }
  const bounds = boundsFor(opaque);
  const samples: LogoSample[] = [];
  let attempt = 0;
  while (samples.length < LOGO_POINTS) {
    if (attempt > LOGO_POINTS * 100) {
      throw new Error("The SVG silhouette could not be sampled reliably");
    }
    const x = Math.floor(hash(attempt * 2 + 1) * raster.width);
    const y = Math.floor(hash(attempt * 2 + 2) * raster.height);
    const offset = (y * raster.width + x) * 4;
    if (isOpaquePixel(raster.pixels[offset + 3]!)) {
      samples.push({
        x,
        y,
        r: raster.pixels[offset]!,
        g: raster.pixels[offset + 1]!,
        b: raster.pixels[offset + 2]!,
      });
    }
    attempt += 1;
  }
  return { samples, bounds };
}

export async function createOrbGeometry(
  svgRaw: string,
  options: OrbGeometryOptions = {},
): Promise<OrbGeometry> {
  const {
    logoScale = 0.59,
    logoAspectFix = true,
    logoColorSource = "uniform",
    rasterize = rasterizeSvg,
  } = options;
  const raster = await rasterize(svgRaw);
  const { samples, bounds } = sampleLogo(raster);
  const positions = new Float32Array((SPHERE_POINTS + LOGO_POINTS) * 3);
  positions.set(createFibonacciPoints(), 0);
  positions.set(
    projectLogoPoints(samples, { logoScale, logoAspectFix, bounds }),
    SPHERE_POINTS * 3,
  );
  const seeds = new Float32Array(SPHERE_POINTS + LOGO_POINTS);
  const tips = new Float32Array(SPHERE_POINTS + LOGO_POINTS);
  const colours = new Float32Array((SPHERE_POINTS + LOGO_POINTS) * 4);

  for (let i = 0; i < SPHERE_POINTS + LOGO_POINTS; i += 1) {
    seeds[i] = hash(i * 3 + 17);
    tips[i] = TIP_OFFSETS[i % TIP_OFFSETS.length]!;
    colours[i * 4] = 1;
    colours[i * 4 + 1] = 1;
    colours[i * 4 + 2] = 1;
    colours[i * 4 + 3] = i >= SPHERE_POINTS ? 1 : 0;
  }
  if (logoColorSource === "svg") {
    for (let i = 0; i < samples.length; i += 1) {
      const sample = samples[i]!;
      const offset = (SPHERE_POINTS + i) * 4;
      colours[offset] = sample.r / 255;
      colours[offset + 1] = sample.g / 255;
      colours[offset + 2] = sample.b / 255;
    }
  }
  return { positions, seeds, tips, colours, logoCount: LOGO_POINTS };
}
