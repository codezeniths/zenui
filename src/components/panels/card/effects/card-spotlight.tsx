"use client";

import type * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
} from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

import { Card, type CardProps } from "../card";
import type { CardRadius } from "../card.variants";
import { cn } from "#lib/cn";

import {
  type CardEffectColor,
  resolveCardToneColor,
  resolveCardToneVarName,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

// Matches CanvasRevealEffect opacity ramp from reference/web.
const DEFAULT_OPACITIES = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1];

function formatRgbTriple(triple: number[]): string {
  const r = Math.max(0, Math.min(255, Math.round(triple[0] ?? 0)));
  const g = Math.max(0, Math.min(255, Math.round(triple[1] ?? 0)));
  const b = Math.max(0, Math.min(255, Math.round(triple[2] ?? 0)));
  return `rgb(${r} ${g} ${b})`;
}

interface DotMatrixCanvasProps {
  tone: CardEffectColor;
  revealColors?: number[][] | undefined;
  dotSize: number;
  opacities: number[];
  animationSpeed: number;
  reducedMotion: boolean;
}

function hash2d(x: number, y: number): number {
  const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return value - Math.floor(value);
}

function DotMatrixCanvas({
  tone,
  revealColors,
  dotSize,
  opacities,
  animationSpeed,
  reducedMotion,
}: DotMatrixCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const totalSize = Math.max(4, dotSize + 3);
    let raf = 0;
    let width = 0;
    let height = 0;
    let startTime = 0;
    let resolvedToneColor = "";

    const resolvePalette = (): string[] => {
      if (revealColors && revealColors.length > 0) {
        return revealColors.map(formatRgbTriple);
      }
      const varName = resolveCardToneVarName(tone);
      if (varName) {
        const value = getComputedStyle(canvas).getPropertyValue(varName).trim();
        if (value) return [value];
      }
      return [resolvedToneColor || getComputedStyle(canvas).color];
    };

    let palette = resolvePalette();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      resolvedToneColor = getComputedStyle(canvas).color;
      palette = resolvePalette();
    };

    const draw = (elapsedSeconds: number) => {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.ceil(width / totalSize);
      const rows = Math.ceil(height / totalSize);
      const cx = cols / 2;
      const cy = rows / 2;
      const maxDist = Math.hypot(cx, cy) || 1;
      const speedFactor = Math.max(0.2, animationSpeed) * 0.45;
      const progress = elapsedSeconds * speedFactor;

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const noise = hash2d(col, row);
          const dist = Math.hypot(col - cx, row - cy) / maxDist;
          const introOffset = dist * 0.45 + noise * 0.2;
          if (!reducedMotion && progress < introOffset) continue;

          // Leading-edge ripple boost matching CanvasRevealEffect shader pulse.
          const edgeBoost =
            !reducedMotion && progress < introOffset + 0.12 ? 1.25 : 1;

          const flickerBucket = reducedMotion
            ? Math.floor(noise * opacities.length)
            : Math.floor(
                hash2d(
                  col * Math.floor(elapsedSeconds * 1.6 + noise * 5 + 1),
                  row + 1,
                ) * opacities.length,
              );
          const baseAlpha =
            opacities[
              Math.min(opacities.length - 1, Math.max(0, flickerBucket))
            ] ?? 0.5;
          const alpha = Math.min(1, baseAlpha * edgeBoost);
          const color =
            palette[Math.floor(noise * palette.length) % palette.length] ??
            resolvedToneColor;

          ctx.globalAlpha = alpha;
          ctx.fillStyle = color;
          ctx.fillRect(
            col * totalSize + (totalSize - dotSize) * 0.5,
            row * totalSize + (totalSize - dotSize) * 0.5,
            dotSize,
            dotSize,
          );
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    draw(reducedMotion ? 10 : 0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) {
        draw(10);
      }
    });
    resizeObserver.observe(canvas);

    const colorTimer = window.setInterval(() => {
      const next = resolvePalette();
      if (next.join("|") !== palette.join("|")) {
        palette = next;
        if (reducedMotion) draw(10);
      }
    }, 500);

    if (!reducedMotion) {
      const tick = (now: number) => {
        if (!startTime) startTime = now;
        const elapsed = (now - startTime) / 1000;
        draw(elapsed);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      window.clearInterval(colorTimer);
    };
  }, [tone, revealColors, dotSize, opacities, animationSpeed, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      className="text-primary pointer-events-none size-full"
    />
  );
}

