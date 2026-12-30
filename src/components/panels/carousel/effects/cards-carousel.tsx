"use client";

import { useMemo } from "react";

import { Carousel } from "../carousel";
import type { CarouselProps } from "../types";
import { cn } from "#lib/cn";

import {
  cardsPlugin,
  type CardsPluginOptions,
} from "./_shared/plugins/cards-plugin";
import { useReducedMotion } from "./_shared/use-reduced-motion";

export interface CardsCarouselProps extends CarouselProps, CardsPluginOptions {}

/**
 * Stacked card deck carousel where upcoming slides stack neatly behind the active card.
 */
export function CardsCarousel({
  stackOffset = 12,
  scaleStep = 0.05,
  maxVisible = 4,
  opts,
  plugins = [],
  className,
  style,
  children,
  ref,
  ...props
}: CardsCarouselProps) {
  const reducedMotion = useReducedMotion();
  const plugin = useMemo(
    () =>
      cardsPlugin({
        stackOffset,
        scaleStep,
        maxVisible,
      }),
    [stackOffset, scaleStep, maxVisible],
  );

  return (
    <Carousel
      ref={ref}
      effect={reducedMotion ? "none" : "cards"}
      data-effect="cards"
      opts={{
        loop: false,
        align: "start",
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
