import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { loaderSizeConfig, loaderVariants } from "./loader.variants";
import type { LoaderProps } from "./types";

const RINGS = [
  {
    id: "outer",
    r: 44,
    dash: "90 186",
    strokeWidth: 3.5,
    opacity: 0.85,
    duration: "3s",
  },
  {
    id: "primary",
    r: 35,
    dash: "80 140",
    strokeWidth: 4,
    opacity: 1,
    duration: "1.4s",
  },
  {
    id: "counter",
    r: 26,
    dash: "45 118",
    strokeWidth: 3,
    opacity: 0.55,
    duration: "3.6s",
  },
  {
    id: "inner",
    r: 17,
    dash: "28 79",
    strokeWidth: 2.5,
    opacity: 0.45,
    duration: "2.4s",
  },
] as const;

export function Loader({
  title = "Configuring environment...",
  subtitle = "Please wait while we prepare everything for you",
  size = "md",
  color = "primary",
  speed,
  className,
  style,
  ...props
}: LoaderProps) {
  const resolvedSize = size ?? "md";
  const resolvedColor = color ?? "primary";
  const config = loaderSizeConfig[resolvedSize];

  return (
    <div
      role="status"
      data-slot="loader"
      data-color={resolvedColor}
      className={cn(loaderVariants({ color: resolvedColor }), className)}
      style={style}
      {...props}
    >
      <div
        aria-hidden="true"
        className={cn("relative transition-colors", config.container)}
      >
        {RINGS.map((ring) => (
          <svg
            key={ring.id}
            viewBox="0 0 100 100"
            className="absolute inset-0 size-full motion-safe:animate-spin motion-reduce:animate-pulse"
            style={{
              opacity: ring.opacity,
              animationDuration: speed ? `${speed}s` : ring.duration,
              animationDirection: ring.id === "counter" ? "reverse" : "normal",
            }}
          >
            <circle
              cx="50"
              cy="50"
              r={ring.r}
              fill="none"
              stroke="currentColor"
              strokeWidth={ring.strokeWidth}
              strokeLinecap="round"
              strokeDasharray={ring.dash}
            />
          </svg>
        ))}
      </div>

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
