"use client";

import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import type { ComponentProps, CSSProperties } from "react";
import { useEffect, useMemo, useRef } from "react";

import { cn } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

const DEFAULT_OPACITIES = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1];
const DEFAULT_COLORS: number[][] = [[0, 255, 255]];
const REDUCED_MOTION_TIME = 12;

const GRADIENT_OVERLAY_STYLE: CSSProperties = {
  backgroundImage: `${"linear"}-gradient(to top, var(--background), transparent 84%)`,
};

export interface CanvasRevealEffectProps extends ComponentProps<"div"> {
  /** Reveal animation speed multiplier. @defaultValue 0.4 */
  animationSpeed?: number;
  /** Ten opacity steps sampled randomly across the dot matrix. */
  opacities?: number[];
  /** Up to three RGB triplets (`0–255`) blended across dots. */
  colors?: number[][];
  /** Additional classes merged onto the root container. */
  containerClassName?: string;
  /** Size of each rendered dot in shader pixels. @defaultValue 3 */
  dotSize?: number;
  /** Center-to-center spacing between dot cells in shader pixels. @defaultValue 4 */
  totalSize?: number;
  /** Renders a subtle vertical fade into `--background`. @defaultValue true */
  showGradient?: boolean;
}

/**
 * WebGL dot-matrix reveal shader rendered with React Three Fiber.
 * Respects `prefers-reduced-motion` by freezing on a fully revealed frame.
 */
export function CanvasRevealEffect({
  animationSpeed = 0.4,
  opacities = DEFAULT_OPACITIES,
  colors = DEFAULT_COLORS,
  containerClassName,
  dotSize = 3,
  totalSize = 4,
  showGradient = true,
  className,
  ...props
}: CanvasRevealEffectProps) {
  const prefersReducedMotion = useReducedMotion();

  const shaderSnippet = useMemo(
    () => `
      float animation_speed_factor = ${animationSpeed.toFixed(1)};
      float intro_offset = distance(u_resolution / 2.0 / u_total_size, st2) * 0.01 + (random(st2) * 0.15);
      opacity *= step(intro_offset, u_time * animation_speed_factor);
      opacity *= clamp((1.0 - step(intro_offset + 0.1, u_time * animation_speed_factor)) * 1.25, 1.0, 1.25);
    `,
    [animationSpeed],
  );

  return (
    <div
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
          colors={colors}
          dotSize={dotSize}
          totalSize={totalSize}
          opacities={opacities}
          shader={shaderSnippet}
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
  shader: string;
  center: Array<"x" | "y">;
  reducedMotion: boolean;
}

function DotMatrix({
  colors,
  opacities,
  totalSize,
  dotSize,
  shader,
  center,
  reducedMotion,
}: DotMatrixProps) {
  const uniforms = useMemo<UniformsMap>(() => {
    const first = colors[0] ?? [0, 255, 255];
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
    };
  }, [colors, opacities, totalSize, dotSize]);

  const source = useMemo(
    () => `
      precision mediump float;
      in vec2 fragCoord;

      uniform float u_time;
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

        ${shader}

        fragColor = vec4(color, opacity);
        fragColor.rgb *= fragColor.a;
      }
    `,
    [center, shader],
  );

  return (
    <Canvas className="absolute inset-0 size-full">
      <ShaderPlane
        source={source}
        uniforms={uniforms}
        maxFps={60}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
}

interface ShaderPlaneProps {
  source: string;
  uniforms: UniformsMap;
  maxFps?: number;
  reducedMotion: boolean;
}

function buildThreeUniforms(
  uniforms: UniformsMap,
  width: number,
  height: number,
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
    value: new THREE.Vector2(width * 2, height * 2),
  };

  return prepared;
}

function ShaderPlane({
  source,
  uniforms,
  maxFps = 60,
  reducedMotion,
}: ShaderPlaneProps) {
  const { size } = useThree();
  const meshRef = useRef<THREE.Mesh>(null);
  const lastFrameTimeRef = useRef(0);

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
        reducedMotion ? REDUCED_MOTION_TIME : 0,
      ),
      glslVersion: THREE.GLSL3,
      blending: THREE.CustomBlending,
      blendSrc: THREE.SrcAlphaFactor,
      blendDst: THREE.OneFactor,
    });
  }, [source, uniforms, size.width, size.height, reducedMotion]);

  useEffect(() => {
    return () => {
      material.dispose();
    };
  }, [material]);

  useFrame(({ clock }) => {
    if (reducedMotion || !meshRef.current) return;
    const timestamp = clock.getElapsedTime();
    if (timestamp - lastFrameTimeRef.current < 1 / maxFps) {
      return;
    }
    lastFrameTimeRef.current = timestamp;

    const shaderMaterial = meshRef.current.material as THREE.ShaderMaterial;
    const timeUniform = shaderMaterial.uniforms.u_time;
    if (timeUniform) {
      timeUniform.value = timestamp;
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
