"use client";

import type * as React from "react";
import { motion, type Transition } from "motion/react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import { buildBorderBeamMask, buildLinearGradient } from "./_shared/mask-utils";
import {
  type CardEffectColor,
  resolveCardToneColor,
  toneAlpha,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface BorderBeamProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Semantic or categorical tone for the traveling beam. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Size/length of the border beam in pixels. @defaultValue 100 */
  size?: number | undefined;
  /** Duration of one full perimeter travel cycle in seconds. @defaultValue 6 */
  duration?: number | undefined;
  /** Animation start delay in seconds. @defaultValue 0 */
  delay?: number | undefined;
  /** Leading gradient color or tone override. */
  colorFrom?: CardEffectColor | undefined;
  /** Trailing gradient color or tone override. */
  colorTo?: CardEffectColor | undefined;
  /** Optional custom Motion transition configuration. */
  transition?: Transition | undefined;
  /** Whether to reverse the animation direction. @defaultValue false */
  reverse?: boolean | undefined;
  /** Initial offset position along the perimeter (0-100%). @defaultValue 0 */
  initialOffset?: number | undefined;
  /** Border path width in pixels. @defaultValue 1.5 */
  borderWidth?: number | undefined;
}

const BORDER_BEAM_MASK = buildBorderBeamMask();

/**
 * BorderBeam — Traveling perimeter beam with a tight border-hugging inner glow.
 * Uses `.card-border-beam-mask` from `card.css` so the beam stays strictly on
 * the outer edge without bleeding inward.
 */
export function BorderBeam({
  className,
  tone = "primary",
  size = 100,
  delay = 0,
  duration = 6,
  colorFrom,
  colorTo,
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
  ...props
}: BorderBeamProps) {
  const prefersReducedMotion = useReducedMotion();
  const resolvedFrom = resolveCardToneColor(
    colorFrom ?? tone,
    "var(--primary)",
  );
  const resolvedTo = colorTo
    ? resolveCardToneColor(colorTo)
    : toneAlpha(resolvedFrom, 45);

  const beamAnimate = prefersReducedMotion
    ? { offsetDistance: `${initialOffset}%` }
    : {
        offsetDistance: reverse
          ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
          : [`${initialOffset}%`, `${100 + initialOffset}%`],
      };

  const beamTransition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : {
        repeat: Infinity,
        ease: "linear",
        duration,
        delay: -delay,
        ...transition,
      };

  const rimBackground = buildLinearGradient(
    "90deg",
    "transparent 0%",
    `${resolvedTo} 28%`,
    `color-mix(in oklab, ${resolvedFrom} 82%, white) 65%`,
    `${resolvedFrom} 86%`,
    "transparent 100%",
  );
  const glowBackground = buildLinearGradient(
    "90deg",
    "transparent 0%",
    `${resolvedTo} 30%`,
    `${resolvedFrom} 75%`,
    "transparent 100%",
  );

  const beamKey = `${duration}-${delay}-${reverse}-${initialOffset}-${size}`;

  return (
    <>
      <div
        aria-hidden="true"
        className="z-decor zen-card-border-beam-mask pointer-events-none absolute inset-0 opacity-35 blur-xs dark:opacity-55"
        style={
          {
            borderRadius: "inherit",
            "--border-beam-width": `${Math.max(borderWidth * 1.8, 2.5)}px`,
            "--card-beam-mask": BORDER_BEAM_MASK,
          } as React.CSSProperties
        }
      >
        <motion.div
          key={`glow-${beamKey}`}
          className="absolute aspect-square"
          style={{
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            background: glowBackground,
          }}
          initial={{ offsetDistance: `${initialOffset}%` }}
          animate={beamAnimate}
          transition={beamTransition}
        />
      </div>

      <div
        aria-hidden="true"
        className={cn(
          "z-decor zen-card-border-beam-mask pointer-events-none absolute inset-0",
          className,
        )}
        style={
          {
            borderRadius: "inherit",
            "--border-beam-width": `${borderWidth}px`,
            "--card-beam-mask": BORDER_BEAM_MASK,
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        <motion.div
          key={`core-${beamKey}`}
          className="absolute aspect-square"
          style={{
            width: size,
            offsetPath: `rect(0 auto auto 0 round ${size}px)`,
            background: rimBackground,
          }}
          initial={{ offsetDistance: `${initialOffset}%` }}
          animate={beamAnimate}
          transition={beamTransition}
        />
      </div>
    </>
  );
}

export interface BorderBeamCardProps extends CardProps {
  /** Semantic or categorical tone for the traveling beam. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Configuration props forwarded to the embedded `BorderBeam`. */
  beamProps?: BorderBeamProps | undefined;
  /** Direct starting beam color or tone override. */
  colorFrom?: CardEffectColor | undefined;
  /** Direct ending beam color or tone override. */
  colorTo?: CardEffectColor | undefined;
  /** Direct beam size override in pixels. */
  beamSize?: number | undefined;
  /** Direct duration override in seconds. */
  duration?: number | undefined;
  /** Direct border width override in pixels. */
  borderWidth?: number | undefined;
  /** Direct reverse travel override. */
  reverse?: boolean | undefined;
}

/**
 * BorderBeamCard — Card wrapped with an animated traveling border beam.
 */
export function BorderBeamCard({
  children,
  className,
  tone = "primary",
  beamProps,
  colorFrom,
  colorTo,
  beamSize,
  duration,
  borderWidth,
  reverse,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  ...props
}: BorderBeamCardProps) {
  const resolvedBeamProps: BorderBeamProps = {
    tone,
    ...beamProps,
    ...(colorFrom !== undefined ? { colorFrom } : {}),
    ...(colorTo !== undefined ? { colorTo } : {}),
    ...(beamSize !== undefined ? { size: beamSize } : {}),
    ...(duration !== undefined ? { duration } : {}),
    ...(borderWidth !== undefined ? { borderWidth } : {}),
    ...(reverse !== undefined ? { reverse } : {}),
  };

  return (
    <Card
      asChild={asChild}
      data-effect="border-beam"
      variant={variant}
      size={size}
      radius={radius}
      className={cn("relative cursor-pointer overflow-hidden", className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <BorderBeam {...resolvedBeamProps} />
          <div
            className="z-raised relative flex size-full flex-col"
            style={{ gap: "inherit" }}
          >
            {children}
          </div>
        </>
      )}
    </Card>
  );
}
