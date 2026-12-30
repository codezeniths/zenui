"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { SVGProps } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export const DOT_PATTERN_NEUTRALS = ["default", "subtle", "muted"] as const;
export type DotPatternNeutral = (typeof DOT_PATTERN_NEUTRALS)[number];

export const DOT_PATTERN_VARIANTS = [
  ...DOT_PATTERN_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type DotPatternVariant = DotPatternNeutral | ColorRole;

const DOT_VARIANT_CLASSES: Record<DotPatternVariant, string> = {
  default: "zen-bg-dot-default",
  subtle: "zen-bg-dot-subtle",
  muted: "zen-bg-dot-muted",
  primary: "zen-bg-dot-primary",
  secondary: "zen-bg-dot-secondary",
  success: "zen-bg-dot-success",
  warning: "zen-bg-dot-warning",
  info: "zen-bg-dot-info",
  destructive: "zen-bg-dot-destructive",
  rose: "zen-bg-dot-rose",
  orange: "zen-bg-dot-orange",
  amber: "zen-bg-dot-amber",
  gold: "zen-bg-dot-gold",
  olive: "zen-bg-dot-olive",
  emerald: "zen-bg-dot-emerald",
  teal: "zen-bg-dot-teal",
  cyan: "zen-bg-dot-cyan",
  indigo: "zen-bg-dot-indigo",
  violet: "zen-bg-dot-violet",
  fuchsia: "zen-bg-dot-fuchsia",
};

function pseudoUnit(seed: number): number {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43_758.5453;
  return value - Math.floor(value);
}

export interface DotPatternProps extends SVGProps<SVGSVGElement> {
  /** The horizontal spacing between dots. @defaultValue 24 */
  width?: number;
  /** The vertical spacing between dots. @defaultValue 24 */
  height?: number;
  /** The x-offset of the entire pattern. @defaultValue 0 */
  x?: number;
  /** The y-offset of the entire pattern. @defaultValue 0 */
  y?: number;
  /** The x-offset of individual dots. @defaultValue 1 */
  cx?: number;
  /** The y-offset of individual dots. @defaultValue 1 */
  cy?: number;
  /** The radius of each dot. @defaultValue 1.25 */
  cr?: number;
  /** Semantic color variant for dots and ambient glow. @defaultValue "default" */
  variant?: DotPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  /** Whether dots should have an ambient glowing motion animation. @defaultValue false */
  glow?: boolean;
  className?: string;
}

/**
 * Animated or static SVG dot pattern background.
 * Glow circles follow the selected `variant` color across the full viewport.
 */
export function DotPattern({
  width = 24,
  height = 24,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1.25,
  variant = "default",
  fade = "none",
  glow = false,
  className,
  style,
  ref,
  ...props
}: DotPatternProps) {
  const id = useId();
  const containerRef = useRef<SVGSVGElement | null>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const prefersReducedMotion = useReducedMotion();

  const setRef = (node: SVGSVGElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    if (!glow) return;

    const updateDimensions = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setDimensions((prev) =>
          prev.width === rect.width && prev.height === rect.height
            ? prev
            : { width: rect.width, height: rect.height },
        );
      }
    };

    updateDimensions();
    const element = containerRef.current;
    if (typeof ResizeObserver !== "undefined" && element) {
      const observer = new ResizeObserver(updateDimensions);
      observer.observe(element);
      return () => observer.disconnect();
    }

    window.addEventListener("resize", updateDimensions);
    return () => window.removeEventListener("resize", updateDimensions);
  }, [glow]);

  // Distribute glowing accents evenly across the full container area (no top-row clustering).
  const dots = useMemo(() => {
    if (!glow || dimensions.width <= 0 || dimensions.height <= 0) {
      return [];
    }
    const cols = Math.max(1, Math.ceil(dimensions.width / width));
    const rows = Math.max(1, Math.ceil(dimensions.height / height));
    const totalCells = cols * rows;
    const maxGlowDots = Math.min(totalCells, 260);
    const cyValue = typeof cy === "number" ? cy : 1;
    const cxValue = typeof cx === "number" ? cx : 1;

    return Array.from({ length: maxGlowDots }, (_, index) => {
      const pick = Math.floor(pseudoUnit(index * 7 + 3) * totalCells);
      const col = pick % cols;
      const row = Math.floor(pick / cols);
      return {
        x: col * width + cxValue,
        y: row * height + cyValue,
        delay: pseudoUnit(index + 1) * 3.5,
        duration: pseudoUnit(index + 101) * 2.4 + 1.4,
      };
    });
  }, [cx, cy, dimensions.height, dimensions.width, glow, height, width]);

  const fadeStyle = getPatternFadeStyle(fade);

  return (
    <svg
      ref={setRef}
      aria-hidden="true"
      data-effect="dot-pattern"
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        DOT_VARIANT_CLASSES[variant] ?? DOT_VARIANT_CLASSES.default,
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
          patternContentUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <circle cx={cx} cy={cy} r={cr} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />
      {glow &&
        dots.map((dot, index) =>
          prefersReducedMotion ? (
            <circle
              key={`${dot.x}-${dot.y}-${index}`}
              cx={dot.x}
              cy={dot.y}
              r={cr * 1.6}
              fill="currentColor"
              opacity={0.75}
            />
          ) : (
            <motion.circle
              key={`${dot.x}-${dot.y}-${index}`}
              cx={dot.x}
              cy={dot.y}
              r={cr * 1.6}
              fill="currentColor"
              initial={{ opacity: 0.2 }}
              animate={{ opacity: [0.2, 1, 0.2] }}
              transition={{
                duration: dot.duration,
                repeat: Infinity,
                repeatType: "reverse",
                delay: dot.delay,
                ease: "easeInOut",
              }}
            />
          ),
        )}
    </svg>
  );
}
