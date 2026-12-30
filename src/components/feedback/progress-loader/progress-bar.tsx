"use client";

import { motion, useSpring, useTransform } from "motion/react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { DEFAULT_TOTAL_BLOCKS, TINT_COLOR_MAP } from "./_shared/tint-colors";
import type { ProgressBarProps, ProgressBlockSpacing } from "./types";
import { progressBarVariants } from "./progress-bar.variants";

const DEFAULT_BLOCK_WIDTH = 4;

const BLOCK_SPACING_CLASS: Record<ProgressBlockSpacing, string> = {
  tight: "gap-1",
  default: "gap-1.5",
  loose: "gap-2",
};

const BLOCK_SPACING_PX: Record<ProgressBlockSpacing, number> = {
  tight: 4,
  default: 6,
  loose: 8,
};

// Matches CircularProgressLoader spring physics for uniform liquid motion.
const PROGRESS_SPRING_CONFIG = {
  damping: 18,
  mass: 1,
  stiffness: 45,
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void): () => void {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

export function ProgressBar({
  ref,
  value = 0,
  variant = "linear",
  appearance = "solid",
  size = "md",
  tint = "primary",
  totalBlocks,
  blockSpacing = "default",
  blockWidth = DEFAULT_BLOCK_WIDTH,
  blockHeight,
  gap,
  showValue = false,
  renderValue,
  indeterminate = false,
  className,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: ProgressBarProps) {
  const gradientId = useId();
  const shimmerGradientId = useId();
  const blocksClipId = useId();
  const waveMaskId = useId();
  const featherGradId = useId();
  const measureRef = useRef<HTMLDivElement>(null);
  const [measuredBlocks, setMeasuredBlocks] = useState<number | null>(null);
  const shouldReduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const clampedValue = Number.isFinite(value)
    ? Math.min(100, Math.max(0, Math.round(value)))
    : 0;

  const isDone = clampedValue >= 100;
  const resolvedAppearance = appearance ?? "solid";
  const resolvedSpacing: ProgressBlockSpacing = blockSpacing ?? "default";
  const resolvedBlockWidth = blockWidth ?? DEFAULT_BLOCK_WIDTH;
  const resolvedGapPx = gap ?? BLOCK_SPACING_PX[resolvedSpacing];
  const activeTint =
    TINT_COLOR_MAP[tint ?? "primary"] ?? TINT_COLOR_MAP.primary;

  // Critically-damped spring matching CircularProgressLoader so discrete ticks
  // blend into a continuous glide with zero "move · pause · move" stepping.
  const targetValue = indeterminate ? 100 : clampedValue;
  const progressSpring = useSpring(targetValue, PROGRESS_SPRING_CONFIG);

  useEffect(() => {
    if (shouldReduceMotion || indeterminate) {
      progressSpring.jump(targetValue);
    } else {
      progressSpring.set(targetValue);
    }
  }, [indeterminate, progressSpring, shouldReduceMotion, targetValue]);

  const linearClipPath = useTransform(progressSpring, (v) => {
    const rightInset = Math.max(0, Math.min(100, 100 - v));
    return `inset(0 ${rightInset.toFixed(3)}% 0 0 round 9999px)`;
  });

  // Contrast-safe shimmer token against active fill across all themes/modes.
  const shimmerToken =
    resolvedAppearance === "tinted" ? "var(--card)" : activeTint.onColorVar;

  const autoFitBlocks = variant === "blocks" && totalBlocks === undefined;

  useEffect(() => {
    if (!autoFitBlocks || typeof ResizeObserver === "undefined") {
      return;
    }
    const el = measureRef.current;
    if (!el) {
      return;
    }

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? el.clientWidth;
      if (width <= 0) {
        return;
      }
      const nextCount = Math.max(
        1,
        Math.floor(
          (width + resolvedGapPx) / (resolvedBlockWidth + resolvedGapPx),
        ),
      );
      setMeasuredBlocks((prev) => (prev === nextCount ? prev : nextCount));
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [autoFitBlocks, resolvedBlockWidth, resolvedGapPx]);

  const effectiveTotalBlocks =
    totalBlocks ?? measuredBlocks ?? DEFAULT_TOTAL_BLOCKS;

  // Geometry for unified liquid block mask (all blocks share one smooth wave front).
  const blockPitch = resolvedBlockWidth + resolvedGapPx;
  const totalTrackWidth = Math.max(
    1,
    effectiveTotalBlocks * resolvedBlockWidth +
      Math.max(0, effectiveTotalBlocks - 1) * resolvedGapPx,
  );
  // Feather spans ~3-4 consecutive blocks so motion reads as one continuous entity
  // rather than hopping discretely across empty gaps.
  const featherPx = Math.min(
    56,
    Math.max(
      resolvedBlockWidth * 4 + resolvedGapPx * 3,
      totalTrackWidth * 0.14,
    ),
  );

  const waveShiftX = useTransform(progressSpring, (v) => {
    const pct = Math.max(0, Math.min(100, v)) / 100;
    return pct * (totalTrackWidth + featherPx) - featherPx;
  });

  const renderShimmerSvg = () => (
    <svg
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="none"
      data-slot="progress-shimmer"
      className="zen-progress-shimmer pointer-events-none absolute inset-y-0 left-0 h-full w-1/2"
    >
      <defs>
        <linearGradient
          id={shimmerGradientId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="0%"
        >
          <stop offset="0%" stopColor={shimmerToken} stopOpacity="0" />
          <stop offset="25%" stopColor={shimmerToken} stopOpacity="0.14" />
          <stop offset="50%" stopColor={shimmerToken} stopOpacity="0.42" />
          <stop offset="75%" stopColor={shimmerToken} stopOpacity="0.14" />
          <stop offset="100%" stopColor={shimmerToken} stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${shimmerGradientId})`} />
    </svg>
  );

  const renderValueNode = () => {
    if (renderValue) {
      return renderValue(clampedValue);
    }
    return (
      <Typography<"span">
        as="span"
        data-slot="progress-value"
        className={cn(
          "shrink-0 font-mono text-xs font-medium tabular-nums",
          resolvedAppearance === "tinted"
            ? activeTint.text
            : "text-foreground-muted",
        )}
      >
        {clampedValue}%
      </Typography>
    );
  };

  const resolvedBlockHeight =
    blockHeight ??
    (size === "xs"
      ? 14
      : size === "sm"
        ? 18
        : size === "lg"
          ? 28
          : size === "xl"
            ? 32
            : 22);

  if (variant === "blocks") {
    const emptyBlockClass =
      resolvedAppearance === "tinted"
        ? cn("border", activeTint.tintedTrack)
        : "bg-inset border border-line";

    return (
      <div
        ref={ref}
        data-slot="progress-blocks"
        data-appearance={resolvedAppearance}
        data-block-spacing={resolvedSpacing}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        className={cn(
          "flex w-full flex-col gap-2 font-sans select-none",
          className,
        )}
        style={style}
        {...props}
      >
        <div ref={measureRef} className="w-full overflow-hidden">
          <div className="relative w-fit max-w-full overflow-hidden">
            {/* Layer 1: Empty segmented track */}
            <div
              data-slot="progress-blocks-track"
              className={cn(
                "flex w-fit items-center",
                gap === undefined && BLOCK_SPACING_CLASS[resolvedSpacing],
              )}
              style={gap !== undefined ? { gap: `${gap}px` } : undefined}
            >
              {Array.from({ length: effectiveTotalBlocks }).map((_, index) => (
                <div
                  key={index}
                  style={{
                    height: `${resolvedBlockHeight}px`,
                    width: `${resolvedBlockWidth}px`,
                  }}
                  className={cn(
                    "rounded-2xs relative shrink-0",
                    emptyBlockClass,
                  )}
                />
              ))}
            </div>

            {/* Layer 2: Single unified liquid fill SVG masked by a feathered wave front */}
            <svg
              aria-hidden="true"
              focusable="false"
              data-slot="progress-blocks-fill"
              width={totalTrackWidth}
              height={resolvedBlockHeight}
              viewBox={`0 0 ${totalTrackWidth} ${resolvedBlockHeight}`}
              className={cn(
                "pointer-events-none absolute inset-0 block",
                indeterminate && "zen-progress-pulse",
              )}
            >
              <defs>
                {/* All segments united into one clipPath */}
                <clipPath id={blocksClipId}>
                  {Array.from({ length: effectiveTotalBlocks }).map(
                    (_, index) => (
                      <rect
                        key={index}
                        x={index * blockPitch}
                        y={0}
                        width={resolvedBlockWidth}
                        height={resolvedBlockHeight}
                        rx={2}
                      />
                    ),
                  )}
                </clipPath>

                {/* Smooth S-curve feathered alpha leading edge */}
                <linearGradient
                  id={featherGradId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--foreground)"
                    stopOpacity="1"
                  />
                  <stop
                    offset="28%"
                    stopColor="var(--foreground)"
                    stopOpacity="0.82"
                  />
                  <stop
                    offset="55%"
                    stopColor="var(--foreground)"
                    stopOpacity="0.48"
                  />
                  <stop
                    offset="80%"
                    stopColor="var(--foreground)"
                    stopOpacity="0.16"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--foreground)"
                    stopOpacity="0"
                  />
                </linearGradient>

                <mask
                  id={waveMaskId}
                  maskUnits="userSpaceOnUse"
                  maskContentUnits="userSpaceOnUse"
                  x={0}
                  y={0}
                  width={totalTrackWidth}
                  height={resolvedBlockHeight}
                  style={{ maskType: "alpha" }}
                >
                  <motion.g
                    style={{
                      x: indeterminate ? totalTrackWidth : waveShiftX,
                    }}
                  >
                    <rect
                      x={-(totalTrackWidth + featherPx)}
                      y={0}
                      width={totalTrackWidth + featherPx}
                      height={resolvedBlockHeight}
                      fill="var(--foreground)"
                    />
                    <rect
                      x={0}
                      y={0}
                      width={featherPx}
                      height={resolvedBlockHeight}
                      fill={`url(#${featherGradId})`}
                    />
                  </motion.g>
                </mask>

                {resolvedAppearance === "gradient" ? (
                  <linearGradient
                    id={gradientId}
                    data-slot="progress-block-gradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor={activeTint.gradientStart} />
                    <stop offset="100%" stopColor={activeTint.gradientEnd} />
                  </linearGradient>
                ) : null}

                {!isDone && !shouldReduceMotion ? (
                  <linearGradient
                    id={shimmerGradientId}
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop
                      offset="0%"
                      stopColor={shimmerToken}
                      stopOpacity="0"
                    />
                    <stop
                      offset="25%"
                      stopColor={shimmerToken}
                      stopOpacity="0.14"
                    />
                    <stop
                      offset="50%"
                      stopColor={shimmerToken}
                      stopOpacity="0.42"
                    />
                    <stop
                      offset="75%"
                      stopColor={shimmerToken}
                      stopOpacity="0.14"
                    />
                    <stop
                      offset="100%"
                      stopColor={shimmerToken}
                      stopOpacity="0"
                    />
                  </linearGradient>
                ) : null}
              </defs>

              <g
                clipPath={`url(#${blocksClipId})`}
                mask={`url(#${waveMaskId})`}
              >
                <rect
                  x={0}
                  y={0}
                  width={totalTrackWidth}
                  height={resolvedBlockHeight}
                  className={
                    resolvedAppearance === "tinted"
                      ? cn("fill-current", activeTint.text)
                      : undefined
                  }
                  fill={
                    resolvedAppearance === "gradient"
                      ? `url(#${gradientId})`
                      : resolvedAppearance === "tinted"
                        ? undefined
                        : activeTint.colorVar
                  }
                />

                {!isDone && !shouldReduceMotion && clampedValue > 0 ? (
                  <rect
                    data-slot="progress-shimmer"
                    x={0}
                    y={0}
                    width={totalTrackWidth * 0.5}
                    height={resolvedBlockHeight}
                    fill={`url(#${shimmerGradientId})`}
                    className="zen-progress-shimmer zen-progress-shimmer-svg"
                  />
                ) : null}
              </g>
            </svg>
          </div>
        </div>

        {showValue ? (
          <div className="flex justify-end">{renderValueNode()}</div>
        ) : null}
      </div>
    );
  }

  const fillClass =
    resolvedAppearance === "gradient"
      ? "bg-transparent"
      : resolvedAppearance === "tinted"
        ? activeTint.tintedFillClass
        : activeTint.fillClass;

  return (
    <div
      ref={ref}
      data-slot="progress-bar-wrapper"
      data-appearance={resolvedAppearance}
      className={cn(
        "flex w-full items-center gap-3 font-sans select-none",
        className,
      )}
      style={style}
      {...props}
    >
      <div
        data-slot="progress-bar"
        data-appearance={resolvedAppearance}
        role="progressbar"
        aria-valuenow={indeterminate ? undefined : clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        className={cn(
          progressBarVariants({ size, tint, variant: "linear" }),
          resolvedAppearance === "tinted" && activeTint.tintedTrack,
        )}
      >
        <motion.div
          data-slot="progress-fill"
          style={{
            clipPath: indeterminate
              ? "inset(0 0% 0 0 round 9999px)"
              : linearClipPath,
          }}
          className={cn(
            "relative h-full w-full overflow-hidden rounded-full will-change-transform",
            fillClass,
            indeterminate && "zen-progress-pulse",
          )}
        >
          {resolvedAppearance === "gradient" ? (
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
                  x2="100%"
                  y2="0%"
                >
                  <stop offset="0%" stopColor={activeTint.gradientStart} />
                  <stop offset="100%" stopColor={activeTint.gradientEnd} />
                </linearGradient>
              </defs>
              <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
            </svg>
          ) : null}

          {!isDone && !shouldReduceMotion && renderShimmerSvg()}
        </motion.div>
      </div>

      {showValue ? renderValueNode() : null}
    </div>
  );
}
