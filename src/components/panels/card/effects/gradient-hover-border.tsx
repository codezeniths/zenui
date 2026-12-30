"use client";

import type * as React from "react";
import {
  motion,
  type MotionStyle,
  type MotionValue,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
} from "./_shared/tone-utils";
import { buildBorderExcludeMask } from "./_shared/mask-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

const BORDER_EXCLUDE_MASK = buildBorderExcludeMask();

export type GradientHoverBorderSpeed = "slow" | "balanced" | "fast";

const SPRING_BY_SPEED: Record<
  GradientHoverBorderSpeed,
  { stiffness: number; damping: number; mass: number }
> = {
  slow: { stiffness: 75, damping: 20, mass: 1.1 },
  balanced: { stiffness: 180, damping: 24, mass: 0.6 },
  fast: { stiffness: 480, damping: 32, mass: 0.2 },
};

export interface UseGradientHoverBorderOptions {
  gradientColor?: CardEffectColor | undefined;
  gradientFrom?: CardEffectColor | undefined;
  gradientTo?: CardEffectColor | undefined;
  gradientSize?: number | undefined;
  gradientOpacity?: number | undefined;
  /** Tracking speed preset for the border spotlight. @defaultValue "balanced" */
  speed?: GradientHoverBorderSpeed | undefined;
  containerRef?: React.RefObject<HTMLElement | null> | undefined;
  overlayRef?: React.RefObject<HTMLDivElement | null> | undefined;
  /** Disable native parent listeners when the host already wires React pointer props. @defaultValue true */
  bindParentListeners?: boolean | undefined;
}

export interface GradientHoverBorderData {
  overlayRef: React.RefObject<HTMLDivElement | null>;
  containerRef: React.RefObject<HTMLElement | null>;
  background: MotionValue<string>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  isHovered: boolean;
  opacity: number;
  handlePointerMove: (
    event: React.PointerEvent<HTMLElement> | PointerEvent,
  ) => void;
  handlePointerEnter: (
    event?: React.PointerEvent<HTMLElement> | PointerEvent,
  ) => void;
  handlePointerLeave: () => void;
}

function resolveTargetElement(
  containerRef: React.RefObject<HTMLElement | null>,
  overlayRef: React.RefObject<HTMLDivElement | null>,
  fallback?: EventTarget | null,
): HTMLElement | null {
  return (
    containerRef.current ??
    overlayRef.current?.parentElement ??
    (fallback as HTMLElement | null)
  );
}

/**
 * Tracks pointer coordinates with motion values for a cursor-following border highlight.
 */
