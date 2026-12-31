"use client";

import type { ComponentProps, CSSProperties, PointerEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const RIPPLE_GRID_NEUTRALS = ["default", "subtle"] as const;
export type RippleGridNeutral = (typeof RIPPLE_GRID_NEUTRALS)[number];

export const RIPPLE_GRID_VARIANTS = [
  ...RIPPLE_GRID_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type RippleGridVariant = RippleGridNeutral | ColorRole;

export interface BackgroundRippleEffectProps extends ComponentProps<"div"> {
  /** Number of grid cell rows. Auto-computed from container height when omitted. */
  rows?: number;
  /** Number of grid cell columns. Auto-computed from container width when omitted. */
  cols?: number;
  /** Size of each individual cell square in pixels. @defaultValue 56 */
  cellSize?: number;
  /** Shockwave propagation speed multiplier (higher is faster). @defaultValue 1 */
  speed?: number;
  /** Pulse a gentle ripple from center whenever speed changes or on mount. @defaultValue false */
  pulseOnChange?: boolean;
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
    cellBorder: "color-mix(in oklab, var(--control) 44%, transparent)",
    cellFill: "color-mix(in oklab, var(--inset) 38%, transparent)",
    cellShadow: "color-mix(in oklab, var(--primary) 28%, transparent)",
  },
  subtle: {
    cellBorder: "color-mix(in oklab, var(--line) 68%, transparent)",
    cellFill: "color-mix(in oklab, var(--inset) 22%, transparent)",
    cellShadow: "color-mix(in oklab, var(--control) 36%, transparent)",
  },
  primary: {
    cellBorder: "color-mix(in oklab, var(--primary) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--primary) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--primary) 42%, transparent)",
  },
  secondary: {
    cellBorder: "color-mix(in oklab, var(--control) 50%, transparent)",
    cellFill: "color-mix(in oklab, var(--secondary) 28%, transparent)",
    cellShadow: "color-mix(in oklab, var(--foreground-muted) 36%, transparent)",
  },
  success: {
    cellBorder: "color-mix(in oklab, var(--success) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--success) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--success) 42%, transparent)",
  },
  warning: {
    cellBorder: "color-mix(in oklab, var(--warning) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--warning) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--warning) 42%, transparent)",
  },
  info: {
    cellBorder: "color-mix(in oklab, var(--info) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--info) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--info) 42%, transparent)",
  },
  destructive: {
    cellBorder: "color-mix(in oklab, var(--destructive) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--destructive) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--destructive) 42%, transparent)",
  },
  rose: {
    cellBorder: "color-mix(in oklab, var(--rose) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--rose) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--rose) 42%, transparent)",
  },
  orange: {
    cellBorder: "color-mix(in oklab, var(--orange) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--orange) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--orange) 42%, transparent)",
  },
  amber: {
    cellBorder: "color-mix(in oklab, var(--amber) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--amber) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--amber) 42%, transparent)",
  },
  gold: {
    cellBorder: "color-mix(in oklab, var(--gold) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--gold) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--gold) 42%, transparent)",
  },
  olive: {
    cellBorder: "color-mix(in oklab, var(--olive) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--olive) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--olive) 42%, transparent)",
  },
  emerald: {
    cellBorder: "color-mix(in oklab, var(--emerald) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--emerald) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--emerald) 42%, transparent)",
  },
  teal: {
    cellBorder: "color-mix(in oklab, var(--teal) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--teal) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--teal) 42%, transparent)",
  },
  cyan: {
    cellBorder: "color-mix(in oklab, var(--cyan) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--cyan) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--cyan) 42%, transparent)",
  },
  indigo: {
    cellBorder: "color-mix(in oklab, var(--indigo) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--indigo) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--indigo) 42%, transparent)",
  },
  violet: {
    cellBorder: "color-mix(in oklab, var(--violet) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--violet) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--violet) 42%, transparent)",
  },
  fuchsia: {
    cellBorder: "color-mix(in oklab, var(--fuchsia) 45%, transparent)",
    cellFill: "color-mix(in oklab, var(--fuchsia) 12%, transparent)",
    cellShadow: "color-mix(in oklab, var(--fuchsia) 42%, transparent)",
  },
};

const MASK_STYLE: CSSProperties = {
  maskImage: `${"radial"}-gradient(ellipse 72% 72% at 50% 50%, var(--foreground) 32%, transparent 94%)`,
  WebkitMaskImage: `${"radial"}-gradient(ellipse 72% 72% at 50% 50%, var(--foreground) 32%, transparent 94%)`,
};

/**
 * Interactive grid ripple effect where clicking any cell sends a harmonic
 * shockwave ripple radiating outward across the coordinate matrix without
 * remounting the grid DOM.
 */
export function BackgroundRippleEffect({
  rows,
  cols,
  cellSize = 56,
  speed = 1,
  pulseOnChange = false,
  variant = "default",
  borderColor,
  fillColor,
  className,
  style,
  ref,
  ...props
}: BackgroundRippleEffectProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [clickedCell, setClickedCell] = useState<{
    row: number;
    col: number;
  } | null>(null);
  const [rippleKey, setRippleKey] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const setRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    if (rows !== undefined && cols !== undefined) return;
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.ceil(entry.contentRect.width);
        const nextH = Math.ceil(entry.contentRect.height);
        setSize((prev) =>
          prev.width === nextW && prev.height === nextH
            ? prev
            : { width: nextW, height: nextH },
        );
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [rows, cols]);

  const effectiveCols =
    cols ?? Math.max(8, Math.ceil((size.width || 1280) / cellSize) + 1);
  const effectiveRows =
    rows ?? Math.max(6, Math.ceil((size.height || 720) / cellSize) + 1);

  useEffect(() => {
    if (!pulseOnChange || prefersReducedMotion) return;
    const id = window.requestAnimationFrame(() => {
      setClickedCell({
        row: Math.floor(effectiveRows / 2),
        col: Math.floor(effectiveCols / 2),
      });
      setRippleKey((k) => k + 1);
    });
    return () => window.cancelAnimationFrame(id);
  }, [
    pulseOnChange,
    speed,
    prefersReducedMotion,
    effectiveRows,
    effectiveCols,
  ]);

  const colors = VARIANT_COLOR_TOKENS[variant] ?? VARIANT_COLOR_TOKENS.default;
  const resolvedBorderColor = borderColor ?? colors.cellBorder;
  const resolvedFillColor = fillColor ?? colors.cellFill;

  const containerStyle = {
    "--cell-shadow-color": colors.cellShadow,
    ...style,
  } as CSSProperties;

  return (
    <div
      ref={setRef}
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
        <DivGrid
          className="opacity-90"
          rows={effectiveRows}
          cols={effectiveCols}
          cellSize={cellSize}
          speed={Math.max(0.2, speed)}
          borderColor={resolvedBorderColor}
          fillColor={resolvedFillColor}
          clickedCell={prefersReducedMotion ? null : clickedCell}
          rippleKey={rippleKey}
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
  speed: number;
  borderColor: string;
  fillColor: string;
  clickedCell: { row: number; col: number } | null;
  rippleKey: number;
  onCellClick?: ((row: number, col: number) => void) | undefined;
  interactive?: boolean;
}

type CellStyle = CSSProperties & {
  ["--zen-bg-ripple-delay"]?: string;
  ["--zen-bg-ripple-duration"]?: string;
};

function DivGrid({
  className,
  rows,
  cols,
  cellSize,
  speed,
  borderColor,
  fillColor,
  clickedCell,
  rippleKey,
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

  const rippleClass =
    rippleKey % 2 === 0 ? "zen-bg-cell-ripple-a" : "zen-bg-cell-ripple-b";

  return (
    <div
      ref={gridRef}
      className={cn("z-surface relative shrink-0", className)}
      style={gridStyle}
      onPointerDown={interactive ? handlePointerDown : undefined}
    >
      {cells.map((idx) => {
        const rowIdx = Math.floor(idx / cols);
        const colIdx = idx % cols;
        const distance = clickedCell
          ? Math.hypot(clickedCell.row - rowIdx, clickedCell.col - colIdx)
          : 0;
        const delay = clickedCell ? Math.max(0, (distance * 55) / speed) : 0;
        const duration = (220 + distance * 75) / speed;

        const cellStyle: CellStyle = {
          backgroundColor: fillColor,
          borderColor,
          ...(clickedCell
            ? {
                "--zen-bg-ripple-delay": `${Math.round(delay)}ms`,
                "--zen-bg-ripple-duration": `${Math.round(duration)}ms`,
              }
            : {}),
        };

        return (
          <div
            key={idx}
            data-cell={`${rowIdx}-${colIdx}`}
            className={cn(
              "zen-bg-ripple-cell relative border opacity-45 transition-opacity duration-150 hover:opacity-90",
              clickedCell && "will-change-transform",
              clickedCell && rippleClass,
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
