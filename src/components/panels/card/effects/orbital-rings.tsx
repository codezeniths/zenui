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

export type OrbitalRingsPlacement =
  "split-right" | "top-right-cluster" | "bottom-right" | "diagonal";

export type OrbitalRingsSize = "sm" | "md" | "lg";
export type OrbitalRingsIntensity = "whisper" | "subtle" | "soft";

const INTENSITY_ALPHA_MAP: Record<
  OrbitalRingsIntensity,
  { fillStart: number; fillMid: number; border: number }
> = {
  whisper: { fillStart: 12, fillMid: 5, border: 12 },
  subtle: { fillStart: 20, fillMid: 9, border: 18 },
  soft: { fillStart: 28, fillMid: 13, border: 24 },
};

const SIZE_PRESET_MAP: Record<
  OrbitalRingsPlacement,
  Record<
    OrbitalRingsSize,
    {
      ring1Class: string;
      ring1Angle: string;
      ring2Class: string;
      ring2Angle: string;
    }
  >
> = {
  "split-right": {
    sm: {
      ring1Class: "-top-24 -right-16 size-40",
      ring1Angle: "to bottom right",
      ring2Class: "-bottom-44 -right-32 size-64",
      ring2Angle: "to top left",
    },
    md: {
      ring1Class: "-top-36 -right-24 size-56",
      ring1Angle: "to bottom right",
      ring2Class: "-bottom-68 -right-48 size-96",
      ring2Angle: "to top left",
    },
    lg: {
      ring1Class: "-top-40 -right-24 size-64",
      ring1Angle: "to bottom right",
      ring2Class: "-bottom-72 -right-44 size-96",
      ring2Angle: "to top left",
    },
  },
  "top-right-cluster": {
    sm: {
      ring1Class: "-right-20 -top-20 size-36",
      ring1Angle: "to bottom right",
      ring2Class: "-right-6 -top-28 size-36",
      ring2Angle: "to top left",
    },
    md: {
      ring1Class: "-right-24 -top-24 size-44",
      ring1Angle: "to bottom right",
      ring2Class: "-right-8 -top-36 size-44",
      ring2Angle: "to top left",
    },
    lg: {
      ring1Class: "-right-24 -top-24 size-52",
      ring1Angle: "to bottom right",
      ring2Class: "-right-8 -top-40 size-52",
      ring2Angle: "to top left",
    },
  },
  "bottom-right": {
    sm: {
      ring1Class: "-bottom-20 -right-20 size-40",
      ring1Angle: "to top left",
      ring2Class: "-bottom-28 -right-4 size-36",
      ring2Angle: "to top right",
    },
    md: {
      ring1Class: "-bottom-28 -right-24 size-56",
      ring1Angle: "to top left",
      ring2Class: "-bottom-36 -right-4 size-48",
      ring2Angle: "to top right",
    },
    lg: {
      ring1Class: "-bottom-36 -right-28 size-72",
      ring1Angle: "to top left",
      ring2Class: "-bottom-44 -right-6 size-60",
      ring2Angle: "to top right",
    },
  },
  diagonal: {
    sm: {
      ring1Class: "-top-24 -right-20 size-44",
      ring1Angle: "to bottom left",
      ring2Class: "-bottom-28 -left-24 size-48",
      ring2Angle: "to top right",
    },
    md: {
      ring1Class: "-top-32 -right-24 size-56",
      ring1Angle: "to bottom left",
      ring2Class: "-bottom-36 -left-28 size-64",
      ring2Angle: "to top right",
    },
    lg: {
      ring1Class: "-top-36 -right-28 size-68",
      ring1Angle: "to bottom left",
      ring2Class: "-bottom-44 -left-32 size-80",
      ring2Angle: "to top right",
    },
  },
};

export interface OrbitalRingsOwnProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  placement?: OrbitalRingsPlacement | undefined;
  size?: OrbitalRingsSize | undefined;
  intensity?: OrbitalRingsIntensity | undefined;
  bordered?: boolean | undefined;
  hoverScale?: boolean | undefined;
  hovered?: boolean | undefined;
  className?: string | undefined;
}

