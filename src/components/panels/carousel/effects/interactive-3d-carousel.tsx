"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  interactive3dPlugin,
  type Interactive3DPluginOptions,
} from "./_shared/plugins/interactive-3d-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface Interactive3DCarouselProps
  extends CarouselProps, Interactive3DPluginOptions {}

/**
 * 3D card deck carousel with non-linear displacement, rotation, and depth scaling.
 */
export function Interactive3DCarousel({
  depth = 250,
  maxRotation = 14,
  scale = 0.86,
  opacity = 0.5,
  edgeClearance = 16,
  peekPercent = 55,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: Interactive3DCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      interactive3dPlugin({
        depth,
        maxRotation,
        scale,
        opacity,
        edgeClearance,
        peekPercent,
      }),
    [depth, maxRotation, scale, opacity, edgeClearance, peekPercent],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "interactive-3d"}
      data-effect="interactive-3d"
      opts={{
        loop: true,
        align: "center",
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [plugin, ...plugins]}
      className={cn("w-full", className)}
      style={reducedMotion ? style : { perspective: "1500px", ...style }}
      {...props}
    >
      {children}
    </Carousel>
  );
}
