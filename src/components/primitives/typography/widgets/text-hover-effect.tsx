"use client";

import type * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import { Typography, type TypographyOwnProps } from "../typography";
import { cn } from "#lib/cn";

export const TEXT_HOVER_EFFECT_PRESETS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
] as const;

export type TextHoverEffectPreset = (typeof TEXT_HOVER_EFFECT_PRESETS)[number];

const PRESET_COLORS: Record<TextHoverEffectPreset, readonly string[]> = {
  primary: [
    "var(--amber)",
    "var(--destructive)",
    "var(--info)",
    "var(--primary)",
    "var(--secondary-ink)",
  ],
  secondary: [
    "var(--secondary-ink)",
    "var(--primary)",
    "var(--cyan)",
    "var(--indigo)",
    "var(--violet)",
  ],
  success: [
    "var(--success)",
    "var(--emerald)",
    "var(--teal)",
    "var(--olive)",
    "var(--cyan)",
  ],
  warning: [
    "var(--warning)",
    "var(--amber)",
    "var(--gold)",
    "var(--orange)",
    "var(--rose)",
  ],
  info: [
    "var(--info)",
    "var(--cyan)",
    "var(--teal)",
    "var(--indigo)",
    "var(--primary)",
  ],
  destructive: [
    "var(--destructive)",
    "var(--rose)",
    "var(--orange)",
    "var(--amber)",
    "var(--fuchsia)",
  ],
  rose: [
    "var(--rose)",
    "var(--fuchsia)",
    "var(--orange)",
    "var(--violet)",
    "var(--destructive)",
  ],
  orange: [
    "var(--orange)",
    "var(--amber)",
    "var(--gold)",
    "var(--rose)",
    "var(--warning)",
  ],
  amber: [
    "var(--amber)",
    "var(--gold)",
    "var(--warning)",
    "var(--orange)",
    "var(--olive)",
  ],
  gold: [
    "var(--gold)",
    "var(--amber)",
    "var(--olive)",
    "var(--orange)",
    "var(--warning)",
  ],
  olive: [
    "var(--olive)",
    "var(--emerald)",
    "var(--gold)",
    "var(--teal)",
    "var(--success)",
  ],
  emerald: [
    "var(--emerald)",
    "var(--teal)",
    "var(--success)",
    "var(--cyan)",
    "var(--olive)",
  ],
  teal: [
    "var(--teal)",
    "var(--cyan)",
    "var(--emerald)",
    "var(--info)",
    "var(--success)",
  ],
  cyan: [
    "var(--cyan)",
    "var(--info)",
    "var(--teal)",
    "var(--indigo)",
    "var(--emerald)",
  ],
  indigo: [
    "var(--indigo)",
    "var(--violet)",
    "var(--info)",
    "var(--cyan)",
    "var(--fuchsia)",
  ],
  violet: [
    "var(--violet)",
    "var(--fuchsia)",
    "var(--indigo)",
    "var(--rose)",
    "var(--info)",
  ],
  fuchsia: [
    "var(--fuchsia)",
    "var(--rose)",
    "var(--violet)",
    "var(--indigo)",
    "var(--orange)",
  ],
};

export interface TextHoverEffectProps
  extends
    Omit<TypographyOwnProps, "transform" | "asChild" | "as">,
    Omit<
      React.ComponentProps<"svg">,
      "color" | "children" | "className" | "ref"
    > {
  /**
   * Optional forwarded ref to the root wrapper element.
   */
  ref?: React.Ref<HTMLDivElement> | undefined;
  /**
   * Text to render inside the SVG canvas.
   */
  text: string;
  /**
   * Radial reveal animation transition duration in seconds.
   * @defaultValue 0
   */
  duration?: number | undefined;
  /**
   * Semantic or categorical gradient preset across all 17 palette roles.
   * @defaultValue "primary"
   */
  preset?: TextHoverEffectPreset | undefined;
  /**
   * Custom gradient stops for the hover reveal.
   */
  colors?: readonly string[] | undefined;
  /**
   * Color token for the base outline stroke.
   * @defaultValue "var(--control)"
   */
  strokeColor?: string | undefined;
  /**
   * Text transform casing override.
   */
  textTransform?: TypographyOwnProps["transform"] | undefined;
}

/**
 * Interactive SVG typography widget revealing a cursor-following gradient stroke
 * over outlined display lettering. Honors `prefers-reduced-motion`.
 */
