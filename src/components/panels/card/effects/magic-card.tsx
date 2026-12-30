"use client";

import type * as React from "react";
import {
  motion,
  type MotionStyle,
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
  toneAlpha,
} from "./_shared/tone-utils";
import { buildBorderExcludeMask } from "./_shared/mask-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

const BORDER_EXCLUDE_MASK = buildBorderExcludeMask();

interface MagicCardBaseProps {
  children?: React.ReactNode;
  className?: string | undefined;
  tone?: CardEffectColor | undefined;
  gradientSize?: number | undefined;
  gradientFrom?: CardEffectColor | undefined;
  gradientTo?: CardEffectColor | undefined;
  borderColor?: string | undefined;
}

export interface MagicCardGradientProps extends MagicCardBaseProps {
  mode?: "gradient" | undefined;
  gradientColor?: string | undefined;
  gradientOpacity?: number | undefined;
  glowFrom?: never;
  glowTo?: never;
  glowAngle?: never;
  glowSize?: never;
  glowBlur?: never;
  glowOpacity?: never;
}

export interface MagicCardOrbProps extends MagicCardBaseProps {
  mode: "orb";
  glowFrom?: CardEffectColor | undefined;
  glowTo?: CardEffectColor | undefined;
  glowAngle?: number | undefined;
  glowSize?: number | undefined;
  glowBlur?: number | undefined;
  glowOpacity?: number | undefined;
  gradientColor?: never;
  gradientOpacity?: never;
}

export type MagicCardProps = (MagicCardGradientProps | MagicCardOrbProps) &
  Omit<CardProps, "mode">;

type ResetReason = "enter" | "leave" | "global" | "init";

function isOrbMode(
  props: MagicCardProps,
): props is MagicCardOrbProps & Omit<CardProps, "mode"> {
  return props.mode === "orb";
}

/**
 * MagicCard — Interactive cursor spotlight and kinetic glowing orb card.
 */
