"use client";

import type { ComponentProps, CSSProperties } from "react";
import { motion, type MotionStyle } from "motion/react";
import { useMemo } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const LIGHT_RAYS_NEUTRALS = ["default", "subtle"] as const;
export type LightRaysNeutral = (typeof LIGHT_RAYS_NEUTRALS)[number];

export const LIGHT_RAYS_VARIANTS = [
  ...LIGHT_RAYS_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type LightRaysVariant = LightRaysNeutral | ColorRole;

const RAY_COLORS: Record<LightRaysVariant, string> = {
  default: "var(--primary)",
  subtle: "var(--control)",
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

export interface LightRaysProps extends ComponentProps<"div"> {
  /** Semantic color role preset covering neutrals + all 17 ColorRole values. @defaultValue "default" */
  variant?: LightRaysVariant;
  /** Total number of volumetric rays to generate. @defaultValue 7 */
  count?: number;
  /** Optional raw CSS variable or token override for ray color. */
  color?: string | undefined;
  /** Blur intensity in pixels for soft dispersion. @defaultValue 36 */
  blur?: number;
  /** Cycle duration in seconds for sway and pulsation. @defaultValue 12 */
  speed?: number;
  /** Vertical reach of the light rays. @defaultValue "100%" */
  length?: string;
}

type LightRay = {
  id: string;
  left: number;
  rotate: number;
  width: number;
  swing: number;
  delay: number;
  duration: number;
  intensity: number;
};

function pseudoUnit(seed: number): number {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43_758.5453;
  return value - Math.floor(value);
}

function createRays(count: number, cycle: number): LightRay[] {
  if (count <= 0) return [];

  return Array.from({ length: count }, (_, index) => {
    const left = 6 + pseudoUnit(index + 1) * 88;
    const rotate = -28 + pseudoUnit(index + 17) * 56;
    const width = 140 + pseudoUnit(index + 31) * 180;
    const swing = 2.5 + pseudoUnit(index + 47) * 3.5;
    const delay = -pseudoUnit(index + 61) * cycle * 0.6;
    const duration = cycle * (0.72 + pseudoUnit(index + 79) * 0.45);
    const intensity = 0.5 + pseudoUnit(index + 97) * 0.35;

    return {
      id: `${index}-${Math.round(left * 10)}`,
      left,
      rotate,
      width,
      swing,
      delay,
      duration,
      intensity,
    };
  });
}

function RayItem({
  left,
  rotate,
  width,
  swing,
  delay,
  duration,
  intensity,
  reducedMotion,
  blur,
  length,
}: LightRay & { reducedMotion: boolean; blur: number; length: string }) {
  const rayStyle: CSSProperties = {
    top: "-15%",
    left: `${left}%`,
    height: length,
    width: `${width}px`,
    filter: `blur(${blur}px)`,
    backgroundImage: `${"linear"}-gradient(to bottom, color-mix(in oklab, var(--light-rays-color) 42%, transparent), color-mix(in oklab, var(--light-rays-color) 14%, transparent) 55%, transparent)`,
    transform: `translateX(-50%) rotate(${rotate}deg)`,
  };

  if (reducedMotion) {
    return (
      <div
        className="pointer-events-none absolute origin-top rounded-full"
        style={{ ...rayStyle, opacity: intensity * 0.6 }}
      />
    );
  }

  return (
    <motion.div
      className="pointer-events-none absolute origin-top rounded-full"
      style={rayStyle as MotionStyle}
      initial={{ rotate, opacity: intensity * 0.5 }}
      animate={{
        opacity: [intensity * 0.2, intensity * 0.9, intensity * 0.2],
        rotate: [rotate - swing, rotate + swing, rotate - swing],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

/**
 * Atmospheric volumetric light rays projecting downward from the top edge
 * using normal alpha blending so rays read cleanly in both light and dark modes.
 */
export function LightRays({
  className,
  style,
  variant = "default",
  count = 7,
  color,
  blur = 36,
  speed = 12,
  length = "100%",
  ...props
}: LightRaysProps) {
  const prefersReducedMotion = useReducedMotion();
  const rays = useMemo(() => createRays(count, speed), [count, speed]);
  const resolvedColor = color ?? RAY_COLORS[variant] ?? RAY_COLORS.default;

  const containerStyle = {
    contain: "paint",
    "--light-rays-color": resolvedColor,
    ...style,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      data-effect="light-rays"
      className={cn(
        "pointer-events-none absolute inset-0 size-full overflow-hidden",
        className,
      )}
      style={containerStyle}
      {...props}
    >
      <div
        key={`${count}-${speed}-${blur}`}
        className="absolute inset-0 size-full overflow-hidden"
      >
        {rays.map((ray) => (
          <RayItem
            key={ray.id}
            {...ray}
            reducedMotion={prefersReducedMotion}
            blur={blur}
            length={length}
          />
        ))}
      </div>
    </div>
  );
}
