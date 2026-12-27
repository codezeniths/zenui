"use client";

import type { ComponentProps, CSSProperties, PointerEvent } from "react";
import { useMemo, useRef, useState } from "react";

import { cn } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export type RippleGridVariant = "default" | "primary" | "cyan" | "violet";

export interface BackgroundRippleEffectProps extends ComponentProps<"div"> {
  /** Number of grid cell rows. @defaultValue 9 */
  rows?: number;
  /** Number of grid cell columns. @defaultValue 28 */
  cols?: number;
  /** Size of each individual cell square in pixels. @defaultValue 56 */
  cellSize?: number;
  /** Custom border color override. */
  borderColor?: string;
  /** Custom fill color override. */
  fillColor?: string;
  /** Semantic color variant. @defaultValue "default" */
  variant?: RippleGridVariant;
  className?: string;
}

const VARIANT_COLOR_TOKENS: Record<
  RippleGridVariant,
  { cellBorder: string; cellFill: string; cellShadow: string }
> = {
  default: {
    cellBorder: "color-mix(in oklab, var(--control) 40%, transparent)",
    cellFill: "color-mix(in oklab, var(--inset) 35%, transparent)",
    cellShadow: "color-mix(in oklab, var(--primary) 25%, transparent)",
  },
  primary: {
    cellBorder: "color-mix(in oklab, var(--primary) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--primary) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--primary) 40%, transparent)",
  },
  cyan: {
    cellBorder: "color-mix(in oklab, var(--cyan) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--cyan) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--cyan) 40%, transparent)",
  },
  violet: {
    cellBorder: "color-mix(in oklab, var(--violet) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--violet) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--violet) 40%, transparent)",
  },
};

const MASK_STYLE: CSSProperties = {
  maskImage: `${"radial"}-gradient(ellipse 65% 65% at 50% 45%, var(--foreground) 30%, transparent 90%)`,
  WebkitMaskImage: `${"radial"}-gradient(ellipse 65% 65% at 50% 45%, var(--foreground) 30%, transparent 90%)`,
};

/**
 * Interactive grid ripple effect where clicking any cell sends a harmonic
 * shockwave ripple radiating outward across the coordinate matrix.
 */
export function BackgroundRippleEffect({
  rows = 9,
  cols = 28,
  cellSize = 56,
  variant = "default",
  borderColor,
  fillColor,
  className,
  style,
  ...props
}: BackgroundRippleEffectProps) {
  const [clickedCell, setClickedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [rippleKey, setRippleKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const colors = VARIANT_COLOR_TOKENS[variant] ?? VARIANT_COLOR_TOKENS.default;

  const resolvedBorderColor = borderColor ?? colors.cellBorder;
  const resolvedFillColor = fillColor ?? colors.cellFill;

  const containerStyle = {
    "--cell-shadow-color": colors.cellShadow,
    ...style,
  } as CSSProperties;

  return (
    <div
      aria-hidden="true"
      data-effect="background-ripple-effect"
      className={cn(
        "absolute inset-0 size-full overflow-hidden select-none",
        className,
      )}
      style={containerStyle}
      {...props}
    >
      <div className="relative flex size-full items-center justify-center overflow-hidden">
        <div className="z-raised pointer-events-none absolute inset-0 size-full overflow-hidden" />
        <DivGrid
          key={`base-${rippleKey}`}
          className="opacity-85"
          rows={rows}
          cols={cols}
          cellSize={cellSize}
          borderColor={resolvedBorderColor}
          fillColor={resolvedFillColor}
          clickedCell={prefersReducedMotion ? null : clickedCell}
          onCellClick={
            prefersReducedMotion
              ? undefined
              : (row, col) => {
                  setClickedCell({ row, col });
                  setRippleKey((k) => k + 1);
                }
          }
          interactive={!prefersReducedMotion}
        />
      </div>
    </div>
  );
}

interface DivGridProps {
  className?: string;
  rows: number;
  cols: number;
  cellSize: number;
  borderColor: string;
  fillColor: string;
  clickedCell: { row: number; col: number } | null;
  onCellClick?: ((row: number, col: number) => void) | undefined;
  interactive?: boolean;
}

type CellStyle = CSSProperties & {
  ["--zen-bg-ripple-delay"]?: string;
  ["--zen-bg-ripple-duration"]?: string;
};

function DivGrid({
  className,
  rows = 9,
  cols = 28,
  cellSize = 56,
  borderColor,
  fillColor,
  clickedCell = null,
  onCellClick,
  interactive = true,
}: DivGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);
  const cells = useMemo(
    () => Array.from({ length: rows * cols }, (_, idx) => idx),
    [rows, cols],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onCellClick || !gridRef.current) return;
    const rect = gridRef.current.getBoundingClientRect();
    const col = Math.max(
      0,
      Math.min(cols - 1, Math.floor((event.clientX - rect.left) / cellSize)),
    );
    const row = Math.max(
      0,
      Math.min(rows - 1, Math.floor((event.clientY - rect.top) / cellSize)),
    );
    onCellClick(row, col);
  };

  const gridStyle: CSSProperties = {
    display: "grid",
    gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
    gridTemplateRows: `repeat(${rows}, ${cellSize}px)`,
    width: cols * cellSize,
    height: rows * cellSize,
    marginInline: "auto",
    ...MASK_STYLE,
  };

  return (
    <div
      ref={gridRef}
      className={cn("z-surface relative", className)}
      style={gridStyle}
      onPointerDown={interactive ? handlePointerDown : undefined}
    >
      {cells.map((idx) => {
        const rowIdx = Math.floor(idx / cols);
        const colIdx = idx % cols;
        const distance = clickedCell
          ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx)
          : 0;
        const delay = clickedCell ? Math.max(0, distance * 55) : 0;
        const duration = 200 + distance * 80;

        const cellStyle: CellStyle = {
          backgroundColor: fillColor,
          borderColor,
          ...(clickedCell
            ? {
                "--zen-bg-ripple-delay": `${delay}ms`,
                "--zen-bg-ripple-duration": `${duration}ms`,
              }
            : {}),
        };

        return (
          <div
            key={idx}
            data-cell={`${rowIdx}-${colIdx}`}
            className={cn(
              "zen-bg-ripple-cell relative border opacity-40 transition-opacity duration-150 will-change-transform hover:opacity-85",
              clickedCell && "zen-bg-cell-ripple",
              !interactive && "pointer-events-none",
            )}
            style={cellStyle}
          />
        );
      })}
    </div>
  );
}

export default BackgroundRippleEffect;
