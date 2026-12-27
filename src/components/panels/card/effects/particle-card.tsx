"use client";

import type * as React from "react";
import { useCallback, useRef } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";
import { DotFieldCanvas } from "../../../_shared/dot-field-canvas";

import {
  type CardEffectColor,
  resolveCardToneVarName,
} from "./_shared/tone-utils";
import { buildRadialGradient } from "./_shared/mask-utils";

export interface ParticleCardOwnProps {
  children?: React.ReactNode;
  className?: string | undefined;
  /** Semantic or categorical tone for the particle dots. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Distance between dots in pixels. @defaultValue 20 */
  spacing?: number | undefined;
  /** Whether pointer swipes and clicks push particle shockwaves. @defaultValue true */
  interactive?: boolean | undefined;
  /** Seed for deterministic halftone pattern. @defaultValue 42 */
  seed?: number | undefined;
  /** Opacity of the particle field layer. @defaultValue 0.6 */
  particleOpacity?: number | undefined;
}

export type ParticleCardProps = ParticleCardOwnProps &
  Omit<CardProps, keyof ParticleCardOwnProps>;

const EDGE_FADE_MASK = buildRadialGradient(
  "ellipse 85% 80% at 50% 50%",
  "var(--foreground) 45%",
  "transparent 100%",
);

/**
 * ParticleCard — Card enhanced with a halftone spring-membrane particle field.
 * Consumes the shared `DotFieldCanvas` runtime helper with zero cross-effect imports.
 */
export function ParticleCard({
  children,
  className,
  tone = "primary",
  spacing = 20,
  interactive = true,
  seed = 42,
  particleOpacity = 0.6,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  ref,
  ...props
}: ParticleCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const colorVarName = resolveCardToneVarName(tone);

  const mergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      cardRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    },
    [ref],
  );

  return (
    <Card
      ref={mergedRef}
      asChild={asChild}
      data-effect="particle-card"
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
          <div
            aria-hidden="true"
            className="z-base pointer-events-none absolute inset-0 overflow-hidden"
            style={{
              borderRadius: "inherit",
              opacity: particleOpacity,
              maskImage: EDGE_FADE_MASK,
              WebkitMaskImage: EDGE_FADE_MASK,
            }}
          >
            <DotFieldCanvas
              spacing={spacing}
              minSpacing={8}
              interactive={interactive}
              seed={seed}
              colorVarName={colorVarName}
              interactionRef={cardRef}
              className="text-foreground"
            />
          </div>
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
