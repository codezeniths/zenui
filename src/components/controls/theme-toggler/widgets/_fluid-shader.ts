/**
 * Fluid WebGL Shaders & Pipeline
 *
 * Implements Raymarched Signed Distance Fields (SDF) with smooth-minimum blending
 * for fluid pseudopods, tapered spines, and droplets.
 * Color uniforms are resolved dynamically from computed CSS custom properties
 * so the shader adapts to every theme and both color modes.
 */

export const MS = 7; // Main strands
export const NP = 12; // Points per strand
export const MSPK = 8; // Tapered spines
export const MDROP = 6; // Fluid droplets

export type RgbTuple = readonly [number, number, number];

export interface FluidShaderPalette {
  lightBase: RgbTuple;
  lightGlint: RgbTuple;
  darkBase: RgbTuple;
  darkGlint: RgbTuple;
  darkSpec: RgbTuple;
}

const FALLBACK_LIGHT_BASE: RgbTuple = [0.82, 0.48, 0.12];
const FALLBACK_LIGHT_GLINT: RgbTuple = [1.0, 0.92, 0.72];
const FALLBACK_DARK_BASE: RgbTuple = [0.06, 0.05, 0.1];
const FALLBACK_DARK_GLINT: RgbTuple = [0.74, 0.6, 0.96];
const FALLBACK_DARK_SPEC: RgbTuple = [0.95, 0.94, 0.98];

let probeCanvas: HTMLCanvasElement | null = null;
let probeCtx: CanvasRenderingContext2D | null = null;

function getProbeContext(): CanvasRenderingContext2D | null {
  if (typeof document === "undefined") return null;
  if (probeCtx) return probeCtx;
  try {
    probeCanvas = document.createElement("canvas");
    probeCanvas.width = 1;
    probeCanvas.height = 1;
    probeCtx = probeCanvas.getContext("2d", { willReadFrequently: true });
    return probeCtx;
  } catch {
    return null;
  }
}

/**
 * Resolves a CSS custom property value on an element into normalized linear-ish
 * RGB bytes [0..1] via a 1x1 2D canvas so oklch(), color-mix(), and var()
 * references work natively with zero hardcoded color literals.
 */
export function resolveTokenRgb(
  element: Element,
  tokenName: string,
  fallback: RgbTuple,
): RgbTuple {
  if (typeof window === "undefined") return fallback;
  const ctx = getProbeContext();
  if (!ctx) return fallback;

  const rawValue = window
    .getComputedStyle(element)
    .getPropertyValue(tokenName)
    .trim();
  if (!rawValue) return fallback;

  try {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = rawValue;
    ctx.fillRect(0, 0, 1, 1);
    const data = ctx.getImageData(0, 0, 1, 1).data;
    const r = (data[0] ?? 0) / 255;
    const g = (data[1] ?? 0) / 255;
    const b = (data[2] ?? 0) / 255;
    const a = (data[3] ?? 0) / 255;
    if (a <= 0) return fallback;
    return [r, g, b];
  } catch {
    return fallback;
  }
}

/**
 * Converts a CSS custom property value into a resolved CSS color string
 * suitable for SVG filter lightingColor attributes.
 */
export function resolveTokenHex(
  element: Element,
  tokenName: string,
  fallback = "currentColor",
): string {
  const rgb = resolveTokenRgb(element, tokenName, [-1, -1, -1]);
  if (rgb[0] < 0) return fallback;
  const toByte = (v: number) =>
    Math.max(0, Math.min(255, Math.round(v * 255)))
      .toString(16)
      .padStart(2, "0");
  return (
    String.fromCharCode(35) + toByte(rgb[0]) + toByte(rgb[1]) + toByte(rgb[2])
  );
}

