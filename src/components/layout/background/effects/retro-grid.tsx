"use client";

import type { ComponentProps, CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

const ANIMATION_DURATION_SECONDS = 15;
const GRID_HEIGHT_RATIO = 3;
const GRID_LINE_ALIGNMENT_OFFSET_PX = 0.5;
const GRID_LINE_ANTIALIAS_MULTIPLIER = 0.9;
const GRID_LINE_WIDTH_PX = 0.92;
const GRID_START_OFFSET_RATIO = -0.5;
const GRID_WIDTH_RATIO = 6;
const GRID_X_OFFSET_RATIO = -2;
const MAX_ANGLE = 89;
const MAX_DEVICE_PIXEL_RATIO = 2;
const MIN_ANGLE = 1;
const PERSPECTIVE_PX = 200;

const VERTEX_SHADER_SOURCE = `
attribute vec2 a_position;

void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SOURCE = `
#extension GL_OES_standard_derivatives : enable
precision highp float;

uniform vec2 u_container_size;
uniform vec2 u_viewport_size;
uniform vec4 u_line_color;
uniform float u_angle;
uniform float u_cell_size;
uniform float u_device_pixel_ratio;
uniform float u_time;
uniform float u_speed;

const float animationDurationSeconds = ${ANIMATION_DURATION_SECONDS.toFixed(1)};
const float gridHeightRatio = ${GRID_HEIGHT_RATIO.toFixed(1)};
const float gridStartOffsetRatio = ${GRID_START_OFFSET_RATIO.toFixed(1)};
const float gridWidthRatio = ${GRID_WIDTH_RATIO.toFixed(1)};
const float gridXOffsetRatio = ${GRID_X_OFFSET_RATIO.toFixed(1)};
const float gridLineAlignmentOffsetPx = ${GRID_LINE_ALIGNMENT_OFFSET_PX.toFixed(1)};
const float gridLineAntialiasMultiplier = ${GRID_LINE_ANTIALIAS_MULTIPLIER.toFixed(1)};
const float horizontalLodLevelOneEndPx = 5.6;
const float horizontalLodLevelOneStartPx = 2.8;
const float horizontalLodLevelTwoEndPx = 3.0;
const float horizontalLodLevelTwoStartPx = 1.4;
const float horizontalCompressionEndPx = 2.8;
const float horizontalCompressionStartPx = 1.2;
const float lineWidthPx = ${GRID_LINE_WIDTH_PX.toFixed(2)};
const float perspectivePx = ${PERSPECTIVE_PX.toFixed(1)};
const float gridTravelRatio = 0.5;
const float verticalCompressionEndPx = 2.6;
const float verticalCompressionStartPx = 1.0;
const float verticalEdgeCompressionEnd = 0.95;
const float verticalEdgeCompressionStart = 0.45;
const float verticalLodLevelEnd = 0.64;
const float verticalLodLevelStart = 0.22;
const float verticalTopCompressionEndCells = 6.0;
const float verticalTopCompressionStartCells = 2.0;

float renderGridLine(
  float wrappedCoord,
  float antiAliasWidth,
  float softnessBoost
) {
  return 1.0 - smoothstep(
    lineWidthPx,
    lineWidthPx + (antiAliasWidth * (1.5 + softnessBoost)),
    wrappedCoord
  );
}

void main() {
  float angle = radians(clamp(u_angle, 1.0, 89.0));
  float sinAngle = sin(angle);
  float cosAngle = cos(angle);
  vec2 screen = vec2(
    (gl_FragCoord.x / u_device_pixel_ratio) - (u_container_size.x * 0.5),
    (u_container_size.y * 0.5) - (gl_FragCoord.y / u_device_pixel_ratio)
  );

  vec3 rayOrigin = vec3(0.0, 0.0, perspectivePx);
  vec3 rayDirection = normalize(vec3(screen, -perspectivePx));
  vec3 planeXAxis = vec3(1.0, 0.0, 0.0);
  vec3 planeYAxis = vec3(0.0, cosAngle, sinAngle);
  vec3 planeNormal = normalize(cross(planeXAxis, planeYAxis));
  float denominator = dot(rayDirection, planeNormal);

  if (abs(denominator) < 0.0001) {
    discard;
  }

  float distanceToPlane = dot(-rayOrigin, planeNormal) / denominator;

  if (distanceToPlane <= 0.0) {
    discard;
  }

  vec3 hitPoint = rayOrigin + (rayDirection * distanceToPlane);
  float localX = hitPoint.x;
  float localY = dot(hitPoint, planeYAxis);
  float gridWidth = u_viewport_size.x * gridWidthRatio;
  float gridHeight = u_viewport_size.y * gridHeightRatio;
  float gridScrollSpeed = (gridHeight * gridTravelRatio) / animationDurationSeconds;
  float patternOffsetY = u_time * u_speed * gridScrollSpeed;
  float gridLeft = (-0.5 * u_container_size.x) + (gridXOffsetRatio * u_container_size.x);
  float gridTop = (-0.5 * u_container_size.y) + (gridStartOffsetRatio * gridHeight);
  vec2 planePosition = vec2(localX - gridLeft, localY - gridTop);

  if (
    planePosition.x < 0.0 ||
    planePosition.y < 0.0 ||
    planePosition.x > gridWidth ||
    planePosition.y > gridHeight
  ) {
    discard;
  }

  vec2 patternPosition = vec2(planePosition.x, planePosition.y - patternOffsetY);
  vec2 wrapped = mod(
    patternPosition + vec2(gridLineAlignmentOffsetPx),
    u_cell_size
  );
  vec2 patternDerivative = max(fwidth(patternPosition), vec2(0.0001));
  vec2 antiAliasWidth = patternDerivative * gridLineAntialiasMultiplier;
  float horizontalCellSpanPx = u_cell_size / patternDerivative.y;
  float horizontalCompression = 1.0 - smoothstep(
    horizontalCompressionStartPx,
    horizontalCompressionEndPx,
    horizontalCellSpanPx
  );
  float verticalCellSpanPx = u_cell_size / patternDerivative.x;
  float sideDistance = abs((planePosition.x / gridWidth) * 2.0 - 1.0);
  float verticalEdgeCompression = smoothstep(
    verticalEdgeCompressionStart,
    verticalEdgeCompressionEnd,
    sideDistance
  );
  float verticalTopCompression = 1.0 - smoothstep(
    u_cell_size * verticalTopCompressionStartCells,
    u_cell_size * verticalTopCompressionEndCells,
    planePosition.y
  );
  float verticalCompression =
    (1.0 - smoothstep(
      verticalCompressionStartPx,
      verticalCompressionEndPx,
      verticalCellSpanPx
    )) * verticalEdgeCompression * verticalTopCompression;
  float horizontalSoftnessBoost = 1.0 + (horizontalCompression * 3.0);
  float verticalSoftnessBoost = 1.0 + (verticalCompression * 3.5);
  float verticalLod = smoothstep(
    verticalLodLevelStart,
    verticalLodLevelEnd,
    verticalCompression
  );
  float verticalLineFine = renderGridLine(
    wrapped.x,
    antiAliasWidth.x,
    verticalSoftnessBoost
  );
  float verticalWrappedLod = mod(
    patternPosition.x + gridLineAlignmentOffsetPx,
    u_cell_size * 2.0
  );
  float verticalLineCoarse = renderGridLine(
    verticalWrappedLod,
    antiAliasWidth.x,
    verticalSoftnessBoost + verticalLod
  );
  float verticalLine = max(
    verticalLineFine * (1.0 - verticalLod),
    verticalLineCoarse * verticalLod
  );
  float horizontalLodLevelOne = 1.0 - smoothstep(
    horizontalLodLevelOneStartPx,
    horizontalLodLevelOneEndPx,
    horizontalCellSpanPx
  );
  float horizontalLodLevelTwo = 1.0 - smoothstep(
    horizontalLodLevelTwoStartPx,
    horizontalLodLevelTwoEndPx,
    horizontalCellSpanPx
  );
  float horizontalLineFine = renderGridLine(
    wrapped.y,
    antiAliasWidth.y,
    horizontalSoftnessBoost
  );
  float horizontalWrappedLodOne = mod(
    patternPosition.y + gridLineAlignmentOffsetPx,
    u_cell_size * 2.0
  );
  float horizontalWrappedLodTwo = mod(
    patternPosition.y + gridLineAlignmentOffsetPx,
    u_cell_size * 4.0
  );
  float horizontalLineCoarse = renderGridLine(
    horizontalWrappedLodOne,
    antiAliasWidth.y,
    horizontalSoftnessBoost + horizontalLodLevelOne
  );
  float horizontalLineExtraCoarse = renderGridLine(
    horizontalWrappedLodTwo,
    antiAliasWidth.y,
    horizontalSoftnessBoost + horizontalLodLevelOne + horizontalLodLevelTwo
  );
  float horizontalLineReduced = max(
    horizontalLineFine * (1.0 - horizontalLodLevelOne),
    horizontalLineCoarse * horizontalLodLevelOne
  );
  float horizontalLine = max(
    horizontalLineReduced * (1.0 - horizontalLodLevelTwo),
    horizontalLineExtraCoarse * horizontalLodLevelTwo
  );
  float line = max(verticalLine, horizontalLine);

  if (line <= 0.001) {
    discard;
  }

  float alpha = u_line_color.a * line;
  gl_FragColor = vec4(u_line_color.rgb * alpha, alpha);
}
`;

export type RetroGridAnglePreset = "shallow" | "standard" | "steep" | "extreme";
export const RETRO_GRID_NEUTRALS = ["default", "subtle", "muted"] as const;
export type RetroGridNeutral = (typeof RETRO_GRID_NEUTRALS)[number];

export const RETRO_GRID_VARIANTS = [
  ...RETRO_GRID_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type RetroGridVariant = RetroGridNeutral | ColorRole;

const ANGLE_PRESETS: Record<RetroGridAnglePreset, number> = {
  shallow: 45,
  standard: 65,
  steep: 78,
  extreme: 84,
};

const VARIANT_BASE_TOKENS: Record<RetroGridVariant, string> = {
  default: "var(--control)",
  subtle: "var(--line)",
  muted: "var(--foreground-muted)",
  primary: "var(--primary)",
  secondary: "var(--secondary-ink-muted)",
  success: "var(--success)",
  warning: "var(--warning)",
  info: "var(--info)",
  destructive: "var(--destructive)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

const VARIANT_COLORS: Record<RetroGridVariant, string> = {
  default: "color-mix(in oklab, var(--control) 72%, transparent)",
  subtle: "color-mix(in oklab, var(--line) 88%, transparent)",
  muted: "color-mix(in oklab, var(--foreground-muted) 60%, transparent)",
  primary: "color-mix(in oklab, var(--primary) 60%, transparent)",
  secondary: "color-mix(in oklab, var(--secondary-ink-muted) 56%, transparent)",
  success: "color-mix(in oklab, var(--success) 60%, transparent)",
  warning: "color-mix(in oklab, var(--warning) 60%, transparent)",
  info: "color-mix(in oklab, var(--info) 60%, transparent)",
  destructive: "color-mix(in oklab, var(--destructive) 60%, transparent)",
  rose: "color-mix(in oklab, var(--rose) 60%, transparent)",
  orange: "color-mix(in oklab, var(--orange) 60%, transparent)",
  amber: "color-mix(in oklab, var(--amber) 60%, transparent)",
  gold: "color-mix(in oklab, var(--gold) 60%, transparent)",
  olive: "color-mix(in oklab, var(--olive) 60%, transparent)",
  emerald: "color-mix(in oklab, var(--emerald) 60%, transparent)",
  teal: "color-mix(in oklab, var(--teal) 60%, transparent)",
  cyan: "color-mix(in oklab, var(--cyan) 60%, transparent)",
  indigo: "color-mix(in oklab, var(--indigo) 60%, transparent)",
  violet: "color-mix(in oklab, var(--violet) 60%, transparent)",
  fuchsia: "color-mix(in oklab, var(--fuchsia) 60%, transparent)",
};

const HORIZON_GLOW_STYLE: CSSProperties = {
  backgroundImage: `${"radial"}-gradient(ellipse 68% 54% at 50% 50%, color-mix(in oklab, var(--retro-grid-color) 30%, transparent), color-mix(in oklab, var(--retro-grid-color) 10%, transparent) 48%, transparent 78%)`,
};

const BOTTOM_FADE_STYLE: CSSProperties = {
  backgroundImage: `${"linear"}-gradient(to top, var(--background), transparent 88%)`,
};

export interface RetroGridProps extends ComponentProps<"div"> {
  className?: string;
  /** Rotation angle of the grid in degrees (1 to 89). @defaultValue 65 */
  angle?: number;
  /** Semantic angle presets: shallow (45°), standard (65°), steep (78°), extreme (84°). */
  anglePreset?: RetroGridAnglePreset;
  /** Grid cell size in pixels. @defaultValue 60 */
  cellSize?: number;
  /** Grid scroll speed multiplier. 0 holds it still. @defaultValue 1 */
  speed?: number;
  /** Grid opacity value between 0 and 1. @defaultValue 0.65 */
  opacity?: number;
  /** Color theme variant for grid lines and horizon glow. @defaultValue "default" */
  variant?: RetroGridVariant;
  /** Custom line color override for light mode. */
  lightLineColor?: string;
  /** Custom line color override for dark mode. */
  darkLineColor?: string;
  /** Whether to display a luminous ambient horizon flare at the vanishing line. @defaultValue true */
  horizonGlow?: boolean;
}

interface ProgramInfo {
  attributeLocation: number;
  program: WebGLProgram;
  uniforms: {
    angle: WebGLUniformLocation;
    cellSize: WebGLUniformLocation;
    containerSize: WebGLUniformLocation;
    devicePixelRatio: WebGLUniformLocation;
    lineColor: WebGLUniformLocation;
    speed: WebGLUniformLocation;
    time: WebGLUniformLocation;
    viewportSize: WebGLUniformLocation;
  };
}

let colorResolveContext: CanvasRenderingContext2D | null | undefined;

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function createShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    return shader;
  }
  gl.deleteShader(shader);
  return null;
}

function createProgram(gl: WebGLRenderingContext): WebGLProgram | null {
  const vertexShader = createShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER_SOURCE);
  const fragmentShader = createShader(
    gl,
    gl.FRAGMENT_SHADER,
    FRAGMENT_SHADER_SOURCE,
  );
  if (!vertexShader || !fragmentShader) {
    if (vertexShader) gl.deleteShader(vertexShader);
    if (fragmentShader) gl.deleteShader(fragmentShader);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    return null;
  }
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
    return program;
  }
  gl.deleteProgram(program);
  return null;
}

function getProgramInfo(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
): ProgramInfo | null {
  const attributeLocation = gl.getAttribLocation(program, "a_position");
  const angle = gl.getUniformLocation(program, "u_angle");
  const cellSize = gl.getUniformLocation(program, "u_cell_size");
  const containerSize = gl.getUniformLocation(program, "u_container_size");
  const devicePixelRatio = gl.getUniformLocation(
    program,
    "u_device_pixel_ratio",
  );
  const lineColor = gl.getUniformLocation(program, "u_line_color");
  const speed = gl.getUniformLocation(program, "u_speed");
  const time = gl.getUniformLocation(program, "u_time");
  const viewportSize = gl.getUniformLocation(program, "u_viewport_size");

  if (
    attributeLocation < 0 ||
    !angle ||
    !cellSize ||
    !containerSize ||
    !devicePixelRatio ||
    !lineColor ||
    !speed ||
    !time ||
    !viewportSize
  ) {
    return null;
  }

  return {
    attributeLocation,
    program,
    uniforms: {
      angle,
      cellSize,
      containerSize,
      devicePixelRatio,
      lineColor,
      speed,
      time,
      viewportSize,
    },
  };
}

function isDarkMode(colorScheme: MediaQueryList | null): boolean {
  const root = document.documentElement;
  if (root.classList.contains("dark")) return true;
  if (root.classList.contains("light")) return false;
  return colorScheme?.matches ?? false;
}

function getColorResolveContext(): CanvasRenderingContext2D | null {
  if (colorResolveContext !== undefined) {
    return colorResolveContext;
  }
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  try {
    colorResolveContext = canvas.getContext("2d", { willReadFrequently: true });
  } catch {
    colorResolveContext = null;
  }
  return colorResolveContext;
}

function resolveLineColor(color: string, element: HTMLElement): Float32Array {
  const resolver = document.createElement("span");
  resolver.style.color = color;
  resolver.style.opacity = "0";
  resolver.style.pointerEvents = "none";
  resolver.style.position = "absolute";
  element.appendChild(resolver);
  const resolvedColor = getComputedStyle(resolver).color;
  resolver.remove();

  const context = getColorResolveContext();
  if (!context) {
    return new Float32Array([0.5, 0.5, 0.5, 1]);
  }
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = resolvedColor;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  return new Float32Array([
    (pixel[0] ?? 0) / 255,
    (pixel[1] ?? 0) / 255,
    (pixel[2] ?? 0) / 255,
    (pixel[3] ?? 255) / 255,
  ]);
}

function createFallbackGridStyle(
  cellSize: number,
  lineColor: string,
): CSSProperties {
  const linear = `${"linear"}-gradient`;
  return {
    left: "-200%",
    top: 0,
    width: "600vw",
    height: "300vh",
    transformOrigin: "100% 0 0",
    backgroundImage: `${linear}(to right, ${lineColor} 1px, transparent 0), ${linear}(to bottom, ${lineColor} 1px, transparent 0)`,
    backgroundRepeat: "repeat",
    backgroundSize: `${cellSize}px ${cellSize}px`,
  };
}

/**
 * Perspective retro grid rendered with an anti-aliased WebGL fragment shader,
 * with a token-driven CSS fallback and `prefers-reduced-motion` support.
 */
export function RetroGrid({
  className,
  angle = 65,
  anglePreset,
  cellSize = 60,
  speed = 1,
  opacity = 0.65,
  variant = "default",
  lightLineColor,
  darkLineColor,
  horizonGlow = true,
  style,
  ref,
  ...props
}: RetroGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isWebGlReady, setIsWebGlReady] = useState(false);

  const setRef = (node: HTMLDivElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const effectiveAngle = anglePreset ? ANGLE_PRESETS[anglePreset] : angle;
  const variantColor = VARIANT_COLORS[variant] ?? VARIANT_COLORS.default;
  const variantToken =
    VARIANT_BASE_TOKENS[variant] ?? VARIANT_BASE_TOKENS.default;
  const effectiveLightColor = lightLineColor ?? variantColor;
  const effectiveDarkColor = darkLineColor ?? variantColor;

  const angleRef = useRef(effectiveAngle);
  const cellSizeRef = useRef(cellSize);
  const speedRef = useRef(speed);
  const darkLineColorRef = useRef(effectiveDarkColor);
  const lightLineColorRef = useRef(effectiveLightColor);
  const syncSceneRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    angleRef.current = effectiveAngle;
    cellSizeRef.current = cellSize;
    speedRef.current = speed;
    darkLineColorRef.current = effectiveDarkColor;
    lightLineColorRef.current = effectiveLightColor;
    syncSceneRef.current?.();
  }, [
    effectiveAngle,
    cellSize,
    speed,
    effectiveDarkColor,
    effectiveLightColor,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const hasMatchMedia = typeof window.matchMedia === "function";
    const reducedMotion = hasMatchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    const colorScheme = hasMatchMedia
      ? window.matchMedia("(prefers-color-scheme: dark)")
      : null;

    let animationFrameId: number | null = null;
    let currentWidth = 0;
    let currentHeight = 0;
    let currentDevicePixelRatio = 1;
    let gl: WebGLRenderingContext | null = null;
    let isVisible = true;
    let isContextLost = false;
    let lineColor = resolveLineColor(lightLineColorRef.current, container);
    let positionBuffer: WebGLBuffer | null = null;
    let programInfo: ProgramInfo | null = null;

    const getContext = (): WebGLRenderingContext | null => {
      let nextGl: WebGLRenderingContext | null = null;
      try {
        nextGl = canvas.getContext("webgl", {
          alpha: true,
          antialias: true,
          premultipliedAlpha: true,
        });
      } catch {
        return null;
      }
      if (!nextGl || !nextGl.getExtension("OES_standard_derivatives")) {
        return null;
      }
      return nextGl;
    };

    const releasePipeline = (shouldDeleteResources: boolean) => {
      if (shouldDeleteResources && gl) {
        if (positionBuffer) gl.deleteBuffer(positionBuffer);
        if (programInfo) gl.deleteProgram(programInfo.program);
      }
      positionBuffer = null;
      programInfo = null;
      if (shouldDeleteResources) {
        gl = null;
      }
    };

    const initializePipeline = (): boolean => {
      const nextGl = getContext();
      if (!nextGl) {
        releasePipeline(false);
        return false;
      }
      releasePipeline(true);
      gl = nextGl;

      const program = createProgram(nextGl);
      if (!program) return false;

      const nextProgramInfo = getProgramInfo(nextGl, program);
      if (!nextProgramInfo) {
        nextGl.deleteProgram(program);
        return false;
      }

      const nextPositionBuffer = nextGl.createBuffer();
      if (!nextPositionBuffer) {
        nextGl.deleteProgram(program);
        return false;
      }

      nextGl.bindBuffer(nextGl.ARRAY_BUFFER, nextPositionBuffer);
      nextGl.bufferData(
        nextGl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 3, -1, -1, 3]),
        nextGl.STATIC_DRAW,
      );

      positionBuffer = nextPositionBuffer;
      programInfo = nextProgramInfo;
      return true;
    };

    const updateLineColor = () => {
      const activeColor = isDarkMode(colorScheme)
        ? darkLineColorRef.current
        : lightLineColorRef.current;
      lineColor = resolveLineColor(activeColor, container);
    };

    const resizeCanvas = () => {
      const nextWidth = Math.floor(container.clientWidth);
      const nextHeight = Math.floor(container.clientHeight);
      if (nextWidth === 0 || nextHeight === 0 || !gl) return;

      const nextDpr = Math.min(
        window.devicePixelRatio || 1,
        MAX_DEVICE_PIXEL_RATIO,
      );
      const targetCanvasW = Math.floor(nextWidth * nextDpr);
      const targetCanvasH = Math.floor(nextHeight * nextDpr);
      if (
        nextWidth === currentWidth &&
        nextHeight === currentHeight &&
        canvas.width === targetCanvasW &&
        canvas.height === targetCanvasH
      ) {
        return;
      }

      currentWidth = nextWidth;
      currentHeight = nextHeight;
      currentDevicePixelRatio = nextDpr;
      canvas.width = targetCanvasW;
      canvas.height = targetCanvasH;
      canvas.style.width = `${currentWidth}px`;
      canvas.style.height = `${currentHeight}px`;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const draw = (timestamp: number) => {
      if (
        currentWidth === 0 ||
        currentHeight === 0 ||
        !gl ||
        !positionBuffer ||
        !programInfo ||
        isContextLost
      ) {
        return;
      }

      gl.useProgram(programInfo.program);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.enableVertexAttribArray(programInfo.attributeLocation);
      gl.vertexAttribPointer(
        programInfo.attributeLocation,
        2,
        gl.FLOAT,
        false,
        0,
        0,
      );
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(
        programInfo.uniforms.angle,
        clamp(angleRef.current, MIN_ANGLE, MAX_ANGLE),
      );
      gl.uniform1f(
        programInfo.uniforms.cellSize,
        Math.max(cellSizeRef.current, 1),
      );
      gl.uniform2f(
        programInfo.uniforms.containerSize,
        currentWidth,
        currentHeight,
      );
      gl.uniform1f(
        programInfo.uniforms.devicePixelRatio,
        currentDevicePixelRatio,
      );
      gl.uniform4fv(programInfo.uniforms.lineColor, lineColor);
      gl.uniform1f(programInfo.uniforms.speed, Math.max(0, speedRef.current));
      gl.uniform1f(
        programInfo.uniforms.time,
        reducedMotion?.matches ? 0 : timestamp / 1000,
      );
      gl.uniform2f(
        programInfo.uniforms.viewportSize,
        window.innerWidth,
        window.innerHeight,
      );
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stopAnimation = () => {
      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const frame = (timestamp: number) => {
      draw(timestamp);
      if (!reducedMotion?.matches && isVisible) {
        animationFrameId = requestAnimationFrame(frame);
        return;
      }
      animationFrameId = null;
    };

    const syncScene = () => {
      if (isContextLost) {
        stopAnimation();
        setIsWebGlReady(false);
        return;
      }

      if (!gl || !positionBuffer || !programInfo) {
        if (!initializePipeline()) {
          stopAnimation();
          setIsWebGlReady(false);
          return;
        }
      }

      resizeCanvas();
      if (currentWidth === 0 || currentHeight === 0) {
        stopAnimation();
        return;
      }

      updateLineColor();
      draw(performance.now());
      setIsWebGlReady(true);

      if (reducedMotion?.matches || !isVisible) {
        stopAnimation();
        return;
      }

      if (animationFrameId === null) {
        animationFrameId = requestAnimationFrame(frame);
      }
    };

    syncSceneRef.current = syncScene;

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => syncScene())
        : null;
    resizeObserver?.observe(container);

    const handleWindowResize = () => syncScene();

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            isVisible = entry?.isIntersecting ?? false;
            if (isVisible) {
              syncScene();
              return;
            }
            stopAnimation();
          })
        : null;
    intersectionObserver?.observe(container);

    const themeObserver =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => syncScene())
        : null;
    themeObserver?.observe(document.documentElement, {
      attributeFilter: ["class", `${"data"}-theme`],
      attributes: true,
    });

    const handleMotionChange = () => syncScene();
    const handleColorSchemeChange = () => syncScene();
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      isContextLost = true;
      stopAnimation();
      releasePipeline(false);
      setIsWebGlReady(false);
    };
    const handleContextRestored = () => {
      isContextLost = false;
      syncScene();
    };

    reducedMotion?.addEventListener("change", handleMotionChange);
    colorScheme?.addEventListener("change", handleColorSchemeChange);
    window.addEventListener("resize", handleWindowResize);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    canvas.addEventListener("webglcontextrestored", handleContextRestored);

    syncScene();

    return () => {
      stopAnimation();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      themeObserver?.disconnect();
      reducedMotion?.removeEventListener("change", handleMotionChange);
      colorScheme?.removeEventListener("change", handleColorSchemeChange);
      window.removeEventListener("resize", handleWindowResize);
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      canvas.removeEventListener("webglcontextrestored", handleContextRestored);
      syncSceneRef.current = null;
      releasePipeline(!isContextLost);
    };
  }, []);

  const gridStyles = {
    "--retro-grid-color": variantToken,
    ...style,
    opacity,
  } as CSSProperties;
  const normalizedAngle = clamp(effectiveAngle, MIN_ANGLE, MAX_ANGLE);
  const normalizedCellSize = Math.max(cellSize, 1);
  // Horizon sits near the upper vanishing edge of the tilted plane
  const horizonOffsetPct = clamp(48 - (normalizedAngle - 65) * 0.45, 30, 60);

  return (
    <div
      ref={setRef}
      aria-hidden="true"
      data-effect="retro-grid"
      className={cn(
        "pointer-events-none absolute size-full overflow-hidden",
        className,
      )}
      style={gridStyles}
      {...props}
    >
      {!isWebGlReady ? (
        <div
          className="absolute inset-0"
          style={{ perspective: `${PERSPECTIVE_PX}px` }}
        >
          <div
            className="absolute inset-0"
            style={{ transform: `rotateX(${normalizedAngle}deg)` }}
          >
            <div
              data-retro-grid-scroll="true"
              className="zen-bg-retro-fallback absolute"
              style={{
                ...createFallbackGridStyle(
                  normalizedCellSize,
                  effectiveLightColor,
                ),
                animationDuration:
                  speed > 0
                    ? `${ANIMATION_DURATION_SECONDS / speed}s`
                    : undefined,
                animationPlayState: speed === 0 ? "paused" : undefined,
              }}
            />
          </div>
        </div>
      ) : null}
      <canvas
        ref={canvasRef}
        className={cn(
          "absolute inset-0 size-full",
          isWebGlReady ? "opacity-100" : "opacity-0",
        )}
      />
      {horizonGlow ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 h-56 -translate-y-1/2 blur-xl"
          style={{ ...HORIZON_GLOW_STYLE, top: `${horizonOffsetPct}%` }}
        />
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={BOTTOM_FADE_STYLE}
      />
    </div>
  );
}

export default RetroGrid;
