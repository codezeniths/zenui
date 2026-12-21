"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { type Ref, useId } from "react";

import { cn } from "#lib/cn";

import type { ScrollProgressProps, ScrollProgressVariant } from "./types";
import { scrollProgressVariants } from "./scroll-progress.variants";

interface GradientStop {
  offset: string;
  token: string;
}

const GRADIENT_STOPS: Partial<
  Record<ScrollProgressVariant, readonly GradientStop[]>
> = {
  twilight: [
    { offset: "0%", token: "var(--primary)" },
    { offset: "52%", token: "var(--violet)" },
    { offset: "100%", token: "var(--info)" },
  ],
  horizon: [
    { offset: "0%", token: "var(--primary)" },
    { offset: "55%", token: "var(--info)" },
    { offset: "100%", token: "var(--cyan)" },
  ],
  breeze: [
    { offset: "0%", token: "var(--info)" },
    { offset: "50%", token: "var(--cyan)" },
    { offset: "100%", token: "var(--teal)" },
  ],
  vernal: [
    { offset: "0%", token: "var(--emerald)" },
    { offset: "50%", token: "var(--teal)" },
    { offset: "100%", token: "var(--cyan)" },
  ],
  orchard: [
    { offset: "0%", token: "var(--gold)" },
    { offset: "48%", token: "var(--olive)" },
    { offset: "100%", token: "var(--emerald)" },
  ],
  ember: [
    { offset: "0%", token: "var(--amber)" },
    { offset: "50%", token: "var(--orange)" },
    { offset: "100%", token: "var(--rose)" },
  ],
  prism: [
    { offset: "0%", token: "var(--indigo)" },
    { offset: "50%", token: "var(--violet)" },
    { offset: "100%", token: "var(--fuchsia)" },
  ],
  spectrum: [
    { offset: "0%", token: "var(--info)" },
    { offset: "36%", token: "var(--violet)" },
    { offset: "70%", token: "var(--fuchsia)" },
    { offset: "100%", token: "var(--rose)" },
  ],
};

export function ScrollProgress({
  ref,
  id,
  className,
  style,
  container,
  target,
  spring = true,
  position = "top",
  size = "default",
  variant = "primary",
  glow = false,
  progress,
  axis = "y",
  isAbsolute = false,
  ...props
}: ScrollProgressProps & { ref?: Ref<HTMLDivElement> }) {
  const generatedId = useId();
  const gradientId = useId();
  const progressId = id || `scroll-progress-${generatedId}`;

  const scrollOptions: Parameters<typeof useScroll>[0] = {};
  if (container) scrollOptions.container = container;
  if (target) scrollOptions.target = target;

  const { scrollYProgress, scrollXProgress } = useScroll(scrollOptions);
  const rawProgress = axis === "x" ? scrollXProgress : scrollYProgress;

  const springConfig =
    typeof spring === "object"
      ? spring
      : { stiffness: 200, damping: 50, restDelta: 0.001 };

  const smoothProgress = useSpring(rawProgress, springConfig);
  const isVertical = position === "left" || position === "right";

  const clampedStatic =
    progress !== undefined
      ? Math.max(0, Math.min(100, progress)) / 100
      : undefined;

  const activeScale =
    clampedStatic !== undefined
      ? clampedStatic
      : spring
        ? smoothProgress
        : rawProgress;

  const transformStyle = isVertical
    ? { scaleY: activeScale, ...style }
    : { scaleX: activeScale, ...style };

  const resolvedVariant = variant ?? "primary";
  const stops = GRADIENT_STOPS[resolvedVariant];

  return (
    <motion.div
      ref={ref}
      id={progressId}
      data-slot="scroll-progress"
      data-variant={resolvedVariant}
      data-glow={glow ? "true" : "false"}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={
        progress !== undefined ? Math.round(clampedStatic! * 100) : undefined
      }
      aria-label="Reading and scroll progress indicator"
      className={cn(
        scrollProgressVariants({
          position,
          size,
          variant: resolvedVariant,
          glow,
          isAbsolute: Boolean(isAbsolute || container),
        }),
        className,
      )}
      style={transformStyle}
      {...props}
    >
      {stops ? (
        <svg
          aria-hidden="true"
          focusable="false"
          preserveAspectRatio="none"
          className="block size-full"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0%"
              y1="0%"
              x2={isVertical ? "0%" : "100%"}
              y2={isVertical ? "100%" : "0%"}
            >
              {stops.map((stop) => (
                <stop
                  key={stop.offset}
                  offset={stop.offset}
                  stopColor={stop.token}
                />
              ))}
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </svg>
      ) : null}
    </motion.div>
  );
}
