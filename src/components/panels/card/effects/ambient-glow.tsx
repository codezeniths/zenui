"use client";

import type * as React from "react";
import { useEffect, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export type AmbientGlowPreset =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "diagonal"
  | "diagonal-reverse"
  | "podium";

export type AmbientGlowIntensity = "whisper" | "subtle" | "soft" | "vivid";
export type AmbientGlowSize = "sm" | "md" | "lg";

export type AmbientGlowSpotPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
  | "top-center"
  | "bottom-center"
  | "center";

export interface AmbientGlowSpot {
  position: AmbientGlowSpotPosition;
  color?: CardEffectColor | undefined;
  secondaryColor?: CardEffectColor | undefined;
  size?: AmbientGlowSize | undefined;
  opacity?: number | undefined;
  hoverOpacity?: number | undefined;
  shape?: "orb" | "cone" | undefined;
}

const INTENSITY_OPACITY_MAP: Record<
  AmbientGlowIntensity,
  { rest: number; hover: number; secondaryScale: number }
> = {
  whisper: { rest: 0.08, hover: 0.14, secondaryScale: 0.55 },
  subtle: { rest: 0.12, hover: 0.2, secondaryScale: 0.55 },
  soft: { rest: 0.18, hover: 0.28, secondaryScale: 0.6 },
  vivid: { rest: 0.26, hover: 0.38, secondaryScale: 0.65 },
};

const ORB_SIZE_CLASS_MAP: Record<AmbientGlowSize, string> = {
  sm: "size-36",
  md: "size-48",
  lg: "size-64",
};

const CONE_SIZE_CLASS_MAP: Record<AmbientGlowSize, string> = {
  sm: "w-72 h-44",
  md: "w-96 h-60",
  lg: "w-120 h-72",
};

const POSITION_CLASS_MAP: Record<AmbientGlowSpotPosition, string> = {
  "top-right": "-right-12 -top-12",
  "top-left": "-left-12 -top-12",
  "bottom-right": "-right-12 -bottom-12",
  "bottom-left": "-left-12 -bottom-12",
  "top-center": "left-1/2 -top-24 -translate-x-1/2",
  "bottom-center": "left-1/2 -bottom-24 -translate-x-1/2",
  center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
};

function buildSpotsFromPreset(
  preset: AmbientGlowPreset,
  tone: CardEffectColor,
  secondaryTone: CardEffectColor | undefined,
  size: AmbientGlowSize,
): AmbientGlowSpot[] {
  const second = secondaryTone ?? tone;

  switch (preset) {
    case "top-left":
    case "top-right":
    case "bottom-left":
    case "bottom-right":
      return [{ position: preset, color: tone, size, shape: "orb" }];

    case "top-center":
      return [
        {
          position: "top-center",
          color: tone,
          secondaryColor: secondaryTone,
          size,
          shape: "cone",
        },
      ];

    case "diagonal":
      return [
        { position: "top-right", color: tone, size, shape: "orb" },
        {
          position: "bottom-left",
          color: second,
          size: size === "lg" ? "md" : "sm",
          shape: "orb",
        },
      ];

    case "diagonal-reverse":
      return [
        { position: "top-left", color: tone, size, shape: "orb" },
        {
          position: "bottom-right",
          color: second,
          size: size === "lg" ? "md" : "sm",
          shape: "orb",
        },
      ];

    case "podium":
      return [
        {
          position: "top-center",
          color: tone,
          secondaryColor: second,
          size: "lg",
          shape: "cone",
        },
        {
          position: "bottom-left",
          color: tone,
          size: size === "sm" ? "sm" : "md",
          shape: "orb",
        },
        {
          position: "bottom-right",
          color: second,
          size: size === "sm" ? "sm" : "md",
          shape: "orb",
        },
      ];
  }
}

export interface AmbientGlowOwnProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  preset?: AmbientGlowPreset | undefined;
  intensity?: AmbientGlowIntensity | undefined;
  size?: AmbientGlowSize | undefined;
  hoverBoost?: boolean | undefined;
  hovered?: boolean | undefined;
  spots?: AmbientGlowSpot[] | undefined;
  className?: string | undefined;
}

