"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  cubePlugin,
  type CubePluginOptions,
} from "./_shared/plugins/cube-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface CubeCarouselProps extends CarouselProps, CubePluginOptions {}

/**
 * 3D rotating geometric cube carousel component with dynamic ambient floor shadow.
 */
export function CubeCarousel({
  shadow = true,
  brightnessModifier = 0.7,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: CubeCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      cubePlugin({
        shadow,
        brightnessModifier,
      }),
    [shadow, brightnessModifier],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "cube"}
      data-effect="cube"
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
