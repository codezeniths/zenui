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
  toneAlpha,
} from "./_shared/tone-utils";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export type CardSpotlightMaskVariant =
  "radial" | "ellipse" | "conic" | "linear-beam" | "dot-grid" | "line-grid";

export type CardSpotlightDensity = "sparse" | "balanced" | "dense";

const DENSITY_STEP_SCALE: Record<CardSpotlightDensity, number> = {
  sparse: 1,
  balanced: 0.72,
  dense: 0.48,
};

const DEFAULT_OPACITIES = [0.3, 0.3, 0.3, 0.5, 0.5, 0.5, 0.8, 0.8, 0.8, 1];

function formatRgbTriple(triple: number[]): string {
  const r = Math.max(0, Math.min(255, Math.round(triple[0] ?? 0)));
  const g = Math.max(0, Math.min(255, Math.round(triple[1] ?? 0)));
  const b = Math.max(0, Math.min(255, Math.round(triple[2] ?? 0)));
  return `rgb(${r} ${g} ${b})`;
}

interface SpotlightCanvasProps {
  tone: CardEffectColor;
  maskVariant: CardSpotlightMaskVariant;
  density: CardSpotlightDensity;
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

function SpotlightCanvas({
  tone,
  maskVariant,
  density,
  revealColors,
  dotSize,
  opacities,
  animationSpeed,
  reducedMotion,
}: SpotlightCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const introCompleteRef = useRef(false);

  useEffect(() => {
    introCompleteRef.current = false;
  }, [maskVariant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const densityScale = DENSITY_STEP_SCALE[density] ?? 0.72;
    const totalSize = Math.max(4, Math.round((dotSize + 5) * densityScale));
    const gridStep = Math.max(8, Math.round(dotSize * 6 * densityScale));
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

    const drawLineGrid = (elapsedSeconds: number) => {
      const color = palette[0] ?? resolvedToneColor;
      const pulse = reducedMotion
        ? 0.55
        : 0.4 + 0.25 * Math.sin(elapsedSeconds * Math.max(0.5, animationSpeed));
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      for (let x = 0; x <= width; x += gridStep) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += gridStep) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.globalAlpha = Math.min(1, pulse + 0.2);
      for (let x = 0; x <= width; x += gridStep) {
        for (let y = 0; y <= height; y += gridStep) {
          ctx.beginPath();
          ctx.arc(
            x + 0.5,
            y + 0.5,
            Math.max(1.2, dotSize * 0.45),
            0,
            Math.PI * 2,
          );
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const draw = (elapsedSeconds: number) => {
      ctx.clearRect(0, 0, width, height);
      if (maskVariant === "line-grid") {
        drawLineGrid(elapsedSeconds);
        return;
      }

      const step =
        maskVariant === "dot-grid"
          ? Math.max(5, Math.round(totalSize + 4 * densityScale))
          : totalSize;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);
      const cx = cols / 2;
      const cy = rows / 2;
      const maxDist = Math.hypot(cx, cy) || 1;
      const speedFactor = Math.max(0.08, animationSpeed) * 0.22;
      const flickerRate = Math.max(0.25, animationSpeed * 0.45);
      const progress = elapsedSeconds * speedFactor;
      if (progress >= 0.78) {
        introCompleteRef.current = true;
      }

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const noise = hash2d(col, row);
          const dist = Math.hypot(col - cx, row - cy) / maxDist;
          const introOffset = dist * 0.45 + noise * 0.2;
          if (
            !reducedMotion &&
            !introCompleteRef.current &&
            progress < introOffset
          ) {
            continue;
          }

          const edgeBoost =
            !reducedMotion &&
            !introCompleteRef.current &&
            progress < introOffset + 0.12
              ? 1.25
              : 1;

          const flickerBucket = reducedMotion
            ? Math.floor(noise * opacities.length)
            : Math.floor(
                hash2d(
                  col *
                    Math.floor(elapsedSeconds * flickerRate + noise * 5 + 1),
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

          const px = col * step + step * 0.5;
          const py = row * step + step * 0.5;
          if (maskVariant === "dot-grid") {
            ctx.beginPath();
            ctx.arc(px, py, Math.max(1, dotSize * 0.55), 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(
              px - dotSize * 0.5,
              py - dotSize * 0.5,
              dotSize,
              dotSize,
            );
          }
        }
      }
      ctx.globalAlpha = 1;
    };

    resize();
    draw(reducedMotion ? 10 : introCompleteRef.current ? 1 : 0);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (reducedMotion) draw(10);
    });
    resizeObserver.observe(canvas);

    let isVisible = true;

    const mo =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver(() => {
            const next = resolvePalette();
            if (next.join("|") !== palette.join("|")) {
              palette = next;
              if (reducedMotion) draw(10);
            }
          })
        : null;
    mo?.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", `${"data"}-theme`],
    });

    const tick = (now: number) => {
      raf = 0;
      if (!isVisible || document.hidden) return;
      if (!startTime) startTime = now;
      draw((now - startTime) / 1000);
      raf = requestAnimationFrame(tick);
    };

    const syncRunning = () => {
      if (reducedMotion) return;
      if (isVisible && !document.hidden) {
        if (!raf) raf = requestAnimationFrame(tick);
      } else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(([entry]) => {
            isVisible = Boolean(entry?.isIntersecting);
            syncRunning();
          })
        : null;
    io?.observe(canvas);

    document.addEventListener("visibilitychange", syncRunning);
    syncRunning();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      io?.disconnect();
      mo?.disconnect();
      document.removeEventListener("visibilitychange", syncRunning);
    };
  }, [
    tone,
    maskVariant,
    density,
    revealColors,
    dotSize,
    opacities,
    animationSpeed,
    reducedMotion,
  ]);

  return (
    <canvas
      ref={canvasRef}
      style={{ color: resolveCardToneColor(tone, "var(--primary)") }}
      className="pointer-events-none size-full"
    />
  );
}