export type AmbientGlowProps = AmbientGlowOwnProps &
  Omit<React.ComponentProps<"div">, keyof AmbientGlowOwnProps>;

/**
 * AmbientGlow — Soft blurred color-tint spotlight layer for cards.
 * Drops inside any `<Card>` (`z-behind` inside an isolated card context)
 * or via `<AmbientGlowCard>`.
 */
export function AmbientGlow({
  tone = "primary",
  secondaryTone,
  preset = "top-right",
  intensity = "subtle",
  size = "md",
  hoverBoost = true,
  hovered,
  spots,
  className,
  style,
  ...props
}: AmbientGlowProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [parentHovered, setParentHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hoverBoost || hovered !== undefined) return;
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
  }, [hoverBoost, hovered]);

  const isHovered = hovered ?? (hoverBoost ? parentHovered : false);
  const resolvedSpots =
    spots && spots.length > 0
      ? spots
      : buildSpotsFromPreset(preset, tone, secondaryTone, size);
  const intensityCfg = INTENSITY_OPACITY_MAP[intensity];

  return (
    <div
      ref={layerRef}
      aria-hidden="true"
      className={cn(
        "z-behind pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      style={{ borderRadius: "inherit", ...style }}
      {...props}
    >
      {resolvedSpots.map((spot, idx) => {
        const isPrimarySpot = idx === 0;
        const spotShape = spot.shape ?? "orb";
        const spotSize = spot.size ?? size;
        const scale = isPrimarySpot ? 1 : intensityCfg.secondaryScale;

        const restOpacity =
          spot.opacity ?? Number((intensityCfg.rest * scale).toFixed(3));
        const hoverOpacity =
          spot.hoverOpacity ?? Number((intensityCfg.hover * scale).toFixed(3));

        const primaryColor = resolveCardToneColor(spot.color ?? tone);
        const secondaryColor = spot.secondaryColor
          ? resolveCardToneColor(spot.secondaryColor)
          : undefined;

        const background =
          spotShape === "cone"
            ? secondaryColor
              ? `linear-gradient(to bottom, ${primaryColor}, color-mix(in oklab, ${secondaryColor} 35%, transparent), transparent)`
              : `linear-gradient(to bottom, ${primaryColor}, transparent)`
            : primaryColor;

        return (
          <div
            key={`${spot.position}-${idx}`}
            style={{
              background,
              opacity: hoverBoost && isHovered ? hoverOpacity : restOpacity,
              transition: prefersReducedMotion
                ? "none"
                : "opacity 500ms ease-out",
            }}
            className={cn(
              "pointer-events-none absolute rounded-full blur-3xl",
              spotShape === "cone"
                ? CONE_SIZE_CLASS_MAP[spotSize]
                : ORB_SIZE_CLASS_MAP[spotSize],
              POSITION_CLASS_MAP[spot.position],
            )}
          />
        );
      })}
    </div>
  );
}

export interface AmbientGlowCardProps extends CardProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  glowPreset?: AmbientGlowPreset | undefined;
  intensity?: AmbientGlowIntensity | undefined;
  glowSize?: AmbientGlowSize | undefined;
  hoverBoost?: boolean | undefined;
  spots?: AmbientGlowSpot[] | undefined;
  glowProps?: Partial<AmbientGlowProps> | undefined;
}

/**
 * AmbientGlowCard — Card wrapped with configurable ambient color-tint spotlights.
 */
export function AmbientGlowCard({
  children,
  className,
  tone = "primary",
  secondaryTone,
  glowPreset = "top-right",
  intensity = "subtle",
  glowSize = "md",
  hoverBoost = true,
  spots,
  glowProps,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  onPointerEnter,
  onPointerLeave,
  ...props
}: AmbientGlowCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      asChild={asChild}
      data-effect="ambient-glow"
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
        "relative isolate overflow-hidden",
        hoverBoost && "cursor-pointer",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <AmbientGlow
            tone={tone}
            secondaryTone={secondaryTone}
            preset={glowPreset}
            intensity={intensity}
            size={glowSize}
            hoverBoost={hoverBoost}
            hovered={hovered}
            spots={spots}
            {...glowProps}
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
