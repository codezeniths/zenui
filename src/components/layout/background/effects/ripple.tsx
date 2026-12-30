import { type ComponentProps, type CSSProperties, memo } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";

export const RIPPLE_NEUTRALS = ["subtle", "foreground"] as const;
export type RippleNeutral = (typeof RIPPLE_NEUTRALS)[number];

export const RIPPLE_VARIANTS = [...RIPPLE_NEUTRALS, ...COLOR_FAMILIES] as const;

export type RippleVariant = RippleNeutral | ColorRole;

const RIPPLE_VARIANT_CLASSES: Record<RippleVariant, string> = {
  subtle: "zen-bg-ripple-subtle",
  foreground: "zen-bg-ripple-foreground",
  primary: "zen-bg-ripple-primary",
  secondary: "zen-bg-ripple-secondary",
  success: "zen-bg-ripple-success",
  warning: "zen-bg-ripple-warning",
  info: "zen-bg-ripple-info",
  destructive: "zen-bg-ripple-destructive",
  rose: "zen-bg-ripple-rose",
  orange: "zen-bg-ripple-orange",
  amber: "zen-bg-ripple-amber",
  gold: "zen-bg-ripple-gold",
  olive: "zen-bg-ripple-olive",
  emerald: "zen-bg-ripple-emerald",
  teal: "zen-bg-ripple-teal",
  cyan: "zen-bg-ripple-cyan",
  indigo: "zen-bg-ripple-indigo",
  violet: "zen-bg-ripple-violet",
  fuchsia: "zen-bg-ripple-fuchsia",
};

const RIPPLE_MASK_STYLE: CSSProperties = {
  maskImage: `${"linear"}-gradient(to bottom, var(--foreground) 35%, transparent 95%)`,
  WebkitMaskImage: `${"linear"}-gradient(to bottom, var(--foreground) 35%, transparent 95%)`,
};

export interface RippleProps extends ComponentProps<"div"> {
  /** Diameter in pixels of the innermost central circle. @defaultValue 210 */
  mainCircleSize?: number;
  /** Maximum opacity of the central wave circle. @defaultValue 0.34 */
  mainCircleOpacity?: number;
  /** Total number of concentric wave ripple rings. @defaultValue 8 */
  numCircles?: number;
  /** Semantic color variant for the ripple wavefronts. @defaultValue "primary" */
  variant?: RippleVariant;
}

/**
 * Acoustic concentric expanding circular ripple waves radiating outwards.
 * Respects `prefers-reduced-motion: reduce` via `background.css`.
 */
export const Ripple = memo(function Ripple({
  mainCircleSize = 210,
  mainCircleOpacity = 0.34,
  numCircles = 8,
  variant = "primary",
  className,
  style,
  ...props
}: RippleProps) {
  return (
    <div
      aria-hidden="true"
      data-effect="ripple"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
      style={{ ...RIPPLE_MASK_STYLE, ...style }}
      {...props}
    >
      {Array.from({ length: numCircles }, (_, i) => {
        const size = mainCircleSize + i * 70;
        const opacity = Math.max(0.05, mainCircleOpacity - i * 0.03);
        const ringStyle = {
          width: `${size}px`,
          height: `${size}px`,
          opacity,
          top: "50%",
          left: "50%",
          "--zen-bg-ring-delay": `${i * 0.08}s`,
        } as CSSProperties;

        return (
          <div
            key={i}
            className={cn(
              "zen-bg-ripple-ring absolute rounded-full border border-solid transition-all duration-300",
              RIPPLE_VARIANT_CLASSES[variant] ?? RIPPLE_VARIANT_CLASSES.primary,
            )}
            style={ringStyle}
          />
        );
      })}
    </div>
  );
});
