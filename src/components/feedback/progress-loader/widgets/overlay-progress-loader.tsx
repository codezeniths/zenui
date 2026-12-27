"use client";

import type * as React from "react";
import { motion } from "motion/react";

import { cn } from "#lib/cn";

import { usePrefersReducedMotion } from "../../../_shared/use-prefers-reduced-motion";

export type OverlayProgressLoaderScope = "container" | "fullscreen";

export interface OverlayProgressLoaderProps extends React.ComponentProps<"div"> {
  /** Controls whether the overlay is rendered. @defaultValue true */
  open?: boolean | undefined;
  /** Fullscreen viewport blocker or scoped parent container overlay. @defaultValue "container" */
  scope?: OverlayProgressLoaderScope | undefined;
  /** Additional classes for the centered elevated panel. */
  contentClassName?: string | undefined;
}

/**
 * Ambient modal/container overlay with centered progress content.
 * Supports both full-screen pipeline locks and scoped container loading blockers.
 */
export function OverlayProgressLoader({
  ref,
  open = true,
  scope = "container",
  className,
  contentClassName,
  children,
  style,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: OverlayProgressLoaderProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  if (!open) {
    return null;
  }

  const isFullscreen = scope === "fullscreen";
  const resolvedAriaLabel =
    ariaLabel ?? (ariaLabelledBy ? undefined : "Progress overlay");

  return (
    <div
      ref={ref}
      role={isFullscreen ? "dialog" : "status"}
      aria-modal={isFullscreen ? true : undefined}
      aria-label={resolvedAriaLabel}
      aria-labelledby={ariaLabelledBy}
      data-slot="progress-overlay"
      data-scope={scope}
      data-reduced-motion={shouldReduceMotion ? "true" : undefined}
      className={cn(
        "bg-scrim flex items-center justify-center p-4 transition-colors duration-200",
        isFullscreen
          ? "z-dialog fixed inset-0 backdrop-blur-md"
          : "z-surface absolute inset-0 backdrop-blur-sm",
        className,
      )}
      style={isFullscreen ? style : { borderRadius: "inherit", ...style }}
      {...props}
    >
      {shouldReduceMotion ? (
        <div
          data-slot="progress-overlay-content"
          className={cn(
            "border-line bg-card text-card-foreground shadow-dialog w-full max-w-md rounded-2xl border p-6",
            contentClassName,
          )}
        >
          {children}
        </div>
      ) : (
        <motion.div
          data-slot="progress-overlay-content"
          initial={{ opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "border-line bg-card text-card-foreground shadow-dialog w-full max-w-md rounded-2xl border p-6",
            contentClassName,
          )}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
