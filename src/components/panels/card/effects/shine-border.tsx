"use client";

import type * as React from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  buildBorderExcludeMask,
  buildRadialGradient,
} from "./_shared/mask-utils";
import {
  type CardEffectColor,
  resolveCardToneColor,
} from "./_shared/tone-utils";

export interface ShineBorderProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Semantic or categorical tone for the primary beam color. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Width of the border in pixels. @defaultValue 1.5 */
  borderWidth?: number | undefined;
  /** Duration of the CSS animation loop in seconds. @defaultValue 14 */
  duration?: number | undefined;
  /** Color or array of colors/tones for the radiant border gradient. */
  shineColor?: CardEffectColor | CardEffectColor[] | undefined;
  /** Background size spread in percentage. @defaultValue 350 */
  backgroundSizePercent?: number | undefined;
}

const BORDER_EXCLUDE_MASK = buildBorderExcludeMask();

/**
 * ShineBorder — Animated CSS-keyframe rotating radial gradient border effect.
 * Uses `.shine-border` and `.animate-shine` from `card.css` with dual masked
 * exclusion and automatic `prefers-reduced-motion` suppression.
 */
export function ShineBorder({
  tone = "primary",
  borderWidth = 1.5,
  duration = 14,
  shineColor,
  backgroundSizePercent = 350,
  className,
  style,
  ...props
}: ShineBorderProps) {
  const resolvedColors = Array.isArray(shineColor)
    ? shineColor.map((color) => resolveCardToneColor(color))
    : shineColor
      ? [resolveCardToneColor(shineColor)]
      : [
          resolveCardToneColor(tone),
          resolveCardToneColor("secondary"),
          resolveCardToneColor("indigo"),
        ];

  const colorString = resolvedColors.join(", ");

  return (
    <div
      key={duration}
      aria-hidden="true"
      style={
        {
          borderRadius: "inherit",
          "--border-width": `${borderWidth}px`,
          "--duration": `${duration}s`,
          "--shine-bg-size": `${backgroundSizePercent}% ${backgroundSizePercent}%`,
          "--card-border-mask": BORDER_EXCLUDE_MASK,
          backgroundImage: buildRadialGradient(
            "ellipse at center",
            "transparent 20%",
            `${colorString} 40%`,
            "transparent 60%",
          ),
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "z-decor zen-shine-border zen-animate-shine pointer-events-none absolute inset-0 size-full",
        className,
      )}
      {...props}
    />
  );
}

export interface ShineBorderCardProps extends CardProps {
  /** Semantic or categorical tone for the shine border. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Configuration props forwarded to the `ShineBorder` layer. */
  shineProps?: ShineBorderProps | undefined;
  /** Direct color configuration override for the shine border. */
  shineColor?: CardEffectColor | CardEffectColor[] | undefined;
  /** Direct duration override in seconds. */
  duration?: number | undefined;
  /** Direct border width override in pixels. */
  borderWidth?: number | undefined;
}

/**
 * ShineBorderCard — Card wrapped with an animated CSS radiant shine border.
 */
export function ShineBorderCard({
  children,
  className,
  tone = "primary",
  shineProps,
  shineColor,
  duration,
  borderWidth,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  ...props
}: ShineBorderCardProps) {
  const resolvedShineProps: ShineBorderProps = {
    tone,
    ...shineProps,
    ...(shineColor !== undefined ? { shineColor } : {}),
    ...(duration !== undefined ? { duration } : {}),
    ...(borderWidth !== undefined ? { borderWidth } : {}),
  };

  return (
    <Card
      asChild={asChild}
      data-effect="shine-border"
      variant={variant}
      size={size}
      radius={radius}
      className={cn("relative cursor-pointer overflow-hidden", className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <ShineBorder {...resolvedShineProps} />
          <div
            className="z-raised relative flex size-full flex-col"
            style={{ gap: "inherit" }}
          >
            {children}
          </div>
        </>
      )}
    </Card>
  );
}
