"use client";

import type * as React from "react";
import { useEffect, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
  toneAlpha,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export type GradientWashTrigger = "hover" | "always" | "hover-boost";

export type GradientWashDirection =
  | "right"
  | "left"
  | "bottom"
  | "top"
  | "bottom-right"
  | "bottom-left"
  | "top-right"
  | "top-left"
  | "radial-tr"
  | "radial-tl"
  | "radial-br"
  | "radial-center";

export type GradientWashIntensity = "whisper" | "subtle" | "soft" | "vivid";

const INTENSITY_ALPHA_MAP: Record<
  GradientWashIntensity,
  { primary: number; secondary: number }
> = {
  whisper: { primary: 10, secondary: 5 },
  subtle: { primary: 18, secondary: 9 },
  soft: { primary: 28, secondary: 14 },
  vivid: { primary: 40, secondary: 20 },
};

const RADIAL_ANCHOR_MAP: Partial<Record<GradientWashDirection, string>> = {
  "radial-tr": "100% 0%",
  "radial-tl": "0% 0%",
  "radial-br": "100% 100%",
  "radial-center": "50% 50%",
};

const LINEAR_ANGLE_MAP: Record<
  Exclude<
    GradientWashDirection,
    "radial-tr" | "radial-tl" | "radial-br" | "radial-center"
  >,
  string
> = {
  right: "to right",
  left: "to left",
  bottom: "to bottom",
  top: "to top",
  "bottom-right": "to bottom right",
  "bottom-left": "to bottom left",
  "top-right": "to top right",
  "top-left": "to top left",
};

function buildWashGradient(
  direction: GradientWashDirection,
  primaryColor: string,
  secondaryColor: string | undefined,
  primaryAlpha: number,
  secondaryAlpha: number,
): string {
  const startStop = toneAlpha(primaryColor, primaryAlpha);
  const midStop = secondaryColor
    ? toneAlpha(secondaryColor, secondaryAlpha)
    : undefined;

  const radialAnchor = RADIAL_ANCHOR_MAP[direction];
  if (radialAnchor) {
    return midStop
      ? `radial-gradient(ellipse 85% 80% at ${radialAnchor}, ${startStop} 0%, ${midStop} 45%, transparent 80%)`
      : `radial-gradient(ellipse 85% 80% at ${radialAnchor}, ${startStop} 0%, transparent 78%)`;
  }

  const angle =
    LINEAR_ANGLE_MAP[direction as keyof typeof LINEAR_ANGLE_MAP] ?? "to right";
  return midStop
    ? `linear-gradient(${angle}, ${startStop} 0%, ${midStop} 48%, transparent 100%)`
    : `linear-gradient(${angle}, ${startStop} 0%, ${toneAlpha(primaryColor, primaryAlpha * 0.42)} 42%, transparent 100%)`;
}

export interface GradientWashOwnProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  trigger?: GradientWashTrigger | undefined;
  direction?: GradientWashDirection | undefined;
  intensity?: GradientWashIntensity | undefined;
  hovered?: boolean | undefined;
  className?: string | undefined;
}

export type GradientWashProps = GradientWashOwnProps &
  Omit<React.ComponentProps<"div">, keyof GradientWashOwnProps>;

/**
 * GradientWash — Directional or radial translucent surface wash with hover reveal.
 * Uses OKLab `color-mix` against semantic tokens so tints adapt cleanly in both modes.
 */
export function GradientWash({
  tone = "primary",
  secondaryTone,
  trigger = "hover",
  direction = "right",
  intensity = "subtle",
  hovered,
  className,
  style,
  ...props
}: GradientWashProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [parentHovered, setParentHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (trigger === "always" || hovered !== undefined) return;
    const parent = layerRef.current?.parentElement;
    if (!parent) return;

    const onEnter = () => setParentHovered(true);
    const onLeave = () => setParentHovered(false);

    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);

    return () => {
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
      setParentHovered(false);
    };
  }, [trigger, hovered]);

  const isHovered = hovered ?? (trigger === "always" ? false : parentHovered);
  const primaryColor = resolveCardToneColor(tone);
  const secondaryColor = secondaryTone
    ? resolveCardToneColor(secondaryTone)
    : undefined;
  const alphas = INTENSITY_ALPHA_MAP[intensity];

  const background = buildWashGradient(
    direction,
    primaryColor,
    secondaryColor,
    alphas.primary,
    alphas.secondary,
  );

  const opacity =
    trigger === "always"
      ? 1
      : trigger === "hover-boost"
        ? isHovered
          ? 1
          : 0.55
        : isHovered
          ? 1
          : 0;

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      style={{
        background,
        borderRadius: "inherit",
        opacity,
        transition: prefersReducedMotion ? "none" : "opacity 300ms ease-out",
        ...style,
      }}
      className={cn("z-behind pointer-events-none absolute inset-0", className)}
      {...props}
    />
  );
}

export interface GradientWashCardProps extends CardProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  trigger?: GradientWashTrigger | undefined;
  direction?: GradientWashDirection | undefined;
  intensity?: GradientWashIntensity | undefined;
  washProps?: Partial<GradientWashProps> | undefined;
}

/**
 * GradientWashCard — Card wrapped with a directional surface wash or hover tint.
 */
export function GradientWashCard({
  children,
  className,
  tone = "primary",
  secondaryTone,
  trigger = "hover",
  direction = "right",
  intensity = "subtle",
  washProps,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  onPointerEnter,
  onPointerLeave,
  ...props
}: GradientWashCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      asChild={asChild}
      data-effect="gradient-wash"
      variant={variant}
      size={size}
      radius={radius}
      onPointerEnter={(event) => {
        setHovered(true);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        setHovered(false);
        onPointerLeave?.(event);
      }}
      className={cn(
        "relative isolate overflow-hidden transition-colors duration-300",
        trigger !== "always" && "cursor-pointer",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <GradientWash
            tone={tone}
            secondaryTone={secondaryTone}
            trigger={trigger}
            direction={direction}
            intensity={intensity}
            hovered={hovered}
            {...washProps}
          />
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
