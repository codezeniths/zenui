"use client";

import type * as React from "react";
import {
  motion,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useRef } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
  toneAlpha,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface Interactive3DLayerData {
  ref?: React.RefObject<HTMLDivElement | null> | undefined;
  rotateX?: MotionValue<string> | undefined;
  rotateY?: MotionValue<string> | undefined;
  glareX?: MotionValue<number> | undefined;
  glareY?: MotionValue<number> | undefined;
  opacityTransform?: MotionValue<number> | undefined;
  glareColor?: string | undefined;
  handleMouseMove?:
    ((event: React.MouseEvent<HTMLDivElement>) => void) | undefined;
  handleMouseLeave?: (() => void) | undefined;
}

export interface Interactive3DWrapperLayerProps {
  children: React.ReactNode;
  className?: string | undefined;
  tone?: CardEffectColor | undefined;
  data: Interactive3DLayerData;
  handlers?:
    | {
        onMouseMove?:
          ((event: React.MouseEvent<HTMLDivElement>) => void) | undefined;
        onMouseEnter?:
          ((event: React.MouseEvent<HTMLDivElement>) => void) | undefined;
        onMouseLeave?:
          ((event: React.MouseEvent<HTMLDivElement>) => void) | undefined;
      }
    | undefined;
}

/**
 * Interactive3DWrapperLayer — Preserve-3D tilt layer with a soft radial specular reflection.
 */
export function Interactive3DWrapperLayer({
  children,
  className,
  tone = "primary",
  data,
  handlers = {},
}: Interactive3DWrapperLayerProps) {
  const prefersReducedMotion = useReducedMotion();
  const toneVar = resolveCardToneColor(tone, "var(--primary)");
  const {
    ref,
    rotateX,
    rotateY,
    glareX,
    glareY,
    opacityTransform,
    glareColor = toneAlpha(toneVar, 38),
    handleMouseMove,
    handleMouseLeave,
  } = data;

  const fallbackX = useMotionValue(50);
  const fallbackY = useMotionValue(50);
  const resolvedX = glareX ?? fallbackX;
  const resolvedY = glareY ?? fallbackY;
  const defaultGlareBg = useMotionTemplate`radial-gradient(420px circle at ${resolvedX}% ${resolvedY}%, ${glareColor} 0%, ${toneAlpha(toneVar, 16)} 38%, transparent 78%)`;

  return (
    <motion.div
      ref={ref}
      className={cn(
        "zen-card-preserve-3d relative size-full shrink-0",
        className,
      )}
      style={{
        borderRadius: "inherit",
        rotateX: prefersReducedMotion ? 0 : (rotateX ?? 0),
        rotateY: prefersReducedMotion ? 0 : (rotateY ?? 0),
        transition: "none",
        willChange: "transform",
      }}
      onMouseMove={(event: React.MouseEvent<HTMLDivElement>) => {
        handleMouseMove?.(event);
        handlers.onMouseMove?.(event);
      }}
      onMouseLeave={(event: React.MouseEvent<HTMLDivElement>) => {
        handleMouseLeave?.();
        handlers.onMouseLeave?.(event);
      }}
      onMouseEnter={handlers.onMouseEnter}
    >
      {children}
      <motion.div
        aria-hidden="true"
        className="z-decor pointer-events-none absolute inset-0 mix-blend-normal dark:mix-blend-screen"
        style={{
          borderRadius: "inherit",
          background: defaultGlareBg,
          opacity: prefersReducedMotion ? 0 : opacityTransform,
        }}
      />
    </motion.div>
  );
}

export interface Interactive3DCardOwnProps {
  children?: React.ReactNode;
  className?: string | undefined;
  /** Semantic or categorical tone for the specular sheen. @defaultValue "indigo" */
  tone?: CardEffectColor | undefined;
  /** Max degrees of angular rotation tilt. @defaultValue 15 */
  rotateDepth?: number | undefined;
  /** Soft circular reflection glare maximum opacity on hover. @defaultValue 0.16 */
  glareOpacity?: number | undefined;
  /** Specular reflection glow color override. */
  glareColor?: string | undefined;
}

export type Interactive3DCardProps = Interactive3DCardOwnProps &
  Omit<CardProps, keyof Interactive3DCardOwnProps>;

/**
 * Interactive3DCard — Decoupled static-stage 3D interactive tilt card wrapping `Card`.
 */
export function Interactive3DCard({
  children,
  className,
  tone = "indigo",
  rotateDepth = 15,
  glareOpacity = 0.16,
  glareColor,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  ...props
}: Interactive3DCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const isHovered = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 25 });
  const springY = useSpring(y, { stiffness: 260, damping: 25 });
  const springHover = useSpring(isHovered, { stiffness: 220, damping: 28 });

  const rotateX = useTransform(
    springY,
    [-0.5, 0.5],
    [`${rotateDepth}deg`, `-${rotateDepth}deg`],
  );
  const rotateY = useTransform(
    springX,
    [-0.5, 0.5],
    [`-${rotateDepth}deg`, `${rotateDepth}deg`],
  );
  const glareX = useTransform(springX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(springY, [-0.5, 0.5], [15, 85]);
  const opacityTransform = useTransform(springHover, [0, 1], [0, glareOpacity]);

  const toneVar = resolveCardToneColor(tone, "var(--indigo)");
  const resolvedGlare = glareColor ?? toneAlpha(toneVar, 42);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${glareX}% ${glareY}%, ${resolvedGlare} 0%, ${toneAlpha(toneVar, 16)} 38%, transparent 78%)`;

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (prefersReducedMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const width = rect.width || 1;
      const height = rect.height || 1;
      x.set((event.clientX - rect.left) / width - 0.5);
      y.set((event.clientY - rect.top) / height - 0.5);
    },
    [prefersReducedMotion, x, y],
  );

  const handleMouseLeave = useCallback(() => {
    isHovered.set(0);
    x.set(0);
    y.set(0);
  }, [x, y, isHovered]);

  const handleMouseEnter = useCallback(() => {
    isHovered.set(1);
  }, [isHovered]);

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="zen-card-perspective-1000 zen-card-preserve-3d inline-block w-full cursor-pointer select-none"
    >
      <motion.div
        className="zen-card-preserve-3d relative size-full"
        style={{
          borderRadius: "inherit",
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transition: "none",
          willChange: "transform",
        }}
      >
        <Card
          asChild={asChild}
          data-effect="interactive-3d-card"
          variant={variant}
          size={size}
          radius={radius}
          className={cn(
            "pointer-events-none relative overflow-hidden transition-none",
            className,
          )}
          style={{ transition: "none" }}
          {...props}
        >
          {asChild ? (
            children
          ) : (
            <>
              <div
                className="z-raised pointer-events-auto relative flex size-full flex-col"
                style={{ gap: "inherit" }}
              >
                {children}
              </div>
              <motion.div
                aria-hidden="true"
                className="z-decor pointer-events-none absolute inset-0 mix-blend-normal dark:mix-blend-screen"
                style={{
                  borderRadius: "inherit",
                  background: glareBackground,
                  opacity: prefersReducedMotion ? 0 : opacityTransform,
                }}
              />
            </>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
