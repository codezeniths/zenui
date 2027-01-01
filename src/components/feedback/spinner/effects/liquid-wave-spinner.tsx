"use client";

import type * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { memo, useEffect, useId, useMemo, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionTypography = motion.create(Typography);

import {
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export interface TextMorphProps {
  words: readonly string[];
  interval?: number | undefined;
  className?: string | undefined;
}

/**
 * Fluid blur and offset character morph transition between text phrases.
 */
export function TextMorph({
  words,
  interval = 2200,
  className,
}: TextMorphProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;
    const safeInterval = Math.max(100, interval);
    const timer = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setIndex((prev) => (prev + 1) % words.length);
    }, safeInterval);
    return () => clearInterval(timer);
  }, [reduceMotion, words.length, interval]);

  const chars = useMemo(() => {
    return Array.from(words[index % Math.max(words.length, 1)] ?? "");
  }, [index, words]);

  if (!words.length) return null;

  if (reduceMotion) {
    return (
      <Typography
        as="span"
        className={cn("inline-flex tracking-normal", className)}
      >
        {words[index % words.length]}
      </Typography>
    );
  }

  return (
    <AnimatePresence mode="popLayout">
      <motion.span
        key={index}
        aria-hidden="true"
        className={cn("inline-flex overflow-hidden tracking-normal", className)}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ duration: 0.35 }}
      >
        {chars.map((char, i) => (
          <MotionTypography
            as="span"
            variant="unstyled"
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 5, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -5, filter: "blur(4px)" }}
            transition={{
              delay: i * 0.025,
              duration: 0.28,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </MotionTypography>
        ))}
      </motion.span>
    </AnimatePresence>
  );
}

export type LiquidWaveSpinnerSize = "sm" | "md" | "lg";

export interface LiquidWaveSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  size?: LiquidWaveSpinnerSize | undefined;
  /**
   * Semantic or categorical color role for the liquid waves.
   * @defaultValue "primary"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Alias for `color` preserved for compatibility.
   */
  waveColor?: SpinnerEffectColor | undefined;
  /**
   * Optional custom phrases for the status text morph.
   */
  words?: readonly string[] | undefined;
  /**
   * Text morph cycle duration in milliseconds.
   * @defaultValue 2200
   */
  interval?: number | undefined;
  /**
   * When true, omits the morphing text label below the liquid orb.
   * @defaultValue false
   */
  hideText?: boolean | undefined;
  label?: string | undefined;
}

const SIZE_CONFIG = {
  sm: {
    container: "gap-2.5",
    svgWidth: 80,
    svgHeight: 80,
    fontSize: "text-xs",
  },
  md: {
    container: "gap-4",
    svgWidth: 120,
    svgHeight: 120,
    fontSize: "text-sm",
  },
  lg: {
    container: "gap-6",
    svgWidth: 160,
    svgHeight: 160,
    fontSize: "text-base",
  },
} as const;

const WAVE_PATH =
  "M 0 36.5 " +
  "C 67.43 36.5, 99.09 15.5, 160.53 15.5 C 221.98 15.5, 250.54 36.5, 300 36.5 " +
  "C 348.56 36.5, 397.30 7, 457.63 7 C 517.96 7, 539.66 36.5, 600 36.5 " +
  "C 667.43 36.5, 699.09 15.5, 760.53 15.5 C 821.98 15.5, 850.54 36.5, 900 36.5 " +
  "C 948.56 36.5, 997.30 7, 1057.63 7 C 1117.96 7, 1139.66 36.5, 1200 36.5 " +
  "L 1200 800 L 0 800 Z";

const DEFAULT_WORDS: readonly string[] = [
  "Synchronizing telemetry...",
  "Calibrating edge isolates...",
  "Routing cluster traffic...",
  "Verifying cryptographic mesh...",
];

/**
 * Organic fluid wave orb with optional cycling status text morph.
 *
 * Simulates a circular fluid vessel with dual out-of-phase SVG wave paths
 * and smooth vertical filling progression.
 */
export const LiquidWaveSpinner = memo(function LiquidWaveSpinner({
  size = "md",
  color = "primary",
  waveColor,
  words = DEFAULT_WORDS,
  interval = 2200,
  hideText = false,
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: LiquidWaveSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const config = SIZE_CONFIG[size];
  const clipId = useId();
  const resolvedColor = resolveSpinnerColorVar(waveColor ?? color, "primary");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="liquid-wave"
      className={cn(
        "flex flex-col items-center justify-center select-none",
        config.container,
        className,
      )}
      style={style}
      {...props}
    >
      <svg
        viewBox="0 0 500 240"
        width={config.svgWidth}
        height={config.svgHeight}
        aria-hidden="true"
        className="pointer-events-none overflow-visible"
      >
        <defs>
          <clipPath id={clipId}>
            <circle cx="249.5" cy="249.5" r="107.5" />
          </clipPath>
        </defs>

        <circle
          cx="249.5"
          cy="249.5"
          r="107.5"
          className="fill-inset stroke-line"
          strokeWidth="2"
        />

        <g clipPath={`url(#${clipId})`}>
          <motion.g
            initial={reduceMotion ? { y: 170 } : { y: 320 }}
            animate={{ y: 170 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 6, ease: "easeOut" }
            }
          >
            <motion.g
              initial={{ x: reduceMotion ? -300 : -600 }}
              animate={{ x: reduceMotion ? -300 : 0 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 4, repeat: Infinity, ease: "linear" }
              }
            >
              <path
                d={WAVE_PATH}
                fill={resolvedColor}
                style={{ opacity: 0.35 }}
              />
            </motion.g>
          </motion.g>

          <motion.g
            initial={reduceMotion ? { y: 180 } : { y: 320 }}
            animate={{ y: 180 }}
            transition={
              reduceMotion ? { duration: 0 } : { duration: 6, ease: "easeOut" }
            }
          >
            <motion.g
              initial={{ x: reduceMotion ? -150 : 0 }}
              animate={{ x: reduceMotion ? -150 : -600 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 2.8, repeat: Infinity, ease: "linear" }
              }
            >
              <path d={WAVE_PATH} fill={resolvedColor} />
            </motion.g>
          </motion.g>
        </g>
      </svg>

      {!hideText && (
        <div
          aria-hidden="true"
          className="text-foreground-muted flex items-center font-sans font-medium"
        >
          <TextMorph
            key={interval}
            words={words}
            interval={interval}
            className={config.fontSize}
          />
        </div>
      )}

      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
});