export function MagicCard(props: MagicCardProps) {
  const {
    children,
    className,
    tone = "primary",
    gradientSize = 260,
    gradientColor,
    gradientOpacity = 0.8,
    gradientFrom,
    gradientTo,
    borderColor = "var(--line)",
    mode = "gradient",
    variant = "default",
    size = "default",
    radius = "default",
    asChild = false,
    ref,
    onPointerMove,
    onPointerEnter,
    onPointerLeave,
    ...cardProps
  } = props;

  const prefersReducedMotion = useReducedMotion();
  const resolvedPrimary = resolveCardToneColor(tone, "var(--primary)");
  const resolvedFrom = resolveCardToneColor(
    gradientFrom ?? tone,
    resolvedPrimary,
  );
  const resolvedTo = gradientTo
    ? resolveCardToneColor(gradientTo, resolvedPrimary)
    : toneAlpha(resolvedPrimary, 55);
  const resolvedGradientColor = gradientColor ?? toneAlpha(resolvedPrimary, 22);

  const glowFrom = isOrbMode(props)
    ? resolveCardToneColor(props.glowFrom ?? tone, resolvedPrimary)
    : resolvedPrimary;
  const glowTo = isOrbMode(props)
    ? props.glowTo
      ? resolveCardToneColor(props.glowTo, resolvedPrimary)
      : toneAlpha(glowFrom, 55)
    : resolvedTo;
  const glowSize = isOrbMode(props) ? (props.glowSize ?? 280) : 280;
  const glowBlur = isOrbMode(props) ? (props.glowBlur ?? 52) : 52;
  const glowOpacity = isOrbMode(props) ? (props.glowOpacity ?? 0.6) : 0.6;

  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const orbX = useSpring(mouseX, { stiffness: 240, damping: 28, mass: 0.6 });
  const orbY = useSpring(mouseY, { stiffness: 240, damping: 28, mass: 0.6 });
  const orbVisible = useSpring(mode === "orb" ? glowOpacity * 0.45 : 0, {
    stiffness: 260,
    damping: 32,
  });

  const modeRef = useRef(mode);
  const glowOpacityRef = useRef(glowOpacity);
  const gradientSizeRef = useRef(gradientSize);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    glowOpacityRef.current = glowOpacity;
  }, [glowOpacity]);

  useEffect(() => {
    gradientSizeRef.current = gradientSize;
  }, [gradientSize]);

  const centerOrbAtRest = useCallback(() => {
    const rect = cardRef.current?.getBoundingClientRect();
    const cx = rect ? rect.width * 0.5 : 180;
    const cy = rect ? rect.height * 0.42 : 120;
    mouseX.set(cx);
    mouseY.set(cy);
  }, [mouseX, mouseY]);

  const reset = useCallback(
    (reason: ResetReason = "leave") => {
      if (modeRef.current === "orb") {
        if (reason === "enter") {
          setIsHovered(true);
          orbVisible.set(glowOpacityRef.current);
        } else {
          setIsHovered(false);
          centerOrbAtRest();
          orbVisible.set(glowOpacityRef.current * 0.45);
        }
        return;
      }
      if (reason === "enter") {
        setIsHovered(true);
      } else {
        setIsHovered(false);
        const off = -gradientSizeRef.current;
        mouseX.set(off);
        mouseY.set(off);
      }
    },
    [centerOrbAtRest, mouseX, mouseY, orbVisible],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    },
    [mouseX, mouseY],
  );

  useEffect(() => {
    if (mode === "orb") {
      centerOrbAtRest();
      if (prefersReducedMotion) {
        orbVisible.jump(glowOpacity * 0.45);
      } else {
        orbVisible.set(glowOpacity * 0.45);
      }
    } else {
      const off = -gradientSize;
      mouseX.set(off);
      mouseY.set(off);
      if (prefersReducedMotion) {
        orbVisible.jump(0);
      } else {
        orbVisible.set(0);
      }
    }
  }, [
    centerOrbAtRest,
    glowOpacity,
    gradientSize,
    mode,
    mouseX,
    mouseY,
    orbVisible,
    prefersReducedMotion,
  ]);

  useEffect(() => {
    const handleGlobalPointerOut = (event: PointerEvent) => {
      if (!event.relatedTarget) reset("global");
    };
    const handleBlur = () => reset("global");
    const handleVisibility = () => {
      if (document.visibilityState !== "visible") reset("global");
    };

    window.addEventListener("pointerout", handleGlobalPointerOut);
    window.addEventListener("blur", handleBlur);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      window.removeEventListener("pointerout", handleGlobalPointerOut);
      window.removeEventListener("blur", handleBlur);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [reset]);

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

  const borderGlowBackground = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${resolvedFrom}, ${resolvedTo}, ${borderColor} 100%)`;
  const interiorSpotBackground = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${resolvedGradientColor}, transparent 100%)`;

  return (
    <Card
      ref={mergedRef}
      asChild={asChild}
      data-effect="magic-card"
      variant={variant}
      size={size}
      radius={radius}
      onPointerMove={(event) => {
        handlePointerMove(event);
        onPointerMove?.(event);
      }}
      onPointerLeave={(event) => {
        reset("leave");
        onPointerLeave?.(event);
      }}
      onPointerEnter={(event) => {
        handlePointerMove(event);
        reset("enter");
        onPointerEnter?.(event);
      }}
      className={cn(
        "group/magic relative cursor-pointer overflow-hidden",
        className,
      )}
      {...cardProps}
    >
      {asChild ? (
        children
      ) : (
        <>
          {mode === "gradient" && (
            <motion.div
              aria-hidden="true"
              className="z-decor zen-gradient-hover-border pointer-events-none absolute inset-0"
              style={
                {
                  borderRadius: "inherit",
                  background: borderGlowBackground,
                  "--border-width": "1.5px",
                  "--card-border-mask": BORDER_EXCLUDE_MASK,
                } as MotionStyle
              }
            />
          )}

          {mode === "gradient" && (
            <motion.div
              aria-hidden="true"
              className="z-base pointer-events-none absolute inset-0"
              style={{
                borderRadius: "inherit",
                background: interiorSpotBackground,
                opacity: isHovered ? gradientOpacity : 0,
                transition: prefersReducedMotion
                  ? "none"
                  : "opacity 300ms ease-out",
              }}
            />
          )}

          {mode === "orb" && (
            <motion.div
              aria-hidden="true"
              className="z-base pointer-events-none absolute top-0 left-0 rounded-full mix-blend-normal dark:mix-blend-screen"
              style={{
                width: glowSize,
                height: glowSize,
                x: prefersReducedMotion ? mouseX : orbX,
                y: prefersReducedMotion ? mouseY : orbY,
                translateX: "-50%",
                translateY: "-50%",
                filter: `blur(${glowBlur}px)`,
                opacity: orbVisible,
                background: `radial-gradient(circle at 42% 38%, ${toneAlpha(glowFrom, 44)} 0%, ${glowTo} 46%, transparent 76%)`,
              }}
            />
          )}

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
