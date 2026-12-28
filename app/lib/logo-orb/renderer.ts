import { defaultOrbPalette } from "./palette";
import { orbFragmentShader, orbVertexShader } from "./shaders";
import type {
  OrbBurst,
  OrbGeometry,
  OrbPalette,
  OrbRenderState,
  OrbTone,
} from "./types";

export interface OrbRenderer {
  render(state: OrbRenderState): void;
  resize(width: number, height: number, dpr: number): void;
  setPalette(palette: OrbPalette): void;
  dispose(): void;
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("Unable to create an orb shader");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message =
      gl.getShaderInfoLog(shader) ?? "Orb shader compilation failed";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function createProgram(gl: WebGLRenderingContext): {
  program: WebGLProgram;
  vertex: WebGLShader;
  fragment: WebGLShader;
} {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, orbVertexShader);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, orbFragmentShader);
  const program = gl.createProgram();
  if (!program) throw new Error("Unable to create the orb shader program");
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message =
      gl.getProgramInfoLog(program) ?? "Orb shader linking failed";
    gl.deleteProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    throw new Error(message);
  }
  return { program, vertex, fragment };
}

function uploadAttribute(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  name: string,
  data: Float32Array,
  size: number,
): WebGLBuffer {
  const buffer = gl.createBuffer();
  if (!buffer) throw new Error(`Unable to create the ${name} buffer`);
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, name);
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, size, gl.FLOAT, false, 0, 0);
  return buffer;
}

export function createOrbRenderer(
  canvas: HTMLCanvasElement,
  geometry: OrbGeometry,
  tone: OrbTone = "gold",
): OrbRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
  });
  if (!gl) return null;

  const { program, vertex, fragment } = createProgram(gl);
  gl.useProgram(program);
  const buffers = [
    uploadAttribute(gl, program, "aPosition", geometry.positions, 3),
    uploadAttribute(gl, program, "aSeed", geometry.seeds, 1),
    uploadAttribute(gl, program, "aTip", geometry.tips, 1),
    uploadAttribute(gl, program, "aColour", geometry.colours, 4),
  ];
  const uniforms = new Map<string, WebGLUniformLocation | null>();
  const uniform = (name: string) => {
    if (!uniforms.has(name))
      uniforms.set(name, gl.getUniformLocation(program, name));
    return uniforms.get(name) ?? null;
  };
  const impactValues = new Float32Array(16);
  const hitDirections = new Float32Array(12);
  const vertexCount = geometry.positions.length / 3;
  let palette = defaultOrbPalette(tone);
  let dpr = 1;
  let disposed = false;

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.DEPTH_TEST);

  const setPalette = (next: OrbPalette) => {
    palette = next;
    gl.clearColor(...next.background, 1);
  };
  setPalette(palette);

  const setCommon = (state: OrbRenderState) => {
    gl.uniform2f(uniform("uSize"), ...state.size);
    gl.uniform2f(uniform("uCenter"), ...state.center);
    gl.uniform2f(uniform("uRotation"), ...state.rotation);
    gl.uniform3f(uniform("uPointer"), ...state.pointer);
    gl.uniform1f(uniform("uTime"), state.time);
    gl.uniform2f(uniform("uEnter"), ...state.enter);
    gl.uniform1f(uniform("uDotSize"), 1);
    gl.uniform1f(uniform("uDotBrightness"), 1 + state.pulse * 0.55);
    gl.uniform1f(uniform("uBlur"), 0);
    gl.uniform3f(uniform("uShade"), ...palette.shade);
    gl.uniform3f(uniform("uLight"), ...palette.light);
    gl.uniform3f(uniform("uImpact"), ...palette.impact);
    gl.uniform1f(uniform("uDpr"), dpr);
    impactValues.fill(0);
    hitDirections.fill(0);
    for (let i = 0; i < Math.min(4, state.impacts.length); i += 1) {
      const impact = state.impacts[i]!;
      const impactOffset = i * 4;
      impactValues[impactOffset] = impact.direction[0];
      impactValues[impactOffset + 1] = impact.direction[1];
      impactValues[impactOffset + 2] = impact.startTime;
      impactValues[impactOffset + 3] = impact.strength;
      hitDirections.set(impact.direction, i * 3);
    }
    gl.uniform4fv(uniform("uImpacts[0]"), impactValues);
    gl.uniform3fv(uniform("uHitDirections[0]"), hitDirections);
  };

  const drawPass = (
    state: OrbRenderState,
    shell: boolean,
    cloud: boolean,
    burst?: OrbBurst,
  ) => {
    gl.uniform1f(uniform("uShell"), shell ? 1 : 0);
    gl.uniform1f(uniform("uCloud"), cloud ? 1 : 0);
    gl.uniform1f(uniform("uDebris"), burst ? 1 : 0);
    if (burst) {
      gl.uniform4f(
        uniform("uBurst"),
        burst.startTime,
        burst.seed,
        burst.life,
        burst.power,
      );
      gl.uniform3f(uniform("uBurstDirection"), ...burst.direction);
      gl.uniform2f(uniform("uBurstRotation"), ...burst.rotation);
      gl.uniform1f(uniform("uBurstSpin"), burst.spin);
    }
    gl.drawArrays(gl.POINTS, 0, vertexCount);
  };

  return {
    render(state) {
      if (disposed) return;
      gl.clear(gl.COLOR_BUFFER_BIT);
      setCommon(state);
      drawPass(state, true, false);
      drawPass(state, false, false);
      if (state.pointer[2] > 0.01) drawPass(state, false, true);
      if (state.debris) {
        const count = Math.min(12, state.bursts.length);
        for (let i = 0; i < count; i += 1) {
          const burst = state.bursts[i]!;
          if (state.time <= burst.startTime + burst.life) {
            drawPass(state, false, false, burst);
          }
        }
      }
    },
    resize(width, height, nextDpr) {
      dpr = Math.min(2, Math.max(1, nextDpr));
      const pixelWidth = Math.max(1, Math.round(width * dpr));
      const pixelHeight = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
        gl.viewport(0, 0, pixelWidth, pixelHeight);
      }
    },
    setPalette,
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const buffer of buffers) gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    },
  };
}
