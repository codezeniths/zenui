"use client";

import type * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import { useCallback, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
  toneAlpha,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface CometCardOwnProps {
  children?: React.ReactNode;
  className?: string | undefined;
  /** Semantic or categorical tone for the specular glare. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Max degrees of angular rotation tilt. @defaultValue 17.5 */
  rotateDepth?: number | undefined;
  /** Translation displacement in pixels on X/Y. @defaultValue 20 */
  translateDepth?: number | undefined;
  /** Physical Z-depth lift in pixels when hovered. @defaultValue 45 */
  zDepth?: number | undefined;
  /** Scale factor when hovered. @defaultValue 1.04 */
  scaleOnHover?: number | undefined;
  /** Specular glare maximum opacity. @defaultValue 0.4 */
  glareOpacity?: number | undefined;
  /** Optional glare color override. */
  glareColor?: string | undefined;
  /** Specular glare spread size in percentage. @defaultValue 80 */
  glareSize?: number | undefined;
  /** Depth shadow level. @defaultValue "deep" */
  shadowDepth?: "subtle" | "medium" | "deep" | "none" | undefined;
}

export type CometCardProps = CometCardOwnProps &
  Omit<CardProps, keyof CometCardOwnProps>;

const SHADOW_MAP = {
  none: "none",
  subtle:
    "0 10px 25px -5px color-mix(in oklab, var(--foreground-emphasis) 14%, transparent)",
  medium:
    "0 20px 40px -15px color-mix(in oklab, var(--foreground-emphasis) 18%, transparent), 0 0 20px -5px color-mix(in oklab, var(--foreground-emphasis) 10%, transparent)",
  deep: "0 30px 60px -15px color-mix(in oklab, var(--foreground-emphasis) 24%, transparent), 0 0 30px -5px color-mix(in oklab, var(--foreground-emphasis) 12%, transparent)",
} as const;

/**
 * CometCard — Gyroscopic 3D perspective tilt card with spring-driven specular glare.
 */
export function CometCard({
  children,
  className,
  tone = "primary",
  rotateDepth = 17.5,
  translateDepth = 20,
  zDepth = 45,
  scaleOnHover = 1.04,
  glareOpacity = 0.4,
  glareColor,
  glareSize = 80,
  shadowDepth = "deep",
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  ...props
}: CometCardProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 260, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 260, damping: 25 });

  const rotateX = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    [`-${rotateDepth}deg`, `${rotateDepth}deg`],
  );
  const rotateY = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    [`${rotateDepth}deg`, `-${rotateDepth}deg`],
  );

  const translateX = useTransform(
    mouseXSpring,
    [-0.5, 0.5],
    [`-${translateDepth}px`, `${translateDepth}px`],
  );
  const translateY = useTransform(
    mouseYSpring,
    [-0.5, 0.5],
    [`${translateDepth}px`, `-${translateDepth}px`],
  );

  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], [0, 100]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], [0, 100]);

  const toneVar = resolveCardToneColor(tone, "var(--primary)");
  const resolvedGlare =
    glareColor ?? `color-mix(in oklab, white 52%, ${toneVar})`;
  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, ${resolvedGlare} 0%, ${toneAlpha(toneVar, 36)} 32%, transparent ${glareSize}%)`;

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

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }, [x, y]);

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="zen-card-perspective-distant zen-card-preserve-3d inline-block w-full cursor-pointer"
    >
      <motion.div
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          translateX: prefersReducedMotion ? 0 : translateX,
          translateY: prefersReducedMotion ? 0 : translateY,
        }}
        animate={
          prefersReducedMotion
            ? { scale: 1, z: 0 }
            : {
                scale: isHovered ? scaleOnHover : 1,
                z: isHovered ? zDepth : 0,
              }
        }
        transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
        className="zen-card-preserve-3d relative size-full"
      >
        <Card
          asChild={asChild}
          data-effect="comet-card"
          variant={variant}
          size={size}
          radius={radius}
          style={{ boxShadow: SHADOW_MAP[shadowDepth] }}
          className={cn(
            "relative cursor-pointer overflow-hidden transition-none",
            className,
          )}
          {...props}
        >
          {asChild ? (
            children
          ) : (
            <>
              <div
                className="z-raised relative flex size-full flex-col"
                style={{ gap: "inherit" }}
              >
                {children}
              </div>
              <motion.div
                aria-hidden="true"
                className="z-decor pointer-events-none absolute inset-0 size-full mix-blend-normal transition-opacity duration-300 dark:mix-blend-screen"
                style={{
                  borderRadius: "inherit",
                  background: glareBackground,
                  opacity:
                    isHovered && !prefersReducedMotion ? glareOpacity : 0,
                }}
              />
            </>
          )}
        </Card>
      </motion.div>
    </div>
  );
}
