"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  flipPlugin,
  type FlipPluginOptions,
} from "./_shared/plugins/flip-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface FlipCarouselProps extends CarouselProps, FlipPluginOptions {}

/**
 * 180-degree flipping card carousel component with backface culling,
 * dynamic 3D arc lift, specular glare sheen, and floor shadow.
 */
export function FlipCarousel({
  axis = "y",
  glare = true,
  maxGlare = 0.5,
  lift = 40,
  shadow = true,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: FlipCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      flipPlugin({
        axis,
        glare,
        maxGlare,
        lift,
        shadow,
      }),
    [axis, glare, maxGlare, lift, shadow],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "flip"}
      data-effect="flip"
      opts={{
        loop: true,
        align: "center",
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [plugin, ...plugins]}
      className={cn("relative flex flex-col items-center", className)}
      style={reducedMotion ? style : { perspective: "1200px", ...style }}
      {...props}
    >
      {children}
    </Carousel>
  );
}
