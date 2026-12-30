"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  marqueePlugin,
  type MarqueePluginOptions,
} from "./_shared/plugins/marquee-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface MarqueeCarouselProps
  extends CarouselProps, Omit<MarqueePluginOptions, "stopOnMouseEnter"> {
  /**
   * Continuous linear scroll speed in pixels per 60Hz tick.
   * @defaultValue 1.5
   */
  speed?: number;
  /**
   * Direction of the marquee stream.
   * @defaultValue "forward"
   */
  direction?: "forward" | "backward";
  /**
   * Whether to progressively decelerate to a standstill when hovering over the carousel.
   * @defaultValue true
   */
  stopOnHover?: boolean;
  /**
   * Duration in milliseconds to decelerate from full speed to zero on hover.
   * @defaultValue 10000
   */
  hoverStopDuration?: number;
  /**
   * Duration in milliseconds to smoothly accelerate back to full speed on mouse leave.
   * @defaultValue 1200
   */
  hoverResumeDuration?: number;
  /**
   * Whether to smoothly decelerate when focusing an interactive element inside slides.
   * @defaultValue true
   */
  stopOnFocusIn?: boolean;
  /**
   * Delay in milliseconds before continuous auto-scrolling begins.
   * @defaultValue 1000
   */
  startDelay?: number;
}

/**
 * Continuous linear marquee carousel with progressive momentum deceleration on hover
 * and smooth spin-up on mouse leave. Honors `prefers-reduced-motion: reduce`.
 */
export function MarqueeCarousel({
  speed = 1.5,
  direction = "forward",
  playOnInit = true,
  stopOnInteraction = false,
  stopOnHover = true,
  hoverStopDuration = 10000,
  hoverResumeDuration = 1200,
  stopOnFocusIn = true,
  startDelay = 1000,
  rootNode = null,
  opts,
  plugins = [],
  className,
  children,
  ref,
  ...props
}: MarqueeCarouselProps) {
  const reducedMotion = useReducedMotion();
  const autoScrollPlugin = useMemo(
    () =>
      marqueePlugin({
        speed,
        direction,
        playOnInit: reducedMotion ? false : playOnInit,
        stopOnInteraction,
        stopOnMouseEnter: stopOnHover,
        hoverStopDuration,
        hoverResumeDuration,
        stopOnFocusIn,
        startDelay,
        rootNode,
      }),
    [
      speed,
      direction,
      reducedMotion,
      playOnInit,
      stopOnInteraction,
      stopOnHover,
      hoverStopDuration,
      hoverResumeDuration,
      stopOnFocusIn,
      startDelay,
      rootNode,
    ],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "marquee"}
      data-effect="marquee"
      opts={{
        loop: true,
        dragFree: true,
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [autoScrollPlugin, ...plugins]}
      className={cn("w-full cursor-grab active:cursor-grabbing", className)}
      {...props}
    >
      {children}
    </Carousel>
  );
}
