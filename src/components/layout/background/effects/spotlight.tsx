"use client";

import type { ComponentProps, CSSProperties } from "react";
import { motion } from "motion/react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const SPOTLIGHT_NEUTRALS = ["default", "subtle"] as const;
export type SpotlightNeutral = (typeof SPOTLIGHT_NEUTRALS)[number];

export const SPOTLIGHT_VARIANTS = [
  ...SPOTLIGHT_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type SpotlightVariant = SpotlightNeutral | ColorRole;

const SPOTLIGHT_COLORS: Record<SpotlightVariant, string> = {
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

const makeRadialSpotlight = (stops: string) => `${"radial"}-gradient(${stops})`;

function buildRoleGradients(token: string) {
  return {
    first: makeRadialSpotlight(
      `68.54% 68.72% at 55.02% 31.46%, color-mix(in oklab, ${token} 15%, transparent) 0, color-mix(in oklab, ${token} 5.5%, transparent) 50%, transparent 80%`,
    ),
    second: makeRadialSpotlight(
      `50% 50% at 50% 50%, color-mix(in oklab, ${token} 10%, transparent) 0, color-mix(in oklab, ${token} 4%, transparent) 80%, transparent 100%`,
    ),
    third: makeRadialSpotlight(
      `50% 50% at 50% 50%, color-mix(in oklab, ${token} 6.5%, transparent) 0, color-mix(in oklab, ${token} 2.5%, transparent) 80%, transparent 100%`,
    ),
  };
}

export interface SpotlightProps extends ComponentProps<"div"> {
  style?: CSSProperties | undefined;
  /** Semantic color role preset covering neutrals + all 17 ColorRole values. @defaultValue "default" */
  variant?: SpotlightVariant;
  /** First primary radial gradient override. */
  gradientFirst?: string | undefined;
  /** Second secondary radial gradient override. */
  gradientSecond?: string | undefined;
  /** Third ambient radial gradient override. */
  gradientThird?: string | undefined;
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
  variant = "default",
  gradientFirst,
  gradientSecond,
  gradientThird,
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
  const roleToken = SPOTLIGHT_COLORS[variant] ?? SPOTLIGHT_COLORS.default;
  const derived = buildRoleGradients(roleToken);
  const first = gradientFirst ?? derived.first;
  const second = gradientSecond ?? derived.second;
  const third = gradientThird ?? derived.third;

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
            background: first,
            width: `${width}px`,
            height: `${height}px`,
          }}
          className={cn(
            "absolute top-0",
            posClass,
            side === "right" && "origin-top-right",
          )}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${-sign * 5}%, -50%)`,
            background: second,
            width: `${smallWidth}px`,
            height: `${height}px`,
          }}
          className={cn("absolute top-0", posClass, originClass)}
        />
        <div
          style={{
            transform: `rotate(${sign * 45}deg) translate(${sign * 180}%, -70%)`,
            background: third,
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
          key={`${duration}-${xOffset}-${width}`}
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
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
