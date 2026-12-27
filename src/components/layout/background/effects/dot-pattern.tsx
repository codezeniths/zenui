"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { motion } from "motion/react";
import type { SVGProps } from "react";

import { cn } from "#lib/cn";

import { getPatternFadeStyle, type PatternFade } from "./_shared/fade-mask";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export type DotPatternVariant =
  "default" | "subtle" | "primary" | "secondary" | "muted";

const DOT_VARIANT_CLASSES: Record<DotPatternVariant, string> = {
  default: "zen-bg-dot-default",
  subtle: "zen-bg-dot-subtle",
  primary: "zen-bg-dot-primary",
  secondary: "zen-bg-dot-secondary",
  muted: "zen-bg-dot-muted",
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
  /** Semantic color variant for dots. @defaultValue "default" */
  variant?: DotPatternVariant;
  /** Directional edge or radial fade mask. @defaultValue "none" */
  fade?: PatternFade;
  /** Whether dots should have an ambient glowing motion animation. @defaultValue false */
  glow?: boolean;
  className?: string;
}

/**
 * Animated or static SVG dot pattern background.
 *
 * Expands to fill its container and supports directional and radial edge fades.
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

  const dots = useMemo(() => {
    if (!glow || dimensions.width <= 0 || dimensions.height <= 0) {
      return [];
    }
    const cols = Math.ceil(dimensions.width / width);
    const rows = Math.ceil(dimensions.height / height);
    const total = Math.min(cols * rows, 400);
    const cyValue = typeof cy === "number" ? cy : 1;
    const cxValue = typeof cx === "number" ? cx : 1;
    return Array.from({ length: total }, (_, index) => {
      const col = index % cols;
      const row = Math.floor(index / cols);
      return {
        x: col * width + cxValue,
        y: row * height + cyValue,
        delay: pseudoUnit(index + 1) * 5,
        duration: pseudoUnit(index + 101) * 3 + 2,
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
              r={cr * 1.5}
              fill="currentColor"
              opacity={0.45}
              className="text-primary"
            />
          ) : (
            <motion.circle
              key={`${dot.x}-${dot.y}-${index}`}
              cx={dot.x}
              cy={dot.y}
              r={cr * 1.5}
              fill="currentColor"
              className="text-primary"
              initial={{ opacity: 0.15 }}
              animate={{ opacity: [0.15, 0.95, 0.15] }}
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
