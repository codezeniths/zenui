"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useRef } from "react";

import { cn, COLOR_FAMILIES, type ColorRole } from "#lib/cn";
import { Container } from "#components/layout/container";
import { Typography } from "#components/primitives/typography";

import { DotFieldCanvas } from "../../../_shared/dot-field-canvas";

export const DOT_FIELD_NEUTRALS = ["default", "subtle", "muted"] as const;
export type DotFieldNeutral = (typeof DOT_FIELD_NEUTRALS)[number];

export const DOT_FIELD_VARIANTS = [
  ...DOT_FIELD_NEUTRALS,
  ...COLOR_FAMILIES,
] as const;

export type DotFieldVariant = DotFieldNeutral | ColorRole;

const DOT_FIELD_COLOR_VARS: Record<DotFieldVariant, string | null> = {
  default: null,
  subtle: "--control",
  muted: "--foreground-muted",
  primary: "--primary",
  secondary: "--secondary-ink-muted",
  success: "--success",
  warning: "--warning",
  info: "--info",
  destructive: "--destructive",
  rose: "--rose",
  orange: "--orange",
  amber: "--amber",
  gold: "--gold",
  olive: "--olive",
  emerald: "--emerald",
  teal: "--teal",
  cyan: "--cyan",
  indigo: "--indigo",
  violet: "--violet",
  fuchsia: "--fuchsia",
};

export interface DotFieldProps extends ComponentProps<"div"> {
  className?: string;
  /** Content shown over the field. Pass `null` for a bare background. */
  children?: ReactNode;
  /** Semantic color role for the halftone dots. @defaultValue "default" */
  variant?: DotFieldVariant;
  /** Distance between dots, in px. @defaultValue 16 */
  spacing?: number;
  /** Let a swipe push the dots and a click send a shockwave. @defaultValue true */
  interactive?: boolean;
  /** Seed for the halftone pattern, so a page always opens on the same one. @defaultValue 7 */
  seed?: number;
}

const DOT_FIELD_MASK = `${"radial"}-gradient(ellipse 78% 74% at 50% 50%, var(--foreground) 42%, transparent 100%), ${"radial"}-gradient(ellipse 34% 22% at 50% 50%, color-mix(in oklab, var(--foreground) 35%, transparent), var(--foreground) 100%)`;

const MASK_CANVAS_STYLE: CSSProperties = {
  maskImage: DOT_FIELD_MASK,
  WebkitMaskImage: DOT_FIELD_MASK,
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

/**
 * Interactive halftone dot membrane driven by seeded gradient noise and a
 * coupled spring lattice via the shared `DotFieldCanvas` helper.
 * Respects `prefers-reduced-motion`.
 */
export function DotField({
  className,
  children,
  variant = "default",
  spacing = 16,
  interactive = true,
  seed = 7,
  ref,
  ...props
}: DotFieldProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);

  const setRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") {
      ref(node);
    } else if (ref) {
      ref.current = node;
    }
  };

  return (
    <div
      ref={setRef}
      data-effect="dot-field"
      className={cn(
        "bg-background text-foreground relative flex size-full items-center justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <DotFieldCanvas
          spacing={spacing}
          interactive={interactive}
          seed={seed}
          colorVarName={DOT_FIELD_COLOR_VARS[variant] ?? null}
          interactionRef={rootRef}
          style={MASK_CANVAS_STYLE}
        />
      </div>
      {children === undefined ? <DefaultContent /> : children}
    </div>
  );
}

function DefaultContent() {
  return (
    <Container
      size="xl"
      gutter="none"
      containerQuery={false}
      className="flex flex-col items-center gap-4 px-6 text-center"
    >
      <Typography
        as="h2"
        variant="h2"
        className="text-foreground-emphasis tracking-tight"
      >
        Leave a mark
      </Typography>
      <Typography variant="lead" className="text-foreground-muted max-w-sm">
        A halftone membrane. Swipe fast to leave a wake, click to send a
        shockwave through it.
      </Typography>
    </Container>
  );
}

export default DotField;
