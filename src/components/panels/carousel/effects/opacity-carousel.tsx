"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  opacityPlugin,
  type OpacityPluginOptions,
} from "./_shared/plugins/opacity-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface OpacityCarouselProps
  extends CarouselProps, OpacityPluginOptions {}

/**
 * Focal opacity carousel component where peripheral slides smoothly fade down
 * while the active center slide remains at full opacity.
 */
export function OpacityCarousel({
  minOpacity = 0.2,
  tweenFactor = 0.84,
  curve = "liquid",
  opts,
  plugins = [],
  className,
  children,
  ref,
  ...props
}: OpacityCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      opacityPlugin({
        minOpacity,
        tweenFactor,
        curve,
      }),
    [minOpacity, tweenFactor, curve],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "opacity"}
      data-effect="opacity"
      opts={{
        loop: true,
        align: "center",
        duration: 30,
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
