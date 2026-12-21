import {
  type ComponentType,
  createElement,
  type CSSProperties,
  type SVGProps,
} from "react";
import {
  LoaderCircle,
  LoaderPinwheel,
  Loader as LucideLoader,
} from "lucide-react";

import { cn } from "#lib/cn";

import type {
  BarsSpinnerProps,
  BaseSpinnerProps,
  DotShimmerSpinnerProps,
  DotWaveSpinnerProps,
  PulseSpinnerProps,
  SpinnerProps,
} from "./types";
import {
  barVariants,
  colorVariants,
  dotVariants,
  iconSpinnerVariants,
  pxSizeMap,
  resolveSpeedDuration,
} from "./spinner.variants";

const iconMap = {
  loader: LucideLoader,
  loaderCircle: LoaderCircle,
  loaderPinwheel: LoaderPinwheel,
} as const;

function IconSpinner({
  variant = "loaderCircle",
  size = "default",
  color = "current",
  speed = "normal",
  className,
  label = "Loading",
  ...props
}: {
  variant?: "loader" | "loaderCircle" | "loaderPinwheel" | undefined;
} & BaseSpinnerProps) {
  const IconComponent = iconMap[variant];
  const duration = resolveSpeedDuration(speed);

  return createElement(
    IconComponent as ComponentType<
      SVGProps<SVGSVGElement> & {
        "data-slot"?: string;
        "data-variant"?: string;
      }
    >,
    {
      role: "status",
      "aria-label": label,
      "data-slot": "spinner",
      "data-variant": variant,
      className: cn(iconSpinnerVariants({ variant, size, color }), className),
      style: { "--spinner-speed": `${duration}s` } as CSSProperties,
      ...props,
    },
  );
}

function DotWaveSpinner({
  size = "default",
  color = "current",
  speed = "normal",
  count = 3,
  className,
  innerClassName,
  label = "Loading",
  ...props
}: BaseSpinnerProps & DotWaveSpinnerProps) {
  const duration = resolveSpeedDuration(speed);
  const gap = size === "xs" || size === "sm" ? "4px" : "6px";

  return (
    <div
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-variant="dotWave"
      className={cn(
        "inline-flex items-center",
        colorVariants[color],
        className,
      )}
      style={{ gap }}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "zen-spinner-dot-wave shrink-0 rounded-full bg-current",
            dotVariants({ size }),
            innerClassName,
          )}
          style={
            {
              "--spinner-speed": `${duration}s`,
              animationDelay: `${i * (duration / (count + 1.5))}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function DotShimmerSpinner({
  size = "default",
  color = "current",
  speed = "normal",
  count = 3,
  className,
  innerClassName,
  label = "Loading",
  ...props
}: BaseSpinnerProps & DotShimmerSpinnerProps) {
  const duration = resolveSpeedDuration(speed);
  const gap = size === "xs" || size === "sm" ? "4px" : "6px";

  return (
    <div
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-variant="dotShimmer"
      className={cn(
        "inline-flex items-center",
        colorVariants[color],
        className,
      )}
      style={{ gap }}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "zen-spinner-dot-shimmer shrink-0 rounded-full bg-current",
            dotVariants({ size }),
            innerClassName,
          )}
          style={
            {
              "--spinner-speed": `${duration}s`,
              animationDelay: `${i * (duration / (count * 1.5))}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function PulseSpinner({
  size = "default",
  color = "current",
  speed = "normal",
  rings = 3,
  className,
  innerClassName,
  label = "Loading",
  ...props
}: BaseSpinnerProps & PulseSpinnerProps) {
  const px = pxSizeMap[size];
  const duration = resolveSpeedDuration(speed) * 1.4;

  return (
    <div
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-variant="pulse"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center",
        colorVariants[color],
        className,
      )}
      style={{ width: px, height: px }}
      {...props}
    >
      <div
        className={cn(
          "z-raised absolute rounded-full bg-current opacity-90",
          innerClassName,
        )}
        style={{ width: px * 0.32, height: px * 0.32 }}
      />
      {Array.from({ length: rings }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "zen-spinner-pulse absolute inset-0 rounded-full border-2 border-current",
            innerClassName,
          )}
          style={
            {
              "--spinner-speed": `${duration}s`,
              animationDelay: `${i * (duration / rings)}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

function BarsSpinner({
  size = "default",
  color = "current",
  speed = "normal",
  count = 4,
  className,
  innerClassName,
  label = "Loading",
  ...props
}: BaseSpinnerProps & BarsSpinnerProps) {
  const duration = resolveSpeedDuration(speed);
  const gap = size === "xs" || size === "sm" ? "2px" : "3px";

  return (
    <div
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-variant="bars"
      className={cn(
        "inline-flex shrink-0 items-end",
        colorVariants[color],
        className,
      )}
      style={{ gap }}
      {...props}
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "zen-spinner-bar bg-current",
            barVariants({ size }),
            innerClassName,
          )}
          style={
            {
              "--spinner-speed": `${duration}s`,
              animationDelay: `${i * (duration / (count * 2))}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Spinner({
  variant = "loaderCircle",
  size = "default",
  color = "current",
  speed = "normal",
  label = "Loading",
  className,
  ...rest
}: SpinnerProps) {
  const common = { size, color, speed, className, label };

  switch (variant) {
    case "loader":
    case "loaderCircle":
    case "loaderPinwheel":
      return <IconSpinner variant={variant} {...common} {...rest} />;
    case "dotShimmer":
      return <DotShimmerSpinner {...common} {...rest} />;
    case "dotWave":
      return <DotWaveSpinner {...common} {...rest} />;
    case "pulse":
      return <PulseSpinner {...common} {...rest} />;
    case "bars":
      return <BarsSpinner {...common} {...rest} />;
    default:
      return null;
  }
}

export type SpinnerCircleProps = BaseSpinnerProps;
export type SpinnerPinwheelProps = BaseSpinnerProps;
export type SpinnerLoaderProps = BaseSpinnerProps;
export type SpinnerDotsProps = BaseSpinnerProps & DotWaveSpinnerProps;
export type SpinnerDotWaveProps = BaseSpinnerProps & DotWaveSpinnerProps;
export type SpinnerDotShimmerProps = BaseSpinnerProps & DotShimmerSpinnerProps;
export type SpinnerPulseProps = BaseSpinnerProps & PulseSpinnerProps;
export type SpinnerBarsProps = BaseSpinnerProps & BarsSpinnerProps;

export function SpinnerCircle(props: SpinnerCircleProps) {
  return <Spinner variant="loaderCircle" {...props} />;
}

export function SpinnerPinwheel(props: SpinnerPinwheelProps) {
  return <Spinner variant="loaderPinwheel" {...props} />;
}

export function SpinnerLoader(props: SpinnerLoaderProps) {
  return <Spinner variant="loader" {...props} />;
}

export function SpinnerDots(props: SpinnerDotsProps) {
  return <Spinner variant="dotWave" {...props} />;
}

export const SpinnerDotWave = SpinnerDots;

export function SpinnerDotShimmer(props: SpinnerDotShimmerProps) {
  return <Spinner variant="dotShimmer" {...props} />;
}

export function SpinnerPulse(props: SpinnerPulseProps) {
  return <Spinner variant="pulse" {...props} />;
}

export function SpinnerBars(props: SpinnerBarsProps) {
  return <Spinner variant="bars" {...props} />;
}