export interface CardSpotlightOwnProps {
  children?: React.ReactNode;
  className?: string | undefined;
  /** Semantic or categorical tone for the dot-matrix spotlight. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Radius of the revealing spotlight in pixels. @defaultValue 350 */
  radius?: number | undefined;
  /** Optional border radius override for the card container. @defaultValue "default" */
  cardRadius?: CardRadius | undefined;
  /** Ambient spotlight backdrop tint token. @defaultValue "transparent" */
  color?: string | undefined;
  /** Dot matrix animation speed. @defaultValue 4 */
  animationSpeed?: number | undefined;
  /** Optional RGB triples [[r,g,b], ...] overriding the resolved theme tone. */
  revealColors?: number[][] | undefined;
  /** Dot size in pixels. @defaultValue 3 */
  dotSize?: number | undefined;
  /** Dot matrix opacity levels. */
  opacities?: number[] | undefined;
}

export type CardSpotlightProps = CardSpotlightOwnProps &
  Omit<CardProps, keyof CardSpotlightOwnProps | "radius">;

/**
 * CardSpotlight — Cursor-tracking radial spotlight revealing an animated dot matrix.
 * Recreates the `CanvasRevealEffect` ripple pulse using a lightweight 2D canvas.
 */
export function CardSpotlight({
  children,
  className,
  tone = "primary",
  radius = 350,
  cardRadius = "default",
  color = "transparent",
  animationSpeed = 4,
  revealColors,
  dotSize = 3,
  opacities = DEFAULT_OPACITIES,
  variant = "default",
  size = "default",
  asChild = false,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...props
}: CardSpotlightProps) {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-radius);
  const mouseY = useMotionValue(-radius);
  const [isHovering, setIsHovering] = useState(false);
  const [hoverCount, setHoverCount] = useState(0);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const { left, top } = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
      onMouseMove?.(event);
    },
    [mouseX, mouseY, onMouseMove],
  );

  const handleMouseEnter = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      const { left, top } = event.currentTarget.getBoundingClientRect();
      mouseX.set(event.clientX - left);
      mouseY.set(event.clientY - top);
      setIsHovering(true);
      setHoverCount((prev) => prev + 1);
      onMouseEnter?.(event);
    },
    [mouseX, mouseY, onMouseEnter],
  );

  const handleMouseLeave = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      setIsHovering(false);
      mouseX.set(-radius);
      mouseY.set(-radius);
      onMouseLeave?.(event);
    },
    [mouseX, mouseY, onMouseLeave, radius],
  );

  const resolvedColor =
    color === "transparent" ? "transparent" : resolveCardToneColor(color);
  const spotlightMask = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, var(--foreground) 0%, transparent 80%)`;

  return (
    <Card
      asChild={asChild}
      data-effect="card-spotlight"
      variant={variant}
      size={size}
      radius={cardRadius}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group/spotlight relative cursor-pointer overflow-hidden",
        className,
      )}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <AnimatePresence>
            {isHovering && (
              <motion.div
                key={`spotlight-reveal-${hoverCount}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
                aria-hidden="true"
                className="z-base pointer-events-none absolute -inset-px overflow-hidden"
                style={{
                  borderRadius: "inherit",
                  backgroundColor: resolvedColor,
                  maskImage: spotlightMask,
                  WebkitMaskImage: spotlightMask,
                }}
              >
                <DotMatrixCanvas
                  tone={tone}
                  revealColors={revealColors}
                  dotSize={dotSize}
                  opacities={opacities}
                  animationSpeed={animationSpeed}
                  reducedMotion={prefersReducedMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>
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
