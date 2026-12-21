import type * as React from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface ButtonSpinnerProps extends React.ComponentProps<"svg"> {
  /**
   * Accessible text announcement for screen readers.
   * @defaultValue "Loading..."
   */
  srLabel?: string | undefined;
}

/**
 * Optical SVG loading spinner for buttons with an accessible screen reader label.
 */
export function ButtonSpinner({
  className,
  srLabel = "Loading...",
  ...props
}: ButtonSpinnerProps) {
  return (
    <>
      <svg
        data-slot="button-spinner"
        className={cn("size-4 shrink-0 animate-spin text-current", className)}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        aria-hidden="true"
        {...props}
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      <Typography as="span" className="sr-only">
        {srLabel}
      </Typography>
    </>
  );
}

export interface ButtonGroupProps extends React.ComponentProps<"div"> {
  /**
   * Layout orientation of the button group.
   * @defaultValue "horizontal"
   */
  orientation?: "horizontal" | "vertical" | undefined;
  /**
   * Whether to attach adjacent borders seamlessly.
   * @defaultValue true
   */
  attached?: boolean | undefined;
}

/**
 * Ergonomic container grouping related buttons into a unified control strip.
 */
export function ButtonGroup({
  children,
  className,
  orientation = "horizontal",
  attached = true,
  ...props
}: ButtonGroupProps) {
  return (
    <div
      data-slot="button-group"
      role="group"
      data-orientation={orientation}
      className={cn(
        "inline-flex",
        orientation === "horizontal" ? "flex-row" : "flex-col",
        attached &&
          orientation === "horizontal" &&
          "divide-line -space-x-px divide-x overflow-hidden rounded-lg [&>button]:rounded-none [&>button:first-child]:rounded-l-lg [&>button:last-child]:rounded-r-lg",
        attached &&
          orientation === "vertical" &&
          "divide-line -space-y-px divide-y overflow-hidden rounded-lg [&>button]:rounded-none [&>button:first-child]:rounded-t-lg [&>button:last-child]:rounded-b-lg",
        !attached && "gap-2",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
