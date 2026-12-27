"use client";

import type { ComponentProps, CSSProperties } from "react";
import { motion } from "motion/react";

import { cn } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

const makeRadialSpotlight = (stops: string) => `${"radial"}-gradient(${stops})`;

const DEFAULT_GRADIENT_FIRST = makeRadialSpotlight(
  "68.54% 68.72% at 55.02% 31.46%, color-mix(in oklab, var(--primary) 16%, transparent) 0, color-mix(in oklab, var(--secondary) 8%, transparent) 50%, transparent 80%",
);
const DEFAULT_GRADIENT_SECOND = makeRadialSpotlight(
  "50% 50% at 50% 50%, color-mix(in oklab, var(--primary) 12%, transparent) 0, color-mix(in oklab, var(--cyan) 5%, transparent) 80%, transparent 100%",
);
const DEFAULT_GRADIENT_THIRD = makeRadialSpotlight(
  "50% 50% at 50% 50%, color-mix(in oklab, var(--indigo) 10%, transparent) 0, color-mix(in oklab, var(--violet) 4%, transparent) 80%, transparent 100%",
);

export interface SpotlightProps extends ComponentProps<"div"> {
  style?: CSSProperties | undefined;
  /** First primary radial gradient. */
  gradientFirst?: string;
  /** Second secondary radial gradient. */
  gradientSecond?: string;
  /** Third ambient radial gradient. */
  gradientThird?: string;
  /** Vertical translation offset in pixels. @defaultValue -350 */
  translateY?: number;
  /** Beam cone width in pixels. @defaultValue 560 */
  width?: number;
  /** Beam cone height in pixels. @defaultValue 1380 */
  height?: number;
  /** Secondary cone width in pixels. @defaultValue 240 */
  smallWidth?: number;
  /** Motion sweep cycle duration in seconds. @defaultValue 8 */
  duration?: number;
  /** Horizontal sway offset in pixels. @defaultValue 100 */
  xOffset?: number;
  className?: string;
}

/**
 * Animated sweeping directional spotlight cones projecting luminescent ambient glow.
 */
export function Spotlight({
  gradientFirst = DEFAULT_GRADIENT_FIRST,
  gradientSecond = DEFAULT_GRADIENT_SECOND,
  gradientThird = DEFAULT_GRADIENT_THIRD,
  translateY = -350,
  width = 560,
  height = 1380,
  smallWidth = 240,
  duration = 8,
  xOffset = 100,
  className,
  style,
  ...props
}: SpotlightProps) {
  const prefersReducedMotion = useReducedMotion();

  const cones = (side: "left" | "right") => {
    const sign = side === "left" ? -1 : 1;
    const posClass = side === "left" ? "left-0" : "right-0";
    const originClass =
      side === "left" ? "origin-top-left" : "origin-top-right";

    return (
      <>
        <div
          style={{
            transform: `translateY(${translateY}px) rotate(${sign * 45}deg)`,
            background: gradientFirst,
            width: `${width}px`,
            height: `${height}px`,
          }}
          className={cn("absolute top-0", posClass)}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${-sign * 5}%, -50%)`,
            background: gradientSecond,
            width: `${smallWidth}px`,
            height: `${height}px`,
          }}
          className={cn("absolute top-0", posClass, originClass)}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${sign * 180}%, -70%)`,
            background: gradientThird,
            width: `${smallWidth}px`,
            height: `${height}px`,
          }}
          className={cn("absolute top-0", posClass, originClass)}
        />
      </>
    );
  };

  return (
    <div
      aria-hidden="true"
      data-effect="spotlight"
      className={cn(
        "pointer-events-none absolute inset-0 size-full overflow-hidden",
        className,
      )}
      style={style}
      {...props}
    >
      {prefersReducedMotion ? (
        <>
          <div className="pointer-events-none absolute top-0 left-0 size-full">
            {cones("left")}
          </div>
          <div className="pointer-events-none absolute top-0 right-0 size-full">
            {cones("right")}
          </div>
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="pointer-events-none absolute inset-0 size-full"
        >
          <motion.div
            animate={{ x: [0, xOffset, 0] }}
            transition={{
              duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-0 left-0 size-full"
          >
            {cones("left")}
          </motion.div>
          <motion.div
            animate={{ x: [0, -xOffset, 0] }}
            transition={{
              duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="pointer-events-none absolute top-0 right-0 size-full"
          >
            {cones("right")}
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
