"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  coverflowPlugin,
  type CoverflowPluginOptions,
} from "./_shared/plugins/coverflow-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface CoverflowCarouselProps
  extends CarouselProps, CoverflowPluginOptions {}

/**
 * 3D Coverflow carousel component providing perspective angle rotation and depth recession.
 */
export function CoverflowCarousel({
  rotate = 50,
  stretch = 0,
  depth = 100,
  modifier = 1,
  scale = 0.85,
  brightness = 0.65,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: CoverflowCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      coverflowPlugin({
        rotate,
        stretch,
        depth,
        modifier,
        scale,
        brightness,
      }),
    [rotate, stretch, depth, modifier, scale, brightness],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "coverflow"}
      data-effect="coverflow"
      opts={{
        loop: true,
        align: "center",
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [plugin, ...plugins]}
      className={cn("w-full", className)}
      style={reducedMotion ? style : { perspective: "1200px", ...style }}
      {...props}
    >
      {children}
    </Carousel>
  );
}
