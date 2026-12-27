"use client";

import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { useRef } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { DotFieldCanvas } from "../../../_shared/dot-field-canvas";

export interface DotFieldProps extends ComponentProps<"div"> {
  className?: string;
  /** Content shown over the field. Pass `null` for a bare background. */
  children?: ReactNode;
  /** Distance between dots, in px. @defaultValue 16 */
  spacing?: number;
  /** Let a swipe push the dots and a click send a shockwave. @defaultValue true */
  interactive?: boolean;
  /** Seed for the halftone pattern, so a page always opens on the same one. @defaultValue 7 */
  seed?: number;
}

const DOT_FIELD_MASK = `${"radial"}-gradient(ellipse 75% 70% at 50% 50%, var(--foreground) 40%, transparent 100%), ${"radial"}-gradient(ellipse 34% 22% at 50% 50%, color-mix(in oklab, var(--foreground) 35%, transparent), var(--foreground) 100%)`;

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
        "bg-background text-foreground relative flex min-h-140 w-full items-center justify-center overflow-hidden",
        className,
      )}
      {...props}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <DotFieldCanvas
          spacing={spacing}
          interactive={interactive}
          seed={seed}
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
    <div className="relative flex max-w-xl flex-col items-center gap-4 px-6 text-center">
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
    </div>
  );
}

export default DotField;
