"use client";

import type { ComponentProps, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export const MASK_CONTAINER_NEUTRALS = ["default"] as const;
export type MaskContainerNeutral = (typeof MASK_CONTAINER_NEUTRALS)[number];

export const MASK_CONTAINER_VARIANTS = [
  ...MASK_CONTAINER_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type MaskContainerVariant = MaskContainerNeutral | ColorRole;

const REVEAL_VARIANT_CLASSES: Record<MaskContainerVariant, string> = {
  default: "bg-primary text-primary-foreground",
  primary: "bg-primary text-primary-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  info: "bg-info text-info-foreground",
  destructive: "bg-destructive text-destructive-foreground",
  rose: "bg-rose text-rose-foreground",
  orange: "bg-orange text-orange-foreground",
  amber: "bg-amber text-amber-foreground",
  gold: "bg-gold text-gold-foreground",
  olive: "bg-olive text-olive-foreground",
  emerald: "bg-emerald text-emerald-foreground",
  teal: "bg-teal text-teal-foreground",
  cyan: "bg-cyan text-cyan-foreground",
  indigo: "bg-indigo text-indigo-foreground",
  violet: "bg-violet text-violet-foreground",
  fuchsia: "bg-fuchsia text-fuchsia-foreground",
};

export interface MaskContainerProps extends ComponentProps<"div"> {
  /** Text or content displayed on the base resting layer. */
  children?: ReactNode;
  /** Hidden content revealed through the circular mask spotlight. */
  revealText?: ReactNode;
  /** Semantic color role for the revealed surface layer. @defaultValue "default" */
  variant?: MaskContainerVariant;
  /** Rest mask size in pixels. @defaultValue 0 */
  size?: number;
  /** Expanded reveal mask radius in pixels on pointer hover. @defaultValue 480 */
  revealSize?: number;
  /** Custom SVG mask URL or inline SVG data-uri. Defaults to embedded circular mask. */
  maskImage?: string;
  /** Optional custom class name overriding the revealed layer surface pair. */
  revealClassName?: string | undefined;
  className?: string;
}

const DEFAULT_MASK =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='black'/></svg>\")";

/**
 * Interactive pointer-tracking mask container revealing hidden layered content
 * through an aperture on hover/touch with clean occlusion.
 */
export function MaskContainer({
  children,
  revealText,
  variant = "default",
  size = 0,
  revealSize = 480,
  maskImage = DEFAULT_MASK,
  revealClassName,
  className,
  ref,
  ...props
}: MaskContainerProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [pointerPos, setPointerPos] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const setRef = (node: HTMLDivElement | null) => {
    containerRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let rect = el.getBoundingClientRect();
    let hovering = false;

    const refreshRect = () => {
      rect = el.getBoundingClientRect();
    };

    const handlePointerEnter = () => {
      refreshRect();
      hovering = true;
      setIsHovered(true);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!hovering) {
        refreshRect();
        hovering = true;
        setIsHovered(true);
      }
      setPointerPos({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
    };

    const handlePointerLeave = () => {
      hovering = false;
      setIsHovered(false);
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(refreshRect)
        : null;
    ro?.observe(el);

    el.addEventListener("pointerenter", handlePointerEnter);
    el.addEventListener("pointermove", handlePointerMove);
    el.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      ro?.disconnect();
      el.removeEventListener("pointerenter", handlePointerEnter);
      el.removeEventListener("pointermove", handlePointerMove);
      el.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  const currentMaskSize = isHovered ? revealSize : size;
  const maskPosition = pointerPos
    ? `${pointerPos.x - currentMaskSize / 2}px ${pointerPos.y - currentMaskSize / 2}px`
    : "50% 50%";

  const revealClasses =
    revealClassName ??
    REVEAL_VARIANT_CLASSES[variant] ??
    REVEAL_VARIANT_CLASSES.default;

  return (
    <div
      ref={setRef}
      data-effect="mask-container"
      className={cn(
        "bg-background text-foreground relative flex size-full items-center justify-center overflow-hidden transition-colors duration-300",
        className,
      )}
      {...props}
    >
      <div className="z-base relative flex size-full items-center justify-center px-6 text-center select-none">
        {children}
      </div>

      <motion.div
        aria-hidden="true"
        className={cn(
          "z-raised pointer-events-none absolute inset-0 flex size-full items-center justify-center overflow-hidden px-6 text-center",
          revealClasses,
        )}
        style={{
          maskImage,
          WebkitMaskImage: maskImage,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
        animate={{
          maskPosition,
          maskSize: `${currentMaskSize}px`,
        }}
        transition={{
          maskSize: {
            duration: prefersReducedMotion ? 0 : 0.32,
            ease: "easeOut",
          },
          maskPosition: {
            duration: prefersReducedMotion ? 0 : 0.08,
            ease: "linear",
          },
        }}
      >
        <div className="pointer-events-auto relative">
          {revealText ?? children}
        </div>
      </motion.div>
    </div>
  );
}
