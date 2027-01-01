import { cn } from "#lib/cn";
import { Container } from "#components/layout/container";

import { Typography } from "#components/primitives/typography";

import type {
  FormActionsProps,
  FormGridProps,
  FormRowProps,
  FormSectionProps,
} from "./types";

import { Grid } from "#components/layout/grid";

/**
 * Responsive row container for aligning complementary form fields horizontally.
 */
export function FormRow({ className, ref, ...props }: FormRowProps) {
  return (
    <div
      ref={ref}
      data-slot="form-row"
      className={cn(
        "flex w-full flex-col items-stretch gap-4 sm:flex-row sm:items-center",
        className,
      )}
      {...props}
    />
  );
}

/**
 * Grid layout container for structured multi-column forms.
 */
export function FormGrid({
  cols = 2,
  className,
  ref,
  ...props
}: FormGridProps) {
  const colClass = {
    1: "grid-cols-1",
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 sm:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-1 sm:grid-cols-3 lg:grid-cols-6",
    12: "grid-cols-12",
  }[cols];

  return (
    <Grid
      ref={ref}
      cols="none"
      gap="none"
      data-slot="form-grid"
      className={cn("gap-4 sm:gap-5", colClass, className)}
      {...props}
    />
  );
}

/**
 * Logical section grouping with optional title, description, and divider.
 */
export function FormSection({
  title,
  description,
  children,
  className,
  ref,
  ...props
}: FormSectionProps) {
  return (
    <Container<"section">
      as="section"
      ref={ref}
      size="full"
      gutter="none"
      align="stretch"
      border="bottom"
      containerQuery={false}
      data-slot="form-section"
      className={cn("space-y-4 py-3 last:border-b-0", className)}
      {...props}
    >
      {(title || description) && (
        <div className="space-y-1">
          {title && (
            <Typography
              as="h4"
              className="text-foreground-emphasis text-sm font-semibold"
            >
              {title}
            </Typography>
          )}
          {description && (
            <Typography as="p" className="text-foreground-muted text-xs">
              {description}
            </Typography>
          )}
        </div>
      )}
      {children}
    </Container>
  );
}

/**
 * Action toolbar container for submit, reset, and secondary buttons.
 */
export function FormActions({
  align = "right",
  className,
  ref,
  ...props
}: FormActionsProps) {
  const alignClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
    between: "justify-between",
  }[align];

  return (
    <div
      ref={ref}
      data-slot="form-actions"
      className={cn(
        "flex w-full flex-wrap items-center gap-3 pt-4",
        alignClass,
        className,
      )}
      {...props}
    />
  );
}
