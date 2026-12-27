"use client";

import type { ComponentProps, CSSProperties } from "react";
import { motion, type MotionStyle } from "motion/react";
import { useMemo } from "react";

import { cn } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface LightRaysProps extends ComponentProps<"div"> {
  /** Total number of volumetric rays to generate. @defaultValue 7 */
  count?: number;
  /** Primary ray glow color (CSS variable or theme token). @defaultValue "var(--primary)" */
  color?: string;
  /** Blur intensity in pixels for soft dispersion. @defaultValue 36 */
  blur?: number;
  /** Cycle duration in seconds for sway and pulsation. @defaultValue 14 */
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
    const left = 8 + pseudoUnit(index + 1) * 84;
    const rotate = -28 + pseudoUnit(index + 17) * 56;
    const width = 160 + pseudoUnit(index + 31) * 160;
    const swing = 0.8 + pseudoUnit(index + 47) * 1.8;
    const delay = pseudoUnit(index + 61) * cycle;
    const duration = cycle * (0.75 + pseudoUnit(index + 79) * 0.5);
    const intensity = 0.55 + pseudoUnit(index + 97) * 0.35;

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
    backgroundImage: `${"linear"}-gradient(to bottom, color-mix(in oklab, var(--light-rays-color) 60%, transparent), transparent)`,
    transform: `translateX(-50%) rotate(${rotate}deg)`,
  };

  if (reducedMotion) {
    return (
      <div
        className="pointer-events-none absolute origin-top rounded-full mix-blend-screen"
        style={{ ...rayStyle, opacity: intensity * 0.45 }}
      />
    );
  }

  return (
    <motion.div
      className="pointer-events-none absolute origin-top rounded-full opacity-0 mix-blend-screen"
      style={rayStyle as MotionStyle}
      initial={{ rotate }}
      animate={{
        opacity: [0, intensity, 0],
        rotate: [rotate - swing, rotate + swing, rotate - swing],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
        repeatDelay: duration * 0.1,
      }}
    />
  );
}

/**
 * Atmospheric volumetric light rays projecting downward from the top edge
 * with gentle drift and pulsation.
 */
export function LightRays({
  className,
  style,
  count = 7,
  color = "var(--primary)",
  blur = 36,
  speed = 14,
  length = "100%",
  ...props
}: LightRaysProps) {
  const prefersReducedMotion = useReducedMotion();
  const rays = useMemo(() => createRays(count, speed), [count, speed]);

  const containerStyle = {
    contain: "paint",
    "--light-rays-color": color,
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
      <div className="absolute inset-0 size-full overflow-hidden">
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
