"use client";

import { useEffect, useRef, useState } from "react";
import type { SVGProps } from "react";

import { cn } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";
import {
  type GridPatternVariant,
  HOVER_ILLUMINATION_CLASSES,
} from "./_shared/grid-variants";

export interface InteractiveGridPatternProps extends SVGProps<SVGSVGElement> {
  /** Width of each individual grid cell in pixels. @defaultValue 40 */
  width?: number;
  /** Height of each individual grid cell in pixels. @defaultValue 40 */
  height?: number;
  /** Horizontal pattern offset in pixels. @defaultValue 0 */
  x?: number;
  /** Vertical pattern offset in pixels. @defaultValue 0 */
  y?: number;
  /** Fixed number of [horizontalColumns, verticalRows]. Calculated dynamically via ResizeObserver when omitted. */
  squares?: [number, number];
  /** Semantic color variant for cell illumination. @defaultValue "default" */
  variant?: GridPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  /** Optional custom class name for the resting grid line stroke styling. */
  lineClassName?: string;
  /** Custom class name applied to individual interactive square elements. */
  squaresClassName?: string;
  className?: string;
}

/**
 * Interactive SVG grid with resting subtle grid lines and smooth fading
 * cell illumination on pointer hover.
 */
export function InteractiveGridPattern({
  width = 40,
  height = 40,
  x = 0,
  y = 0,
  squares,
  variant = "default",
  fade = "none",
  lineClassName,
  squaresClassName,
  className,
  style,
  ref,
  ...props
}: InteractiveGridPatternProps) {
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const setRef = (node: SVGSVGElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof ResizeObserver === "undefined") return;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setDimensions((prev) => {
          const nextWidth = entry.contentRect.width;
          const nextHeight = entry.contentRect.height;
          if (prev.width === nextWidth && prev.height === nextHeight) {
            return prev;
          }
          return { width: nextWidth, height: nextHeight };
        });
      }
    });

    resizeObserver.observe(element);
    return () => resizeObserver.disconnect();
  }, []);

  const totalCols = squares
    ? squares[0]
    : Math.max(1, Math.ceil((dimensions.width || 1200) / width));
  const totalRows = squares
    ? squares[1]
    : Math.max(1, Math.ceil((dimensions.height || 800) / height));

  const totalCells = totalCols * totalRows;
  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      ref={setRef}
      aria-hidden="true"
      data-effect="interactive-grid"
      className={cn(
        "pointer-events-auto absolute inset-0 size-full overflow-hidden",
        className,
      )}
      style={fadeStyle ? { ...fadeStyle, ...style } : style}
      {...props}
    >
      {Array.from({ length: totalCells }).map((_, index) => {
        const colIndex = index % totalCols;
        const rowIndex = Math.floor(index / totalCols);
        const cellX = colIndex * width + x;
        const cellY = rowIndex * height + y;

        return (
          <rect
            key={`${colIndex}-${rowIndex}`}
            x={cellX}
            y={cellY}
            width={width}
            height={height}
            className={cn(
              "zen-bg-grid-line-interactive pointer-events-auto cursor-crosshair stroke-1 transition-colors duration-1000 ease-out hover:duration-75 motion-reduce:transition-none",
              lineClassName,
              HOVER_ILLUMINATION_CLASSES[variant] ??
                HOVER_ILLUMINATION_CLASSES.default,
              squaresClassName,
            )}
          />
        );
      })}
    </svg>
  );
}
