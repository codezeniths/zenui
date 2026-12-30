"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  wheelPlugin,
  type WheelPluginOptions,
} from "./_shared/plugins/wheel-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface WheelCarouselProps extends CarouselProps, WheelPluginOptions {}

/**
 * 3D cylindrical drum carousel component with mouse-driven vertical tilt,
 * rear hemisphere culling, and atmospheric depth perspective.
 */
export function WheelCarousel({
  radius = 280,
  tiltSensitivity = 4,
  perspective = 1500,
  cullBackfaces = true,
  depthShading = true,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: WheelCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      wheelPlugin({
        radius,
        tiltSensitivity,
        perspective,
        cullBackfaces,
        depthShading,
      }),
    [radius, tiltSensitivity, perspective, cullBackfaces, depthShading],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "wheel"}
      data-effect="wheel"
      opts={{
        loop: true,
        dragFree: true,
        align: "center",
        ...opts,
        ...(reducedMotion ? { duration: 0 } : {}),
      }}
      plugins={reducedMotion ? plugins : [plugin, ...plugins]}
      className={cn("relative flex w-full flex-col items-center", className)}
      style={
        reducedMotion ? style : { perspective: `${perspective}px`, ...style }
      }
      {...props}
    >
      {children}
    </Carousel>
  );
}
