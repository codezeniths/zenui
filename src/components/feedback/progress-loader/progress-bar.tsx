"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { DEFAULT_TOTAL_BLOCKS, TINT_COLOR_MAP } from "./constants";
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
  const trackRef = useRef<HTMLDivElement>(null);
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

  // Pick a contrast-safe shimmer color token against the active fill so the
  // sheen stays clearly visible on pure white, pure black, pastel, and vibrant fills.
  const shimmerToken =
    resolvedAppearance === "tinted" ? "var(--card)" : activeTint.onColorVar;

  const autoFitBlocks = variant === "blocks" && totalBlocks === undefined;

  useEffect(() => {
    if (!autoFitBlocks || typeof ResizeObserver === "undefined") {
      return;
    }
    const el = trackRef.current;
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

  const filledBlockCount = useMemo(
    () => Math.floor((clampedValue / 100) * effectiveTotalBlocks),
    [clampedValue, effectiveTotalBlocks],
  );

  const filledRatioPct =
    effectiveTotalBlocks > 0
      ? (filledBlockCount / effectiveTotalBlocks) * 100
      : 0;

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
    const activeFillClass =
      resolvedAppearance === "gradient"
        ? "bg-transparent"
        : resolvedAppearance === "tinted"
          ? activeTint.tintedFillClass
          : activeTint.fillClass;

    return (
      <div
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
        <div className="relative w-full overflow-hidden">
          <div
            ref={trackRef}
            data-slot="progress-blocks-track"
            className={cn(
              "flex w-full items-center overflow-hidden",
              gap === undefined && BLOCK_SPACING_CLASS[resolvedSpacing],
            )}
            style={gap !== undefined ? { gap: `${gap}px` } : undefined}
          >
            {Array.from({ length: effectiveTotalBlocks }).map((_, index) => {
              const isFilled = index < filledBlockCount;
              const showGradientSlice =
                isFilled && resolvedAppearance === "gradient";
              const blockGradId = `${gradientId}-block-${index}`;

              return (
                <div
                  key={index}
                  style={{
                    width: `${resolvedBlockWidth}px`,
                    height: `${resolvedBlockHeight}px`,
                  }}
                  className={cn(
                    "rounded-2xs relative shrink-0 overflow-hidden transition-colors duration-200",
                    isFilled ? activeFillClass : emptyBlockClass,
                  )}
                >
                  {showGradientSlice ? (
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      preserveAspectRatio="none"
                      data-slot="progress-block-gradient"
                      className="block size-full"
                    >
                      <defs>
                        <linearGradient
                          id={blockGradId}
                          gradientUnits="objectBoundingBox"
                          x1={`${-index}`}
                          y1="0"
                          x2={`${effectiveTotalBlocks - index}`}
                          y2="0"
                        >
                          <stop
                            offset="0%"
                            stopColor={activeTint.gradientStart}
                          />
                          <stop
                            offset="100%"
                            stopColor={activeTint.gradientEnd}
                          />
                        </linearGradient>
                      </defs>
                      <rect
                        width="100%"
                        height="100%"
                        fill={`url(#${blockGradId})`}
                      />
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </div>

          {!isDone && !shouldReduceMotion && filledBlockCount > 0 ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden"
              style={{ width: `${filledRatioPct}%` }}
            >
              {renderShimmerSvg()}
            </div>
          ) : null}
        </div>

        {showValue && (
          <div className="flex justify-end">
            <Typography<"span">
              as="span"
              className={cn(
                "font-mono text-xs font-medium tabular-nums",
                resolvedAppearance === "tinted"
                  ? activeTint.text
                  : "text-foreground-muted",
              )}
            >
              {clampedValue}%
            </Typography>
          </div>
        )}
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
          progressBarVariants({ variant: "linear", size, tint }),
          resolvedAppearance === "tinted" && activeTint.tintedTrack,
        )}
      >
        <div
          data-slot="progress-fill"
          style={{ width: indeterminate ? "100%" : `${clampedValue}%` }}
          className={cn(
            "relative h-full overflow-hidden rounded-full transition-all duration-300",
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
        </div>
      </div>

      {showValue && (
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
      )}
    </div>
  );
}
