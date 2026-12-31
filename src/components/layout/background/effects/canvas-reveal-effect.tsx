"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ComponentProps, CSSProperties } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const CANVAS_REVEAL_NEUTRALS = ["default"] as const;
export type CanvasRevealNeutral = (typeof CANVAS_REVEAL_NEUTRALS)[number];

export const CANVAS_REVEAL_VARIANTS = [
  ...CANVAS_REVEAL_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type CanvasRevealVariant = CanvasRevealNeutral | ColorRole;

const ROLE_TOKENS: Record<CanvasRevealVariant, string> = {
  default: "var(--primary)",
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

const DEFAULT_OPACITIES = [0.25, 0.3, 0.35, 0.5, 0.5, 0.55, 0.8, 0.85, 0.9, 1];
const REDUCED_MOTION_TIME = 12;

const GRADIENT_OVERLAY_STYLE: CSSProperties = {
  backgroundImage: `${"linear"}-gradient(to top, var(--background), transparent 82%)`,
};

function resolveTokenToRgb(
  token: string,
  host: HTMLElement,
): [number, number, number] {
  const probe = document.createElement("div");
  probe.style.color = token;
  probe.style.opacity = "0";
  probe.style.position = "absolute";
  probe.style.pointerEvents = "none";
  host.appendChild(probe);
  const computed = getComputedStyle(probe).color;
  probe.remove();

  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  try {
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [128, 128, 128];
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = computed;
    ctx.fillRect(0, 0, 1, 1);
    const px = ctx.getImageData(0, 0, 1, 1).data;
    return [px[0] ?? 128, px[1] ?? 128, px[2] ?? 128];
  } catch {
    return [128, 128, 128];
  }
}

export interface CanvasRevealEffectProps extends ComponentProps<"div"> {
  /** Semantic color role preset covering default + all 17 ColorRole values. @defaultValue "default" */
  variant?: CanvasRevealVariant;
  /** Reveal animation speed multiplier. @defaultValue 0.6 */
  animationSpeed?: number;
  /** Ten opacity steps sampled randomly across the dot matrix. */
  opacities?: number[];
  /** Optional manual RGB triplets (`0–255`) overriding `variant`. */
  colors?: number[][] | undefined;
  /** Additional classes merged onto the root container. */
  containerClassName?: string;
  /** Size of each rendered dot in shader pixels. @defaultValue 3 */
  dotSize?: number;
  /** Center-to-center spacing between dot cells in shader pixels. @defaultValue 5 */
  totalSize?: number;
  /** Renders a subtle vertical fade into `--background`. @defaultValue true */
  showGradient?: boolean;
  /** Increment to replay the radial reveal wave cleanly. */
  replayKey?: number;
}

/**
 * WebGL dot-matrix reveal shader rendered with React Three Fiber.
 * Resolves semantic color role tokens dynamically across all themes and both modes
 * using normal alpha blending so dots read clearly on both light and dark surfaces.
 */
export function CanvasRevealEffect({
  variant = "default",
  animationSpeed = 0.6,
  opacities = DEFAULT_OPACITIES,
  colors,
  containerClassName,
  dotSize = 3,
  totalSize = 5,
  showGradient = true,
  replayKey = 0,
  className,
  ...props
}: CanvasRevealEffectProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [resolvedColors, setResolvedColors] = useState<number[][]>(() => [
    [128, 128, 128],
  ]);

  useEffect(() => {
    if (colors && colors.length > 0) return;
    const host = hostRef.current;
    if (!host) return;
    const token = ROLE_TOKENS[variant] ?? ROLE_TOKENS.default;
    const update = () => {
      setResolvedColors([resolveTokenToRgb(token, host)]);
    };
    update();
    const observer =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(update)
        : null;
    observer?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });
    return () => observer?.disconnect();
  }, [variant, colors]);

  const activeColors = colors && colors.length > 0 ? colors : resolvedColors;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      data-effect="canvas-reveal-effect"
      className={cn(
        "bg-background relative size-full overflow-hidden",
        containerClassName,
        className,
      )}
      {...props}
    >
      <div className="size-full">
        <DotMatrix
          colors={activeColors}
          dotSize={dotSize}
          totalSize={totalSize}
          opacities={opacities}
          animationSpeed={animationSpeed}
          replayKey={replayKey}
          center={["x", "y"]}
          reducedMotion={prefersReducedMotion}
        />
      </div>
      {showGradient ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={GRADIENT_OVERLAY_STYLE}
        />
      ) : null}
    </div>
  );
}

type UniformEntry = {
  value: number | number[] | number[][];
  type: "uniform1f" | "uniform1fv" | "uniform2f" | "uniform3f" | "uniform3fv";
};

type UniformsMap = Record<string, UniformEntry>;

interface DotMatrixProps {
  colors: number[][];
  opacities: number[];
  totalSize: number;
  dotSize: number;
  animationSpeed: number;
  replayKey: number;
  center: Array<"x" | "y">;
  reducedMotion: boolean;
}