export function useGradientHoverBorder({
  gradientColor = "primary",
  gradientFrom,
  gradientTo,
  gradientSize = 160,
  gradientOpacity = 0.55,
  speed = "balanced",
  containerRef: externalContainerRef,
  overlayRef: externalOverlayRef,
  bindParentListeners = true,
}: UseGradientHoverBorderOptions = {}): GradientHoverBorderData {
  const internalContainerRef = useRef<HTMLElement | null>(null);
  const internalOverlayRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const containerRef = externalContainerRef ?? internalContainerRef;
  const overlayRef = externalOverlayRef ?? internalOverlayRef;

  const mouseX = useMotionValue(-gradientSize * 2);
  const mouseY = useMotionValue(-gradientSize * 2);
  const springConfig = SPRING_BY_SPEED[speed] ?? SPRING_BY_SPEED.balanced;
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);
  const activeX = prefersReducedMotion ? mouseX : smoothX;
  const activeY = prefersReducedMotion ? mouseY : smoothY;
  const [isHovered, setIsHovered] = useState(false);

  const resolvedColor = resolveCardToneColor(gradientColor, "var(--primary)");
  const resolvedFrom = gradientFrom
    ? resolveCardToneColor(gradientFrom)
    : undefined;
  const resolvedTo = gradientTo ? resolveCardToneColor(gradientTo) : undefined;

  const background = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${activeX}px ${activeY}px, ${
    resolvedFrom && resolvedTo
      ? `${resolvedFrom}, ${resolvedTo}`
      : resolvedColor
  }, transparent 78%)`;

  const updatePointerCoords = useCallback(
    (event: React.PointerEvent<HTMLElement> | PointerEvent) => {
      const target = resolveTargetElement(
        containerRef,
        overlayRef,
        event.currentTarget,
      );
      if (!target) return;

      const rect = target.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [containerRef, overlayRef, mouseX, mouseY],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement> | PointerEvent) => {
      updatePointerCoords(event);
      setIsHovered(true);
    },
    [updatePointerCoords],
  );

  const handlePointerEnter = useCallback(
    (event?: React.PointerEvent<HTMLElement> | PointerEvent) => {
      if (event) updatePointerCoords(event);
      setIsHovered(true);
    },
    [updatePointerCoords],
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
  }, []);

  useEffect(() => {
    if (!bindParentListeners) return;
    const target = containerRef.current ?? overlayRef.current?.parentElement;
    if (!target) return;

    const onPointerMove = (event: PointerEvent) => handlePointerMove(event);
    const onPointerEnter = (event: PointerEvent) => handlePointerEnter(event);
    const onPointerLeave = () => handlePointerLeave();

    target.addEventListener("pointermove", onPointerMove);
    target.addEventListener("pointerenter", onPointerEnter);
    target.addEventListener("pointerleave", onPointerLeave);

    return () => {
      target.removeEventListener("pointermove", onPointerMove);
      target.removeEventListener("pointerenter", onPointerEnter);
      target.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [
    bindParentListeners,
    containerRef,
    overlayRef,
    handlePointerMove,
    handlePointerEnter,
    handlePointerLeave,
  ]);

  useEffect(() => {
    const handleGlobalPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) handlePointerLeave();
    };
    const handleBlur = () => handlePointerLeave();
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") handlePointerLeave();
    };

    window.addEventListener("pointerout", handleGlobalPointerOut);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointerout", handleGlobalPointerOut);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [handlePointerLeave]);

  return {
    overlayRef,
    containerRef,
    background,
    mouseX,
    mouseY,
    isHovered,
    opacity: isHovered ? gradientOpacity : 0,
    handlePointerMove,
    handlePointerEnter,
    handlePointerLeave,
  };
}

export const useGradientHoverBorderEffect = useGradientHoverBorder;

export interface GradientHoverBorderLayerData {
  overlayRef?: React.RefObject<HTMLDivElement | null> | undefined;
  containerRef?: React.RefObject<HTMLElement | null> | undefined;
  background?: MotionValue<string> | string | undefined;
  isHovered?: boolean | undefined;
  opacity?: number | undefined;
  handlePointerMove?:
    | ((event: React.PointerEvent<HTMLElement> | PointerEvent) => void)
    | undefined;
  handlePointerEnter?:
    | ((event?: React.PointerEvent<HTMLElement> | PointerEvent) => void)
    | undefined;
  handlePointerLeave?: (() => void) | undefined;
}

export interface GradientHoverBorderOwnProps {
  data?: GradientHoverBorderLayerData | undefined;
  overlayRef?: React.RefObject<HTMLDivElement | null> | undefined;
  background?: MotionValue<string> | string | undefined;
  gradientColor?: CardEffectColor | undefined;
  gradientFrom?: CardEffectColor | undefined;
  gradientTo?: CardEffectColor | undefined;
  gradientSize?: number | undefined;
  gradientOpacity?: number | undefined;
  speed?: GradientHoverBorderSpeed | undefined;
  borderWidth?: number | undefined;
  className?: string | undefined;
  style?: React.CSSProperties | undefined;
}

export type GradientHoverBorderProps = GradientHoverBorderOwnProps &
  Omit<
    React.ComponentProps<typeof motion.div>,
    keyof GradientHoverBorderOwnProps
  >;

/**
 * GradientHoverBorder — Cursor-following masked perimeter hairline overlay.
 */
export function GradientHoverBorder({
  data,
  overlayRef,
  background,
  gradientColor = "primary",
  gradientFrom,
  gradientTo,
  gradientSize = 160,
  gradientOpacity = 0.55,
  speed = "balanced",
  borderWidth = 1.25,
  className,
  style,
  ...props
}: GradientHoverBorderProps) {
  const prefersReducedMotion = useReducedMotion();
  const hookData = useGradientHoverBorder({
    gradientColor,
    gradientFrom,
    gradientTo,
    gradientSize,
    gradientOpacity,
    speed,
    bindParentListeners: !data,
  });

  const resolvedOverlayRef =
    data?.overlayRef ?? overlayRef ?? hookData.overlayRef;
  const resolvedBackground =
    data?.background ?? background ?? hookData.background;
  const isHovered = data?.isHovered ?? hookData.isHovered;

  return (
    <motion.div
      ref={resolvedOverlayRef}
      aria-hidden="true"
      className={cn(
        "z-decor zen-gradient-hover-border pointer-events-none absolute inset-0",
        className,
      )}
      style={
        {
          borderRadius: "inherit",
          background: resolvedBackground,
          opacity: isHovered ? gradientOpacity : 0,
          transition: prefersReducedMotion ? "none" : "opacity 300ms ease-out",
          "--border-width": `${borderWidth}px`,
          "--card-border-mask": BORDER_EXCLUDE_MASK,
          ...style,
        } as MotionStyle
      }
      {...props}
    />
  );
}

export const GradientHoverBorderLayer = GradientHoverBorder;

export interface GradientHoverCardProps extends CardProps {
  tone?: CardEffectColor | undefined;
  gradientColor?: CardEffectColor | undefined;
  gradientFrom?: CardEffectColor | undefined;
  gradientTo?: CardEffectColor | undefined;
  gradientSize?: number | undefined;
  gradientOpacity?: number | undefined;
  speed?: GradientHoverBorderSpeed | undefined;
  borderWidth?: number | undefined;
  restingBorderColor?: string | undefined;
  borderProps?: Partial<GradientHoverBorderProps> | undefined;
}

/**
 * GradientHoverCard — Card wrapped with a cursor-tracking gradient perimeter highlight.
 */
export function GradientHoverCard({
  children,
  className,
  tone = "primary",
  gradientColor,
  gradientFrom,
  gradientTo,
  gradientSize = 160,
  gradientOpacity = 0.55,
  speed = "balanced",
  borderWidth = 1.25,
  restingBorderColor,
  borderProps,
  variant = "default",
  size = "default",
  radius = "default",
  asChild = false,
  style,
  ref,
  onPointerMove,
  onPointerEnter,
  onPointerLeave,
  ...props
}: GradientHoverCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const resolvedColor = gradientColor ?? tone;
  const hoverData = useGradientHoverBorder({
    containerRef: cardRef,
    gradientColor: resolvedColor,
    gradientFrom,
    gradientTo,
    gradientSize,
    gradientOpacity,
    speed,
    bindParentListeners: false,
  });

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
      data-effect="gradient-hover-border"
      variant={variant}
      size={size}
      radius={radius}
      onPointerMove={(event) => {
        hoverData.handlePointerMove(event);
        onPointerMove?.(event);
      }}
      onPointerEnter={(event) => {
        hoverData.handlePointerEnter(event);
        onPointerEnter?.(event);
      }}
      onPointerLeave={(event) => {
        hoverData.handlePointerLeave();
        onPointerLeave?.(event);
      }}
      style={
        restingBorderColor
          ? { borderColor: restingBorderColor, ...style }
          : style
      }
      className={cn(
        "group/card relative cursor-pointer overflow-hidden transition-colors duration-300",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <GradientHoverBorder
            data={hoverData}
            gradientColor={resolvedColor}
            gradientFrom={gradientFrom}
            gradientTo={gradientTo}
            gradientSize={gradientSize}
            gradientOpacity={gradientOpacity}
            speed={speed}
            borderWidth={borderWidth}
            {...borderProps}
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

export const GradientHoverBorderCard = GradientHoverCard;
