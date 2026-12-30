"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  parallaxPlugin,
  type ParallaxPluginOptions,
} from "./_shared/plugins/parallax-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface ParallaxCarouselProps
  extends CarouselProps, ParallaxPluginOptions {}

/**
 * Multi-layer spatial parallax carousel where background and foreground layers translate at different velocities.
 */
export function ParallaxCarousel({
  parallaxFactor = 0.2,
  selector = "[data-parallax-layer]",
  opts,
  plugins = [],
  className,
  children,
  ref,
  ...props
}: ParallaxCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      parallaxPlugin({
        parallaxFactor,
        selector,
      }),
    [parallaxFactor, selector],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "parallax"}
      data-effect="parallax"
      opts={{
        loop: true,
        dragFree: true,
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