export interface CardSpotlightOwnProps {
  children?: React.ReactNode;
  className?: string | undefined;
  /** Semantic or categorical tone for the spotlight reveal and hover halo. @defaultValue "primary" */
  tone?: CardEffectColor | undefined;
  /** Mask geometry / pattern variant for the spotlight reveal layer. @defaultValue "radial" */
  maskVariant?: CardSpotlightMaskVariant | undefined;
  /** Background particle / grid density preset. @defaultValue "balanced" */
  density?: CardSpotlightDensity | undefined;
  /** Projects an animated multi-layer spotlight halo following the pointer (inspired by background Spotlight). @defaultValue true */
  showSpotlightGlow?: boolean | undefined;
  /** Radius of the revealing spotlight in pixels. @defaultValue 320 */
  radius?: number | undefined;
  /** Optional border radius override for the card container. @defaultValue "default" */
  cardRadius?: CardRadius | undefined;
  /** Ambient spotlight backdrop tint token. @defaultValue "transparent" */
  color?: string | undefined;
  /** Canvas animation speed multiplier. @defaultValue 4 */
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
 * CardSpotlight — Cursor-tracking spotlight card with an animated glowing circle
 * hover halo and selectable mask/pattern variants (`radial`, `ellipse`, `conic`,
 * `linear-beam`, `dot-grid`, `line-grid`).
 */
export function CardSpotlight({
  children,
  className,
  tone = "primary",
  maskVariant = "radial",
  density = "balanced",
  showSpotlightGlow = true,
  radius = 320,
  cardRadius = "default",
  color = "transparent",
  animationSpeed = 2.5,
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

  const toneVar = resolveCardToneColor(tone, "var(--primary)");
  const resolvedColor =
    color === "transparent" ? "transparent" : resolveCardToneColor(color);

  const halfBeam = Math.round(radius * 0.55);
  const radialMask = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, var(--foreground) 0%, transparent 80%)`;
  const ellipseMask = useMotionTemplate`radial-gradient(${Math.round(radius * 1.35)}px ${Math.round(radius * 0.72)}px ellipse at ${mouseX}px ${mouseY}px, var(--foreground) 0%, transparent 82%)`;
  const conicMask = useMotionTemplate`conic-gradient(from 200deg at ${mouseX}px ${mouseY}px, transparent 0deg, var(--foreground) 45deg, var(--foreground) 125deg, transparent 190deg, transparent 360deg)`;
  const linearBeamMask = useMotionTemplate`linear-gradient(125deg, transparent calc(${mouseX}px - ${halfBeam}px), var(--foreground) ${mouseX}px, transparent calc(${mouseX}px + ${halfBeam}px))`;

  const spotlightMask =
    maskVariant === "ellipse"
      ? ellipseMask
      : maskVariant === "conic"
        ? conicMask
        : maskVariant === "linear-beam"
          ? linearBeamMask
          : radialMask;

  const hoverCircleGlow = useMotionTemplate`radial-gradient(${Math.round(radius * 0.9)}px circle at ${mouseX}px ${mouseY}px, ${toneAlpha(toneVar, 20)} 0%, ${toneAlpha(toneVar, 8)} 42%, transparent 74%)`;
  const hoverInnerCore = useMotionTemplate`radial-gradient(${Math.round(radius * 0.45)}px circle at ${mouseX}px ${mouseY}px, ${toneAlpha(toneVar, 18)} 0%, transparent 70%)`;

  return (
    <Card
      asChild={asChild}
      data-effect="card-spotlight"
      data-mask-variant={maskVariant}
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
                key={`spotlight-reveal-${hoverCount}-${maskVariant}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{
                  opacity: 0,
                  transition: { duration: prefersReducedMotion ? 0 : 0.15 },
                }}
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
                <SpotlightCanvas
                  tone={tone}
                  maskVariant={maskVariant}
                  density={density}
                  revealColors={revealColors}
                  dotSize={dotSize}
                  opacities={opacities}
                  animationSpeed={animationSpeed}
                  reducedMotion={prefersReducedMotion}
                />
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {showSpotlightGlow && isHovering && (
              <motion.div
                key={`spotlight-halo-${hoverCount}`}
                aria-hidden="true"
                initial={{ opacity: 0 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: [0.8, 1, 0.8], scale: [1, 1.04, 1] }
                }
                exit={{
                  opacity: 0,
                  transition: { duration: prefersReducedMotion ? 0 : 0.15 },
                }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        opacity: {
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        scale: {
                          duration: 2.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                      }
                }
                className="z-base pointer-events-none absolute inset-0 overflow-hidden"
                style={{
                  borderRadius: "inherit",
                  background: hoverCircleGlow,
                }}
              >
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ background: hoverInnerCore }}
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