function relativeLuminance([r, g, b]: RgbTuple): number {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function mixRgb(a: RgbTuple, b: RgbTuple, t: number): RgbTuple {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

/**
 * Reads computed CSS tokens on the target element and maps them to the
 * day/night shader palette uniforms.
 */
export function resolveFluidShaderPalette(
  element: Element,
): FluidShaderPalette {
  const bg = resolveTokenRgb(element, "--background", FALLBACK_DARK_BASE);
  const fg = resolveTokenRgb(element, "--foreground", FALLBACK_DARK_SPEC);
  const amber = resolveTokenRgb(element, "--amber", FALLBACK_LIGHT_BASE);
  const amberSubtle = resolveTokenRgb(
    element,
    "--amber-subtle",
    FALLBACK_LIGHT_GLINT,
  );
  const primary = resolveTokenRgb(element, "--primary", FALLBACK_DARK_GLINT);

  const brightNeutral =
    relativeLuminance(bg) >= relativeLuminance(fg) ? bg : fg;
  const darkNeutral = relativeLuminance(bg) <= relativeLuminance(fg) ? bg : fg;

  const lightGlint =
    relativeLuminance(amberSubtle) > 0.65
      ? amberSubtle
      : mixRgb(amber, brightNeutral, 0.62);

  const darkBase = mixRgb(darkNeutral, primary, 0.08);
  const darkGlint = mixRgb(primary, brightNeutral, 0.22);

  return {
    lightBase: amber,
    lightGlint,
    darkBase,
    darkGlint,
    darkSpec: brightNeutral,
  };
}

export const VERTEX_SHADER_SOURCE = `
attribute vec2 a;
void main() {
  gl_Position = vec4(a, 0.0, 1.0);
}
`;

export const FRAGMENT_SHADER_SOURCE = `
precision highp float;

uniform vec2 uRes;
uniform float uDpr;
uniform vec4 uPill;              // x, y, w, h in CSS layout px
uniform vec4 uPts[${MS * NP}];   // x, y, radius, alive
uniform float uCount;            // Active strands
uniform vec4 uSpk[${MSPK}];      // base_xy, tip_xy
uniform vec4 uSpkR[${MSPK}];     // base_radius, alive
uniform vec4 uDrop[${MDROP}];    // x, y, r, alive
uniform vec4 uMound;             // from_xy, to_xy
uniform vec2 uMoundR;            // base_r, tip_r
uniform float uLean;
uniform float uThemeMode;        // 0.0 = Light, 1.0 = Dark
uniform vec3 uLightBase;
uniform vec3 uLightGlint;
uniform vec3 uDarkBase;
uniform vec3 uDarkGlint;
uniform vec3 uDarkSpec;

vec2 smin(vec2 a, vec2 b, float k) {
  float h = clamp(0.5 + 0.5 * (b.x - a.x) / k, 0.0, 1.0);
  return vec2(mix(b.x, a.x, h) - k * h * (1.0 - h), mix(b.y, a.y, h));
}

float cone(vec2 p, vec2 a, vec2 b, float ra, float rb, out float r) {
  vec2 pb = b - a;
  p -= a;
  float h = dot(pb, pb);
  float t = clamp(dot(p, pb) / (h + 1e-4), 0.0, 1.0);
  r = mix(ra, rb, t);
  float bb = ra - rb;
  if (h <= bb * bb + 1e-3) {
    return ra > rb ? length(p) - ra : length(p - pb) - rb;
  }
  vec2 q = vec2(dot(p, vec2(pb.y, -pb.x)), dot(p, pb)) / h;
  q.x = abs(q.x);
  vec2 c = vec2(sqrt(h - bb * bb), bb);
  float k = c.x * q.y - c.y * q.x;
  float m = dot(c, q);
  float n = dot(q, q);
  if (k < 0.0) return sqrt(h * n) - ra;
  if (k > c.x) return sqrt(h * (n + 1.0 - 2.0 * q.y)) - rb;
  return m - ra;
}

vec2 field(vec2 p) {
  float rr = uPill.w * 0.5;
  vec2 c = vec2(uPill.x + uPill.z * 0.5, uPill.y + rr);
  float a = max(0.0, uPill.z * 0.5 - rr);
  vec2 q = p - c;
  vec2 body = vec2(length(q - vec2(clamp(q.x, -a, a), 0.0)) - rr, rr);
  float r;
  if (uMoundR.x > 0.01) {
    float dm = cone(p, uMound.xy, uMound.zw, uMoundR.x, uMoundR.y, r);
    body = smin(body, vec2(dm, rr), 14.0);
  }

  vec2 st = vec2(1e5, 2.0);
  for (int s = 0; s < ${MS}; s++) {
    if (float(s) >= uCount) break;
    vec2 one = vec2(1e5, 2.0);
    for (int i = 0; i < ${NP - 1}; i++) {
      vec4 A = uPts[s * ${NP} + i];
      vec4 B = uPts[s * ${NP} + i + 1];
      float d = cone(p, A.xy, B.xy, A.z, B.z, r);
      if (d < one.x) one = vec2(d, r + 0.2);
    }
    st = smin(st, one, 2.2);
  }

  for (int k = 0; k < ${MSPK}; k++) {
    if (uSpkR[k].y < 0.5) continue;
    float d = cone(p, uSpk[k].xy, uSpk[k].zw, uSpkR[k].x, 0.18, r);
    st = smin(st, vec2(d, r + 0.4), 1.8);
  }

  for (int k = 0; k < ${MDROP}; k++) {
    if (uDrop[k].w < 0.5) continue;
    st = smin(st, vec2(length(p - uDrop[k].xy) - uDrop[k].z, uDrop[k].z), 2.2);
  }

  vec2 res = smin(body, st, 5.0);
  res.y = max(res.y, body.y * clamp(-body.x / 4.0, 0.0, 1.0));
  return res;
}

float dist(vec2 p) { return field(p).x; }

float env(vec3 R) {
  R.x += uLean * 0.18;
  float up = -R.y;
  float e = 0.015;
  e += smoothstep(0.3, 0.5, up) * smoothstep(0.75, 0.55, up) * smoothstep(0.8, 0.5, abs(R.x)) * 2.6;
  e += smoothstep(0.8, 0.95, up) * 0.6;
  e += smoothstep(-0.5, -0.7, R.x) * smoothstep(0.5, 0.25, abs(R.y)) * 1.1;
  e += smoothstep(0.6, 0.85, R.x) * smoothstep(0.6, 0.2, abs(R.y)) * 0.5;
  e += smoothstep(0.25, 0.7, R.y) * 1.25;
  return e;
}

void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y) / uDpr;
  vec2 f = field(p);
  float d = f.x;
  float aa = clamp(0.5 - d * uDpr * 1.25, 0.0, 1.0);

  // Soft contact shadow
  float sh = 0.0;
  if (aa < 1.0) {
    float ds = dist(p - vec2(1.5, 6.0));
    sh = (1.0 - smoothstep(-3.0, 12.0, ds)) * 0.18;
  }

  // Pill interior cutout: preserve underlying DOM skies and celestial bodies
  float rr = uPill.w * 0.5;
  vec2 c = vec2(uPill.x + uPill.z * 0.5, uPill.y + rr);
  float a = max(0.0, uPill.z * 0.5 - rr);
  vec2 q = p - c;
  float dPill = length(q - vec2(clamp(q.x, -a, a), 0.0)) - rr;

  // Discard interior pixels away from extruding tendril roots so DOM sky remains crisp
  if (dPill < -3.5 && f.x < -2.0) {
    discard;
  }

  vec3 col = vec3(0.0);
  if (aa > 0.0) {
    float B = max(f.y, 0.8);
    float s = clamp(-d, 0.0, B);
    float z = sqrt(max(1e-3, s * (2.0 * B - s)));
    float slope = min((B - s) / z, 8.0);
    float e = 0.5;
    vec2 g = vec2(dist(p + vec2(e, 0.0)) - d, dist(p + vec2(0.0, e)) - d);
    g = length(g) > 1e-6 ? normalize(g) : vec2(0.0);
    vec3 n = normalize(vec3(g * slope, 1.0));
    vec3 R = reflect(vec3(0.0, 0.0, -1.0), n);
    float fres = 0.05 + 0.95 * pow(1.0 - max(n.z, 0.0), 3.0);

    // Light Mode palette resolved from theme tokens
    vec3 lightCol = uLightBase + min(env(R) * fres, 1.0) * uLightGlint;
    lightCol += pow(max(dot(R, normalize(vec3(-0.35, -0.75, 0.56))), 0.0), 80.0) * 1.1;

    // Dark Mode palette resolved from theme tokens
    vec3 darkCol = uDarkBase + min(env(R) * fres, 1.0) * uDarkGlint;
    darkCol += pow(max(dot(R, normalize(vec3(-0.35, -0.75, 0.56))), 0.0), 90.0) * 1.5 * uDarkSpec;
    darkCol += pow(max(dot(R, normalize(vec3(0.55, -0.35, 0.76))), 0.0), 160.0) * 0.75 * uDarkGlint;

    col = mix(lightCol, darkCol, uThemeMode);
  }

  float alpha = aa + (1.0 - aa) * sh;
  gl_FragColor = vec4(col * aa, alpha);
}
`;

export interface FluidUniforms {
  uRes: WebGLUniformLocation | null;
  uDpr: WebGLUniformLocation | null;
  uPill: WebGLUniformLocation | null;
  uPts: WebGLUniformLocation | null;
  uCount: WebGLUniformLocation | null;
  uSpk: WebGLUniformLocation | null;
  uSpkR: WebGLUniformLocation | null;
  uDrop: WebGLUniformLocation | null;
  uMound: WebGLUniformLocation | null;
  uMoundR: WebGLUniformLocation | null;
  uLean: WebGLUniformLocation | null;
  uThemeMode: WebGLUniformLocation | null;
  uLightBase: WebGLUniformLocation | null;
  uLightGlint: WebGLUniformLocation | null;
  uDarkBase: WebGLUniformLocation | null;
  uDarkGlint: WebGLUniformLocation | null;
  uDarkSpec: WebGLUniformLocation | null;
}

export interface FluidPipeline {
  gl: WebGLRenderingContext;
  program: WebGLProgram;
  uniforms: FluidUniforms;
  quadBuffer: WebGLBuffer;
  ptsData: Float32Array;
  spkData: Float32Array;
  spkRData: Float32Array;
  dropData: Float32Array;
  quadData: Float32Array;
  setPalette: (palette: FluidShaderPalette) => void;
  dispose: () => void;
}

export function createFluidPipeline(
  canvas: HTMLCanvasElement,
): FluidPipeline | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext("webgl", {
      premultipliedAlpha: true,
      antialias: false,
      alpha: true,
    });
  } catch {
    return null;
  }
  if (!gl) return null;

  const createShader = (type: number, source: string): WebGLShader | null => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = createShader(gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fs = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER_SOURCE);
  if (!vs || !fs) {
    if (vs) gl.deleteShader(vs);
    if (fs) gl.deleteShader(fs);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.useProgram(program);

  const uniforms: FluidUniforms = {
    uRes: gl.getUniformLocation(program, "uRes"),
    uDpr: gl.getUniformLocation(program, "uDpr"),
    uPill: gl.getUniformLocation(program, "uPill"),
    uPts: gl.getUniformLocation(program, "uPts"),
    uCount: gl.getUniformLocation(program, "uCount"),
    uSpk: gl.getUniformLocation(program, "uSpk"),
    uSpkR: gl.getUniformLocation(program, "uSpkR"),
    uDrop: gl.getUniformLocation(program, "uDrop"),
    uMound: gl.getUniformLocation(program, "uMound"),
    uMoundR: gl.getUniformLocation(program, "uMoundR"),
    uLean: gl.getUniformLocation(program, "uLean"),
    uThemeMode: gl.getUniformLocation(program, "uThemeMode"),
    uLightBase: gl.getUniformLocation(program, "uLightBase"),
    uLightGlint: gl.getUniformLocation(program, "uLightGlint"),
    uDarkBase: gl.getUniformLocation(program, "uDarkBase"),
    uDarkGlint: gl.getUniformLocation(program, "uDarkGlint"),
    uDarkSpec: gl.getUniformLocation(program, "uDarkSpec"),
  };

  const quadBuffer = gl.createBuffer();
  if (!quadBuffer) {
    gl.deleteProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    return null;
  }

  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  const aLoc = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(aLoc);
  gl.vertexAttribPointer(aLoc, 2, gl.FLOAT, false, 0, 0);

  const ptsData = new Float32Array(MS * NP * 4);
  const spkData = new Float32Array(MSPK * 4);
  const spkRData = new Float32Array(MSPK * 4);
  const dropData = new Float32Array(MDROP * 4);
  const quadData = new Float32Array(8);

  const setPalette = (palette: FluidShaderPalette) => {
    gl.uniform3f(
      uniforms.uLightBase,
      palette.lightBase[0],
      palette.lightBase[1],
      palette.lightBase[2],
    );
    gl.uniform3f(
      uniforms.uLightGlint,
      palette.lightGlint[0],
      palette.lightGlint[1],
      palette.lightGlint[2],
    );
    gl.uniform3f(
      uniforms.uDarkBase,
      palette.darkBase[0],
      palette.darkBase[1],
      palette.darkBase[2],
    );
    gl.uniform3f(
      uniforms.uDarkGlint,
      palette.darkGlint[0],
      palette.darkGlint[1],
      palette.darkGlint[2],
    );
    gl.uniform3f(
      uniforms.uDarkSpec,
      palette.darkSpec[0],
      palette.darkSpec[1],
      palette.darkSpec[2],
    );
  };

  setPalette({
    lightBase: FALLBACK_LIGHT_BASE,
    lightGlint: FALLBACK_LIGHT_GLINT,
    darkBase: FALLBACK_DARK_BASE,
    darkGlint: FALLBACK_DARK_GLINT,
    darkSpec: FALLBACK_DARK_SPEC,
  });

  return {
    gl,
    program,
    uniforms,
    quadBuffer,
    ptsData,
    spkData,
    spkRData,
    dropData,
    quadData,
    setPalette,
    dispose: () => {
      if (!gl.isContextLost()) {
        gl.deleteBuffer(quadBuffer);
        gl.deleteProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
      }
    },
  };
}
