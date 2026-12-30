"use client";

import type * as React from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type LoaderEffectColor,
  resolveLoaderColorTokens,
} from "./_shared/loader-colors";
import type { LoaderSize } from "../types";
import { loaderSizeConfig } from "../loader.variants";

const CONIC = `${"conic"}-gradient`;
const RADIAL = `${"radial"}-gradient`;

const ringMask = (stops: string) => `${RADIAL}(circle at 50% 50%, ${stops})`;

const RINGS: readonly { id: string; style: React.CSSProperties }[] = [
  {
    id: "outer",
    style: {
      background: `${CONIC}(from 0deg, transparent 0deg, currentColor 90deg, transparent 180deg)`,
      mask: ringMask("transparent 35%, black 37%, black 39%, transparent 41%"),
      WebkitMask: ringMask(
        "transparent 35%, black 37%, black 39%, transparent 41%",
      ),
      opacity: 0.8,
      animationDuration: "3s",
    },
  },
  {
    id: "primary",
    style: {
      background: `${CONIC}(from 0deg, transparent 0deg, currentColor 120deg, color-mix(in srgb, currentColor 50%, transparent) 240deg, transparent 360deg)`,
      mask: ringMask("transparent 42%, black 44%, black 48%, transparent 50%"),
      WebkitMask: ringMask(
        "transparent 42%, black 44%, black 48%, transparent 50%",
      ),
      opacity: 0.95,
      animationDuration: "1.2s",
    },
  },
  {
    id: "counter",
    style: {
      background: `${CONIC}(from 180deg, transparent 0deg, color-mix(in srgb, currentColor 60%, transparent) 45deg, transparent 90deg)`,
      mask: ringMask("transparent 52%, black 54%, black 56%, transparent 58%"),
      WebkitMask: ringMask(
        "transparent 52%, black 54%, black 56%, transparent 58%",
      ),
      opacity: 0.4,
      animationDuration: "4s",
      animationDirection: "reverse",
    },
  },
  {
    id: "accent",
    style: {
      background: `${CONIC}(from 270deg, transparent 0deg, color-mix(in srgb, currentColor 40%, transparent) 20deg, transparent 40deg)`,
      mask: ringMask("transparent 61%, black 62%, black 63%, transparent 64%"),
      WebkitMask: ringMask(
        "transparent 61%, black 62%, black 63%, transparent 64%",
      ),
      opacity: 0.5,
      animationDuration: "3.5s",
    },
  },
];

export interface GyroLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color" | "title"
> {
  /** Primary headline rendered beneath the conic gyro graphic. @defaultValue "Configuring environment..." */
  title?: string | undefined;
  /** Supporting subtitle rendered beneath `title`. @defaultValue "Please wait while we prepare everything for you" */
  subtitle?: string | undefined;
  /** Optical size scale (`"sm" | "md" | "lg"`). @defaultValue "md" */
  size?: LoaderSize | undefined;
  /** Semantic, brand, categorical color role, or `"neutral"`. @defaultValue "primary" */
  color?: LoaderEffectColor | undefined;
  /** Optional spin cycle override in seconds (matches reference behavior). */
  speed?: number | undefined;
  /** Accessible status label announced when copy is omitted. @defaultValue "Loading" */
  label?: string | undefined;
}

/**
 * GyroLoader: Pure replica of the reference 4-ring radially-masked conic gyro
 * donut loader with semantic/categorical color roles and reduced-motion support.
 */
export function GyroLoader({
  title = "Configuring environment...",
  subtitle = "Please wait while we prepare everything for you",
  size = "md",
  color = "primary",
  speed,
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: GyroLoaderProps) {
  const config = loaderSizeConfig[size] ?? loaderSizeConfig.md;
  const tokens = resolveLoaderColorTokens(color, "primary");

  return (
    <div
      ref={ref}
      role="status"
      aria-label={!title && !subtitle ? label : undefined}
      data-slot="loader"
      data-effect="gyro"
      data-color={color}
      className={cn(
        "flex flex-col items-center justify-center p-6 text-center select-none",
        className,
      )}
      style={style}
      {...props}
    >
      {/* 4-Ring Conic Gyro Focal Graphic */}
      <div
        aria-hidden="true"
        className={cn("relative transition-colors", config.container)}
        style={{ color: tokens.base }}
      >
        {RINGS.map((ring) => (
          <div
            key={ring.id}
            className="absolute inset-0 rounded-full motion-safe:animate-spin motion-reduce:animate-pulse"
            style={{
              ...ring.style,
              ...(speed ? { animationDuration: `${speed}s` } : {}),
            }}
          />
        ))}
      </div>

      {/* Structured Status Typography Output */}
      {(title || subtitle) && (
        <div
          aria-live="polite"
          className={cn(
            "mt-6 block text-center transition-opacity duration-200 ease-out",
            config.spacing,
            config.maxWidth,
          )}
        >
          {title && (
            <Typography
              variant="label"
              className={cn(
                config.titleClass,
                "text-foreground-emphasis block leading-snug antialiased",
              )}
            >
              {title}
            </Typography>
          )}
          {subtitle && (
            <Typography
              variant="caption"
              className={cn(
                config.subtitleClass,
                "text-foreground-muted mt-1 block leading-relaxed antialiased",
              )}
            >
              {subtitle}
            </Typography>
          )}
        </div>
      )}
    </div>
  );
}

export default GyroLoader;
