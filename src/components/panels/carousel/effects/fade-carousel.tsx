"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import { fadePlugin } from "./_shared/plugins/fade-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export type FadeCarouselProps = CarouselProps;

/**
 * Smooth opacity cross-fade carousel component with stack-pinned slides.
 */
export function FadeCarousel({
  opts,
  plugins = [],
  className,
  children,
  ref,
  ...props
}: FadeCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(() => fadePlugin(), []);

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "fade"}
      data-effect="fade"
      opts={{
        loop: true,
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