export function TextHoverEffect({
  text,
  duration,
  preset = "primary",
  colors,
  strokeColor = "var(--control)",
  className,
  family = "sans",
  ref,
  variant: _unusedVariant,
  color: _unusedColor,
  align: _unusedAlign,
  italic: _unusedItalic,
  weight: _unusedWeight,
  textTransform: _unusedTextTransform,
  ...props
}: TextHoverEffectProps) {
  void _unusedVariant;
  void _unusedColor;
  void _unusedAlign;
  void _unusedItalic;
  void _unusedWeight;
  void _unusedTextTransform;
  const prefersReducedMotion = useReducedMotion();
  const id = useId();
  const svgRef = useRef<SVGSVGElement>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number } | null>(null);
  const [hovered, setHovered] = useState(false);
  const [maskPosition, setMaskPosition] = useState({ cx: "50%", cy: "50%" });

  const resolvedColors =
    colors && colors.length > 0 ? colors : PRESET_COLORS[preset];

  const fontClass =
    family === "serif"
      ? "font-serif"
      : family === "mono"
        ? "font-mono"
        : "font-sans";

  useEffect(() => {
    if (!svgRef.current || cursor === null) return;
    const svgRect = svgRef.current.getBoundingClientRect();
    if (svgRect.width <= 0 || svgRect.height <= 0) return;
    const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100;
    const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100;
    setMaskPosition({
      cx: `${cxPercentage}%`,
      cy: `${cyPercentage}%`,
    });
  }, [cursor]);

  const gradientId = `${id}-textGradient`;
  const revealMaskId = `${id}-revealMask`;
  const textMaskId = `${id}-textMask`;
  const fallbackColors = PRESET_COLORS.primary;

  return (
    <div
      ref={ref}
      data-slot="text-hover-effect"
      className={cn("relative w-full", className)}
    >
      <Typography as="span" className="sr-only">
        {text}
      </Typography>
      <svg
        ref={svgRef}
        width="100%"
        height="100%"
        viewBox="0 0 300 100"
        xmlns="http://www.w3.org/2000/svg"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        className="select-none"
        aria-hidden="true"
        {...props}
      >
        <defs>
          <linearGradient id={gradientId} gradientUnits="userSpaceOnUse">
            {hovered && (
              <>
                <stop
                  offset="0%"
                  stopColor={resolvedColors[0] ?? fallbackColors[0]}
                />
                <stop
                  offset="25%"
                  stopColor={resolvedColors[1] ?? fallbackColors[1]}
                />
                <stop
                  offset="50%"
                  stopColor={resolvedColors[2] ?? fallbackColors[2]}
                />
                <stop
                  offset="75%"
                  stopColor={resolvedColors[3] ?? fallbackColors[3]}
                />
                <stop
                  offset="100%"
                  stopColor={resolvedColors[4] ?? fallbackColors[4]}
                />
              </>
            )}
          </linearGradient>

          <motion.radialGradient
            id={revealMaskId}
            gradientUnits="userSpaceOnUse"
            r="20%"
            initial={{ cx: "50%", cy: "50%" }}
            animate={maskPosition}
            transition={{
              duration: prefersReducedMotion ? 0 : (duration ?? 0),
              ease: "easeOut",
            }}
          >
            <stop offset="0%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </motion.radialGradient>
          <mask id={textMaskId}>
            <rect
              x="0"
              y="0"
              width="100%"
              height="100%"
              fill={`url(#${revealMaskId})`}
            />
          </mask>
        </defs>
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          strokeWidth="0.3"
          stroke={strokeColor}
          className={cn("fill-transparent text-7xl font-bold", fontClass)}
          style={{ opacity: hovered ? 0.7 : 0 }}
        >
          {text}
        </text>
        <motion.text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          strokeWidth="0.3"
          stroke={strokeColor}
          className={cn("fill-transparent text-7xl font-bold", fontClass)}
          initial={
            prefersReducedMotion
              ? { strokeDashoffset: 0, strokeDasharray: 1000 }
              : { strokeDashoffset: 1000, strokeDasharray: 1000 }
          }
          animate={{
            strokeDashoffset: 0,
            strokeDasharray: 1000,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : {
                  duration: 4,
                  ease: "easeInOut",
                }
          }
        >
          {text}
        </motion.text>
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          stroke={`url(#${gradientId})`}
          strokeWidth="0.3"
          mask={`url(#${textMaskId})`}
          className={cn("fill-transparent text-7xl font-bold", fontClass)}
        >
          {text}
        </text>
      </svg>
    </div>
  );
}