function DotMatrix({
  colors,
  opacities,
  totalSize,
  dotSize,
  animationSpeed,
  replayKey,
  center,
  reducedMotion,
}: DotMatrixProps) {
  const uniforms = useMemo<UniformsMap>(() => {
    const first = colors[0] ?? [128, 128, 128];
    const second = colors[1] ?? first;
    const third = colors[2] ?? second;

    let colorsArray: number[][];
    if (colors.length === 2) {
      colorsArray = [first, first, first, second, second, second];
    } else if (colors.length >= 3) {
      colorsArray = [first, first, second, second, third, third];
    } else {
      colorsArray = [first, first, first, first, first, first];
    }

    return {
      u_colors: {
        value: colorsArray.map((color) => [
          (color[0] ?? 0) / 255,
          (color[1] ?? 0) / 255,
          (color[2] ?? 0) / 255,
        ]),
        type: "uniform3fv",
      },
      u_opacities: {
        value: opacities,
        type: "uniform1fv",
      },
      u_total_size: {
        value: totalSize,
        type: "uniform1f",
      },
      u_dot_size: {
        value: dotSize,
        type: "uniform1f",
      },
      u_animation_speed: {
        value: animationSpeed,
        type: "uniform1f",
      },
    };
  }, [colors, opacities, totalSize, dotSize, animationSpeed]);

  const source = useMemo(
    () => `
      precision mediump float;
      in vec2 fragCoord;

      uniform float u_time;
      uniform float u_animation_speed;
      uniform float u_opacities[10];
      uniform vec3 u_colors[6];
      uniform float u_total_size;
      uniform float u_dot_size;
      uniform vec2 u_resolution;
      out vec4 fragColor;
      float PHI = 1.61803398874989484820459;
      float random(vec2 xy) {
        return fract(tan(distance(xy * PHI, xy) * 0.5) * xy.x);
      }
      void main() {
        vec2 st = fragCoord.xy;
        ${
          center.includes("x")
            ? "st.x -= abs(floor((mod(u_resolution.x, u_total_size) - u_dot_size) * 0.5));"
            : ""
        }
        ${
          center.includes("y")
            ? "st.y -= abs(floor((mod(u_resolution.y, u_total_size) - u_dot_size) * 0.5));"
            : ""
        }
        float opacity = step(0.0, st.x);
        opacity *= step(0.0, st.y);

        vec2 st2 = vec2(int(st.x / u_total_size), int(st.y / u_total_size));

        float frequency = 5.0;
        float show_offset = random(st2);
        float rand = random(st2 * floor((u_time / frequency) + show_offset + frequency) + 1.0);
        opacity *= u_opacities[int(rand * 10.0)];
        opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.x / u_total_size));
        opacity *= 1.0 - step(u_dot_size / u_total_size, fract(st.y / u_total_size));

        vec3 color = u_colors[int(show_offset * 6.0)];

        float intro_offset = distance(u_resolution / 2.0 / u_total_size, st2) * 0.008 + (random(st2) * 0.14);
        opacity *= step(intro_offset, u_time * u_animation_speed);
        opacity *= clamp((1.0 - step(intro_offset + 0.1, u_time * u_animation_speed)) * 1.25, 1.0, 1.25);

        fragColor = vec4(color, opacity * 0.72);
      }
    `,
    [center],
  );

  const [isVisible, setIsVisible] = useState(true);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const canvasWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = canvasWrapRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => {
      setIsVisible(Boolean(entry?.isIntersecting));
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const onVis = () => setIsTabVisible(!document.hidden);
    onVis();
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const shouldAnimate = !reducedMotion && isVisible && isTabVisible;

  return (
    <div ref={canvasWrapRef} className="absolute inset-0 size-full">
      <Canvas
        frameloop={shouldAnimate ? "always" : "demand"}
        className="size-full"
      >
        <ShaderPlane
          source={source}
          uniforms={uniforms}
          replayKey={replayKey}
          maxFps={60}
          reducedMotion={reducedMotion}
        />
      </Canvas>
    </div>
  );
}

interface ShaderPlaneProps {
  source: string;
  uniforms: UniformsMap;
  replayKey: number;
  maxFps?: number;
  reducedMotion: boolean;
}

function buildThreeUniforms(
  uniforms: UniformsMap,
  width: number,
  height: number,
  dpr: number,
  initialTime: number,
): Record<string, THREE.IUniform> {
  const prepared: Record<string, THREE.IUniform> = {};

  for (const [uniformName, uniform] of Object.entries(uniforms)) {
    switch (uniform.type) {
      case "uniform1f":
        prepared[uniformName] = { value: uniform.value as number };
        break;
      case "uniform1fv":
        prepared[uniformName] = { value: uniform.value as number[] };
        break;
      case "uniform2f":
        prepared[uniformName] = {
          value: new THREE.Vector2().fromArray(uniform.value as number[]),
        };
        break;
      case "uniform3f":
        prepared[uniformName] = {
          value: new THREE.Vector3().fromArray(uniform.value as number[]),
        };
        break;
      case "uniform3fv":
        prepared[uniformName] = {
          value: (uniform.value as number[][]).map((v) =>
            new THREE.Vector3().fromArray(v),
          ),
        };
        break;
    }
  }

  prepared.u_time = { value: initialTime };
  prepared.u_resolution = {
    value: new THREE.Vector2(width * dpr, height * dpr),
  };

  return prepared;
}

function ShaderPlane({
  source,
  uniforms,
  replayKey,
  maxFps = 60,
  reducedMotion,
}: ShaderPlaneProps) {
  const { size, gl, invalidate } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const startTimeRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef(0);
  const uniformsRef = useRef(uniforms);
  const uniformsDirtyRef = useRef(true);
  const dpr = typeof gl?.getPixelRatio === "function" ? gl.getPixelRatio() : 1;

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: `
        precision mediump float;
        in vec2 coordinates;
        uniform vec2 u_resolution;
        out vec2 fragCoord;
        void main() {
          float x = position.x;
          float y = position.y;
          gl_Position = vec4(x, y, 0.0, 1.0);
          fragCoord = (position.xy + vec2(1.0)) * 0.5 * u_resolution;
          fragCoord.y = u_resolution.y - fragCoord.y;
        }
      `,
      fragmentShader: source,
      uniforms: buildThreeUniforms(
        uniforms,
        size.width,
        size.height,
        dpr,
        reducedMotion ? REDUCED_MOTION_TIME : 0,
      ),
      glslVersion: THREE.GLSL3,
      transparent: true,
      blending: THREE.NormalBlending,
    });
    // Only recompile when shader source changes; resize & uniform values update in place.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [source]);

  const resolutionRef = useRef({
    width: size.width * dpr,
    height: size.height * dpr,
  });
  const resolutionDirtyRef = useRef(true);

  useEffect(() => {
    resolutionRef.current.width = size.width * dpr;
    resolutionRef.current.height = size.height * dpr;
    resolutionDirtyRef.current = true;
    if (typeof invalidate === "function") invalidate();
  }, [size.width, size.height, dpr, invalidate]);

  useEffect(() => {
    uniformsRef.current = uniforms;
    uniformsDirtyRef.current = true;
    if (typeof invalidate === "function") invalidate();
  }, [uniforms, reducedMotion, invalidate]);

  useEffect(() => {
    startTimeRef.current = null;
    if (typeof invalidate === "function") invalidate();
  }, [replayKey, invalidate]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const shaderMaterial = meshRef.current.material as THREE.ShaderMaterial;

    if (resolutionDirtyRef.current) {
      resolutionDirtyRef.current = false;
      const res = shaderMaterial.uniforms.u_resolution?.value as
        THREE.Vector2 | undefined;
      res?.set(resolutionRef.current.width, resolutionRef.current.height);
    }

    if (uniformsDirtyRef.current) {
      uniformsDirtyRef.current = false;
      const latest = uniformsRef.current;
      const uColors = shaderMaterial.uniforms.u_colors;
      if (uColors && latest.u_colors) {
        const incoming = latest.u_colors.value as number[][];
        const existing = uColors.value as THREE.Vector3[];
        if (existing.length === incoming.length) {
          for (let i = 0; i < incoming.length; i++) {
            const tuple = incoming[i];
            const vec = existing[i];
            if (tuple && vec) vec.fromArray(tuple);
          }
        } else {
          uColors.value = incoming.map((v) => new THREE.Vector3().fromArray(v));
        }
      }
      const uDot = shaderMaterial.uniforms.u_dot_size;
      if (uDot && latest.u_dot_size) uDot.value = latest.u_dot_size.value;
      const uTotal = shaderMaterial.uniforms.u_total_size;
      if (uTotal && latest.u_total_size) {
        uTotal.value = latest.u_total_size.value;
      }
      const uSpeed = shaderMaterial.uniforms.u_animation_speed;
      if (uSpeed && latest.u_animation_speed) {
        uSpeed.value = latest.u_animation_speed.value;
      }
      const uOp = shaderMaterial.uniforms.u_opacities;
      if (uOp && latest.u_opacities) uOp.value = latest.u_opacities.value;
      const uTime = shaderMaterial.uniforms.u_time;
      if (reducedMotion && uTime) {
        uTime.value = REDUCED_MOTION_TIME;
      }
    }

    if (reducedMotion) return;
    const elapsed = clock.getElapsedTime();
    if (startTimeRef.current === null) {
      startTimeRef.current = elapsed;
    }
    if (elapsed - lastFrameTimeRef.current < 1 / maxFps) {
      return;
    }
    lastFrameTimeRef.current = elapsed;

    const timeUniform = shaderMaterial.uniforms.u_time;
    if (timeUniform) {
      timeUniform.value = Math.max(0, elapsed - startTimeRef.current);
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[2, 2]} />
      <primitive object={material} attach="material" />
    </mesh>
  );
}

export default CanvasRevealEffect;
