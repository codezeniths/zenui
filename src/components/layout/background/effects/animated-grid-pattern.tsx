"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import type { SVGProps } from "react";

import { cn } from "#lib/cn";

import {
  DEFAULT_ANIMATED_SQUARE_CLASSES,
  GRID_VARIANT_CLASSES,
  type GridPatternVariant,
} from "./_shared/grid-variants";
import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface AnimatedGridPatternProps extends SVGProps<SVGSVGElement> {
  /** Width of each grid square in pixels. @defaultValue 40 */
  width?: number;
  /** Height of each grid square in pixels. @defaultValue 40 */
  height?: number;
  /** Horizontal pattern offset. @defaultValue -1 */
  x?: number;
  /** Vertical pattern offset. @defaultValue -1 */
  y?: number;
  /** SVG stroke dash array for dashed grid lines. @defaultValue "0" */
  strokeDasharray?: string | number;
  /** Number of living stochastic squares animated across the matrix. @defaultValue 18 */
  numSquares?: number;
  /** Minimum Chebyshev distance in cells between active squares to prevent clumping. @defaultValue 3 */
  minDistance?: number;
  /** Maximum opacity reached by pulsing squares. @defaultValue 0.45 */
  maxOpacity?: number;
  /** Duration in seconds of each square's fade-in-and-out cycle. @defaultValue 4 */
  duration?: number;
  /** Delay in seconds before a square restarts its pulse cycle. @defaultValue 0.6 */
  repeatDelay?: number;
  /** Semantic color variant for the pulsing squares. @defaultValue "default" */
  variant?: GridPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  /** Optional custom class name for the grid line stroke styling. */
  lineClassName?: string;
  /** Custom class name applied to individual animated square elements. */
  squaresClassName?: string;
  className?: string;
}

type SquareNode = {
  id: number;
  pos: [number, number];
  iteration: number;
};

/**
 * Living animated SVG grid pattern featuring stochastic cells pulsing with motion,
 * non-overlapping distant node distribution, and semantic token grid styling.
 */
export function AnimatedGridPattern({
  width = 40,
  height = 40,
  x = -1,
  y = -1,
  strokeDasharray = "0",
  numSquares = 18,
  minDistance = 3,
  maxOpacity = 0.45,
  duration = 4,
  repeatDelay = 0.6,
  variant = "default",
  fade = "none",
  lineClassName,
  squaresClassName,
  className,
  style,
  ref,
  ...props
}: AnimatedGridPatternProps) {
  const id = useId();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [squares, setSquares] = useState<Array<SquareNode>>([]);
  const prefersReducedMotion = useReducedMotion();

  const setRef = (node: SVGSVGElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  const getDistantPos = useCallback(
    (
      existingPositions: Array<[number, number]>,
      boxWidth: number,
      boxHeight: number,
    ): [number, number] => {
      const cols = Math.max(1, Math.floor((boxWidth || 800) / width));
      const rows = Math.max(1, Math.floor((boxHeight || 600) / height));

      for (let attempt = 0; attempt < 25; attempt++) {
        const candidateX = Math.floor(Math.random() * cols);
        const candidateY = Math.floor(Math.random() * rows);

        const isTooClose = existingPositions.some(([exX, exY]) => {
          const dx = Math.abs(exX - candidateX);
          const dy = Math.abs(exY - candidateY);
          return dx < minDistance && dy < minDistance;
        });

        if (!isTooClose) {
          return [candidateX, candidateY];
        }
      }

      return [
        Math.floor(Math.random() * cols),
        Math.floor(Math.random() * rows),
      ];
    },
    [height, minDistance, width],
  );

  const generateSquares = useCallback(
    (count: number, boxWidth: number, boxHeight: number) => {
      const list: Array<SquareNode> = [];
      const positions: Array<[number, number]> = [];

      for (let i = 0; i < count; i++) {
        const pos = getDistantPos(positions, boxWidth, boxHeight);
        positions.push(pos);
        list.push({
          id: i,
          pos,
          iteration: 0,
        });
      }

      return list;
    },
    [getDistantPos],
  );

  const updateSquarePosition = useCallback(
    (squareId: number) => {
      setSquares((currentSquares) => {
        const current = currentSquares[squareId];
        if (!current || current.id !== squareId) return currentSquares;

        const otherPositions = currentSquares
          .filter((sq) => sq.id !== squareId)
          .map((sq) => sq.pos);

        const nextPos = getDistantPos(
          otherPositions,
          dimensions.width,
          dimensions.height,
        );

        const nextSquares = currentSquares.slice();
        nextSquares[squareId] = {
          ...current,
          pos: nextPos,
          iteration: current.iteration + 1,
        };

        return nextSquares;
      });
    },
    [dimensions.height, dimensions.width, getDistantPos],
  );

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextWidth = entry.contentRect.width;
        const nextHeight = entry.contentRect.height;
        setDimensions((currentDimensions) => {
          if (
            currentDimensions.width === nextWidth &&
            currentDimensions.height === nextHeight
          ) {
            return currentDimensions;
          }
          return { width: nextWidth, height: nextHeight };
        });
        if (nextWidth > 0 && nextHeight > 0) {
          setSquares(generateSquares(numSquares, nextWidth, nextHeight));
        }
      }
    });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.disconnect();
    };
  }, [generateSquares, numSquares]);

  const effectiveDash =
    typeof strokeDasharray === "number"
      ? `${strokeDasharray} ${strokeDasharray}`
      : strokeDasharray;

  const squareClass =
    squaresClassName ??
    DEFAULT_ANIMATED_SQUARE_CLASSES[variant] ??
    DEFAULT_ANIMATED_SQUARE_CLASSES.default;

  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      ref={setRef}
      aria-hidden="true"
      data-effect="animated-grid-pattern"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        GRID_VARIANT_CLASSES[variant] ?? GRID_VARIANT_CLASSES.default,
        lineClassName,
        className,
      )}
      style={fadeStyle ? { ...fadeStyle, ...style } : style}
      {...props}
    >
      <defs>
        <pattern
          id={id}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path
            d={`M.5 ${height}V.5H${width}`}
            fill="none"
            strokeDasharray={effectiveDash}
            strokeWidth={1}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      <svg x={x} y={y} className="overflow-visible">
        {squares.map(
          ({ pos: [squareX, squareY], id: sqId, iteration }, index) =>
            prefersReducedMotion ? (
              <rect
                key={`${sqId}-${iteration}`}
                width={width - 1}
                height={height - 1}
                x={squareX * width + 1}
                y={squareY * height + 1}
                className={squareClass}
                opacity={maxOpacity * 0.55}
                strokeWidth={0}
              />
            ) : (
              <motion.rect
                initial={{ opacity: 0 }}
                animate={{ opacity: maxOpacity }}
                transition={{
                  duration,
                  repeat: 1,
                  delay: (index % 8) * 0.28,
                  repeatType: "reverse",
                  repeatDelay,
                }}
                onAnimationComplete={() => updateSquarePosition(sqId)}
                key={`${sqId}-${iteration}`}
                width={width - 1}
                height={height - 1}
                x={squareX * width + 1}
                y={squareY * height + 1}
                className={squareClass}
                strokeWidth={0}
              />
            ),
        )}
      </svg>
    </svg>
  );
}
