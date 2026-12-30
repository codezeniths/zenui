"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  scalePlugin,
  type ScalePluginOptions,
} from "./_shared/plugins/scale-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface ScaleCarouselProps extends CarouselProps, ScalePluginOptions {}

/**
 * Center-focused scale carousel component where the active slide scales up and peripheral slides scale down.
 */
export function ScaleCarousel({
  minScale = 0.84,
  minOpacity = 0.6,
  opts,
  plugins = [],
  className,
  children,
  ref,
  ...props
}: ScaleCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      scalePlugin({
        minScale,
        minOpacity,
      }),
    [minScale, minOpacity],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "scale"}
      data-effect="scale"
      opts={{
        loop: true,
        align: "center",
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [plugin, ...plugins]}
      className={cn("w-full", className)}
      {...props}
    >
      {children}
    </Carousel>
  );
}
