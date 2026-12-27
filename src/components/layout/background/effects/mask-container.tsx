"use client";

import type { ComponentProps, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

import { cn } from "#lib/cn";

import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface MaskContainerProps extends ComponentProps<"div"> {
  /** Text or content displayed on the base resting layer. */
  children?: ReactNode;
  /** Hidden content revealed through the circular mask spotlight. */
  revealText?: ReactNode;
  /** Rest mask size in pixels. @defaultValue 32 */
  size?: number;
  /** Expanded reveal mask radius in pixels on pointer hover. @defaultValue 560 */
  revealSize?: number;
  /** Custom SVG mask URL or inline SVG data-uri. Defaults to embedded circular mask. */
  maskImage?: string;
  /** Custom class name for the revealed layer inside the mask aperture. @defaultValue "bg-primary text-primary-foreground" */
  revealClassName?: string;
  className?: string;
}

const DEFAULT_MASK =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='50' fill='black'/></svg>\")";

/**
 * Interactive cursor-tracking mask container revealing hidden layered content
 * through an aperture on hover with clean occlusion.
 */
export function MaskContainer({
  children,
  revealText,
  size = 32,
  revealSize = 560,
  maskImage = DEFAULT_MASK,
  revealClassName,
  className,
  ref,
  ...props
}: MaskContainerProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState<{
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

    const handleMouseMove = (event: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      setMousePosition({
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      });
      setIsHovered(true);
    };

    const handleMouseLeave = () => {
      setIsHovered(false);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const currentMaskSize = isHovered ? revealSize : size;
  const maskPosition = mousePosition
    ? `${mousePosition.x - currentMaskSize / 2}px ${mousePosition.y - currentMaskSize / 2}px`
    : "50% 50%";

  return (
    <div
      ref={setRef}
      data-effect="mask-container"
      className={cn(
        "bg-background text-foreground-emphasis relative flex min-h-125 w-full items-center justify-center overflow-hidden transition-colors duration-300",
        className,
      )}
      {...props}
    >
      <div className="z-base text-foreground-muted relative flex size-full items-center justify-center px-6 text-center text-3xl font-semibold tracking-tight select-none sm:text-5xl">
        <div className="mx-auto max-w-4xl">{children}</div>
      </div>

      <motion.div
        aria-hidden="true"
        className={cn(
          "z-raised bg-primary text-primary-foreground pointer-events-none absolute inset-0 flex size-full items-center justify-center overflow-hidden",
          revealClassName,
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
            duration: prefersReducedMotion ? 0 : 0.35,
            ease: "easeOut",
          },
          maskPosition: {
            duration: prefersReducedMotion ? 0 : 0.08,
            ease: "linear",
          },
        }}
      >
        <div className="z-base pointer-events-auto relative mx-auto max-w-4xl px-6 text-center text-3xl font-semibold tracking-tight sm:text-5xl">
          {revealText ?? children}
        </div>
      </motion.div>
    </div>
  );
}
