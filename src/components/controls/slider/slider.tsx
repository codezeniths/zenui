"use client";

import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  sliderRangeVariants,
  sliderThumbVariants,
  sliderTrackVariants,
} from "./slider.variants";
import type { SliderProps } from "./types";

export const SliderTrack = SliderPrimitive.Track;
export const SliderRange = SliderPrimitive.Range;
export const SliderThumb = SliderPrimitive.Thumb;

/**
 * Accessible range slider built on Radix UI Slider with multi-thumb and step mark support.
 */
export function Slider({
  ref,
  defaultValue,
  value,
  min = 0,
  max = 100,
  marks,
  trackClassName,
  rangeClassName,
  thumbClassName,
  className,
  orientation = "horizontal",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  ...props
}: SliderProps & {
  ref?: React.Ref<React.ComponentRef<typeof SliderPrimitive.Root>>;
}) {
  const thumbValues = React.useMemo(() => {
    if (Array.isArray(value)) return value;
    if (Array.isArray(defaultValue)) return defaultValue;
    return [min];
  }, [value, defaultValue, min]);

  const span = max - min;

  return (
    <div className="relative w-full">
      <SliderPrimitive.Root
        ref={ref}
        data-slot="slider"
        min={min}
        max={max}
        orientation={orientation}
        defaultValue={defaultValue}
        value={value}
        className={cn(
          "relative flex w-full touch-none items-center select-none",
          orientation === "vertical"
            ? "h-full min-h-40 w-auto flex-col"
            : "h-5 w-full",
          props.disabled && "cursor-not-allowed opacity-50",
          className,
        )}
        {...props}
      >
        <SliderPrimitive.Track
          data-slot="slider-track"
          className={cn(sliderTrackVariants(), trackClassName)}
        >
          <SliderPrimitive.Range
            data-slot="slider-range"
            className={cn(sliderRangeVariants(), rangeClassName)}
          />
        </SliderPrimitive.Track>

        {thumbValues.map((_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            data-slot="slider-thumb"
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-describedby={ariaDescribedBy}
            className={cn(sliderThumbVariants(), thumbClassName)}
          />
        ))}
      </SliderPrimitive.Root>

      {marks && marks.length > 0 && orientation === "horizontal" && span > 0 ? (
        <div
          data-slot="slider-marks"
          className="relative mt-2 flex w-full justify-between select-none"
        >
          {marks.map((mark) => {
            const percent = ((mark.value - min) / span) * 100;
            return (
              <div
                key={mark.value}
                className="absolute flex -translate-x-1/2 flex-col items-center"
                style={{ left: `${Math.max(0, Math.min(100, percent))}%` }}
              >
                <div className="bg-control h-1 w-px" />
                {mark.label ? (
                  <Typography<"span">
                    as="span"
                    className="text-fineprint text-foreground-muted mt-1 font-mono"
                  >
                    {mark.label}
                  </Typography>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
