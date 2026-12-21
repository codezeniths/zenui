import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  BentoCardProps,
  GridBentoProps,
  GridItemProps,
  GridProps,
} from "./types";
import { gridItemVariants, gridVariants } from "./grid.variants";

/**
 * Responsive CSS Grid container supporting explicit columns, gaps, and auto-fit tracks.
 */
export function Grid({
  cols,
  gap,
  flow,
  align,
  autoFit,
  minItemWidth = "260px",
  style,
  className,
  children,
  ...props
}: GridProps) {
  const autoFitStyle = autoFit
    ? {
        gridTemplateColumns:
          "repeat(auto-fit, minmax(" + minItemWidth + ", 1fr))",
        ...style,
      }
    : style;

  return (
    <div
      data-slot="grid"
      className={cn(
        gridVariants({
          cols: autoFit ? "none" : cols,
          gap,
          flow,
          align,
        }),
        className,
      )}
      style={autoFitStyle}
      {...props}
    >
      {children}
    </div>
  );
}

export function GridItem({
  colSpan,
  rowSpan,
  bento,
  className,
  children,
  ...props
}: GridItemProps) {
  return (
    <div
      data-slot="grid-item"
      className={cn(gridItemVariants({ colSpan, rowSpan, bento }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function GridBento({
  cols = 3,
  gap = "md",
  className,
  children,
  ...props
}: GridBentoProps) {
  return (
    <Grid
      data-slot="grid-bento"
      cols={cols}
      gap={gap}
      className={cn("zen-grid-bento", className)}
      {...props}
    >
      {children}
    </Grid>
  );
}

export function BentoCard({
  bento = "default",
  title,
  description,
  graphic,
  action,
  className,
  children,
  ...props
}: BentoCardProps) {
  return (
    <div
      data-slot="bento-card"
      className={cn(
        "group border-line bg-card hover:border-control relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 transition-all duration-200",
        gridItemVariants({ bento }),
        className,
      )}
      {...props}
    >
      {graphic ? (
        <div
          data-slot="bento-graphic"
          className="relative mb-4 w-full overflow-hidden rounded-lg"
        >
          {graphic}
        </div>
      ) : null}

      <div className="z-raised relative space-y-1.5">
        {title ? (
          <Typography<"h3">
            as="h3"
            variant="text"
            data-slot="bento-title"
            className="text-card-foreground font-sans text-base font-semibold"
          >
            {title}
          </Typography>
        ) : null}
        {description ? (
          <Typography<"p">
            as="p"
            variant="text"
            data-slot="bento-description"
            className="text-card-foreground-muted font-sans text-xs leading-relaxed"
          >
            {description}
          </Typography>
        ) : null}
      </div>

      {children ? (
        <div className="z-raised relative mt-4">{children}</div>
      ) : null}

      {action ? (
        <div className="z-raised border-line relative mt-4 border-t pt-2">
          {action}
        </div>
      ) : null}
    </div>
  );
}