export type OrbitalRingsProps = OrbitalRingsOwnProps &
  Omit<React.ComponentProps<"div">, keyof OrbitalRingsOwnProps>;

/**
 * OrbitalRings — Decorative translucent gradient corner arcs with optional hairline borders.
 */
export function OrbitalRings({
  tone = "primary",
  secondaryTone,
  placement = "split-right",
  size = "md",
  intensity = "subtle",
  bordered = true,
  hoverScale = true,
  hovered,
  className,
  style,
  ...props
}: OrbitalRingsProps) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [parentHovered, setParentHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!hoverScale || hovered !== undefined) return;
    const parent = layerRef.current?.parentElement;
    if (!parent) return;

    const onEnter = () => setParentHovered(true);
    const onLeave = () => setParentHovered(false);

    parent.addEventListener("pointerenter", onEnter);
    parent.addEventListener("pointerleave", onLeave);

    return () => {
      parent.removeEventListener("pointerenter", onEnter);
      parent.removeEventListener("pointerleave", onLeave);
    };
  }, [hoverScale, hovered]);

  const isHovered = hovered ?? parentHovered;
  const color1 = resolveCardToneColor(tone);
  const color2 = resolveCardToneColor(secondaryTone ?? tone);
  const alphas = INTENSITY_ALPHA_MAP[intensity];
  const geometry = SIZE_PRESET_MAP[placement][size];

  const ring1Bg = `linear-gradient(${geometry.ring1Angle}, ${toneAlpha(color1, alphas.fillStart)} 0%, ${toneAlpha(color2, alphas.fillMid)} 50%, transparent 100%)`;
  const ring2Bg = `linear-gradient(${geometry.ring2Angle}, ${toneAlpha(color2, alphas.fillStart)} 0%, ${toneAlpha(color1, alphas.fillMid)} 50%, transparent 100%)`;

  const ringTransform =
    hoverScale && isHovered && !prefersReducedMotion
      ? "scale(1.06)"
      : "scale(1)";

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
      <div
        style={{
          background: ring1Bg,
          borderColor: bordered ? toneAlpha(color1, alphas.border) : undefined,
          transform: ringTransform,
          transition: prefersReducedMotion
            ? "none"
            : "transform 300ms ease-out",
        }}
        className={cn(
          "pointer-events-none absolute rounded-full",
          bordered && "border",
          geometry.ring1Class,
        )}
      />
      <div
        style={{
          background: ring2Bg,
          borderColor: bordered ? toneAlpha(color2, alphas.border) : undefined,
          transform: ringTransform,
          transition: prefersReducedMotion
            ? "none"
            : "transform 300ms ease-out",
        }}
        className={cn(
          "pointer-events-none absolute rounded-full",
          bordered && "border",
          geometry.ring2Class,
        )}
      />
    </div>
  );
}

export interface OrbitalRingsCardProps extends CardProps {
  tone?: CardEffectColor | undefined;
  secondaryTone?: CardEffectColor | undefined;
  placement?: OrbitalRingsPlacement | undefined;
  ringSize?: OrbitalRingsSize | undefined;
  intensity?: OrbitalRingsIntensity | undefined;
  bordered?: boolean | undefined;
  hoverScale?: boolean | undefined;
  ringsProps?: Partial<OrbitalRingsProps> | undefined;
}

/**
 * OrbitalRingsCard — Card wrapped with decorative orbital gradient arcs.
 */
export function OrbitalRingsCard({
  children,
  className,
  tone = "primary",
  secondaryTone,
  placement = "split-right",
  ringSize = "md",
  intensity = "subtle",
  bordered = true,
  hoverScale = true,
  ringsProps,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  onPointerEnter,
  onPointerLeave,
  ...props
}: OrbitalRingsCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Card
      asChild={asChild}
      data-effect="orbital-rings"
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
      className={cn("relative isolate overflow-hidden", className)}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <OrbitalRings
            tone={tone}
            secondaryTone={secondaryTone}
            placement={placement}
            size={ringSize}
            intensity={intensity}
            bordered={bordered}
            hoverScale={hoverScale}
            hovered={hovered}
            {...ringsProps}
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
