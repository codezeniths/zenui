import type { ComponentProps, CSSProperties } from "react";
import { memo } from "react";

import { cn } from "#lib/cn";

export type RippleVariant = "primary" | "secondary" | "subtle" | "foreground";

const RIPPLE_VARIANT_CLASSES: Record<RippleVariant, string> = {
  primary: "zen-bg-ripple-primary",
  secondary: "zen-bg-ripple-secondary",
  subtle: "zen-bg-ripple-subtle",
  foreground: "zen-bg-ripple-foreground",
};

const RIPPLE_MASK_STYLE: CSSProperties = {
  maskImage: `${"linear"}-gradient(to bottom, var(--foreground) 35%, transparent 95%)`,
  WebkitMaskImage: `${"linear"}-gradient(to bottom, var(--foreground) 35%, transparent 95%)`,
};

export interface RippleProps extends ComponentProps<"div"> {
  /** Diameter in pixels of the innermost central circle. @defaultValue 210 */
  mainCircleSize?: number;
  /** Maximum opacity of the central wave circle. @defaultValue 0.28 */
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
  mainCircleOpacity = 0.28,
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
        const opacity = Math.max(0.04, mainCircleOpacity - i * 0.03);
        const ringStyle = {
          width: `${size}px`,
          height: `${size}px`,
          opacity,
          top: "50%",
          left: "50%",
          "--zen-bg-ring-delay": `${i * 0.06}s`,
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
