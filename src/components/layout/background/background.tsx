import type * as React from "react";

import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";

export type BackgroundVariant =
  | "background"
  | "inset"
  | "section"
  | "section-inset"
  | "sidebar"
  | "sidebar-inset"
  | "card"
  | "card-inset"
  | "dialog"
  | "dialog-inset"
  | "popover"
  | "popover-inset"
  | "glass"
  | "transparent";

export interface BackgroundProps extends React.ComponentProps<"div"> {
  /** Surface depth token preset. @defaultValue "background" */
  variant?: BackgroundVariant | undefined;
  /** Ambient perimeter vignette fading container edges into `--background`. @defaultValue false */
  vignette?: boolean | undefined;
  /** Delegates rendering to the immediate child via Radix UI Slot. @defaultValue false */
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

const backgroundVariants = cva(
  "relative isolate size-full overflow-hidden transition-colors duration-200",
  {
    variants: {
      variant: {
        background: "bg-background text-foreground",
        inset: "bg-inset text-foreground",
        section: "bg-section text-section-foreground",
        "section-inset": "bg-section-inset text-section-foreground",
        sidebar: "bg-sidebar text-sidebar-foreground",
        "sidebar-inset": "bg-sidebar-inset text-sidebar-foreground",
        card: "bg-card text-card-foreground",
        "card-inset": "bg-card-inset text-card-foreground",
        dialog: "bg-dialog text-dialog-foreground",
        "dialog-inset": "bg-dialog-inset text-dialog-foreground",
        popover: "bg-popover text-popover-foreground",
        "popover-inset": "bg-popover-inset text-popover-foreground",
        glass: "glass-panel text-foreground",
        transparent: "bg-transparent text-foreground",
      },
    },
    defaultVariants: {
      variant: "background",
    },
  },
);

/**
 * Polymorphic surface background container coordinating depth tokens and optional
 * perimeter vignette without effect coupling.
 */
export function Background({
  variant = "background",
  vignette = false,
  asChild = false,
  className,
  children,
  ...props
}: BackgroundProps) {
  if (asChild) {
    return (
      <Slot
        data-slot="background"
        data-variant={variant}
        className={cn(backgroundVariants({ variant }), className)}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  return (
    <div
      data-slot="background"
      data-variant={variant}
      className={cn(backgroundVariants({ variant }), className)}
      {...props}
    >
      {vignette ? (
        <div
          aria-hidden="true"
          data-slot="background-vignette"
          className="zen-background-vignette z-base pointer-events-none absolute inset-0"
        />
      ) : null}
      {children}
    </div>
  );
}
