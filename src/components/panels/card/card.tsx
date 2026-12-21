import type * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import { type CardVariantProps, cardVariants } from "./card.variants";

export interface CardOwnProps extends CardVariantProps {
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type CardProps = CardOwnProps &
  Omit<React.ComponentProps<"div">, keyof CardOwnProps>;

export function Card({
  asChild = false,
  variant = "default",
  size = "default",
  radius = "default",
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="card"
      data-size={size}
      data-variant={variant}
      data-interactive={interactive ? "true" : undefined}
      className={cn(
        cardVariants({ variant, size, radius, interactive }),
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export interface CardHeaderProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export function CardHeader({
  asChild = false,
  className,
  children,
  ...props
}: CardHeaderProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="card-header"
      className={cn(
        "zen-card-header group/card-header @container/card-header grid auto-rows-min items-start gap-1.5",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export interface CardTitleOwnProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "div" | "span" | undefined;
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type CardTitleProps = CardTitleOwnProps &
  Omit<React.ComponentProps<"h3">, keyof CardTitleOwnProps | "color">;

export function CardTitle({
  as = "h3",
  asChild = false,
  className,
  children,
  ...props
}: CardTitleProps) {
  const classes = cn(
    "font-sans text-base leading-snug font-semibold text-card-foreground tracking-tight select-none",
    "group-data-[size=sm]/card:text-sm",
    "group-data-[size=lg]/card:text-h5",
    className,
  );

  if (asChild) {
    return (
      <Slot data-slot="card-title" className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Typography<"h3">
      as={as}
      variant="unstyled"
      data-slot="card-title"
      className={classes}
      {...props}
    >
      {children}
    </Typography>
  );
}

export interface CardDescriptionOwnProps {
  as?: "p" | "span" | "div" | undefined;
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type CardDescriptionProps = CardDescriptionOwnProps &
  Omit<React.ComponentProps<"p">, keyof CardDescriptionOwnProps | "color">;

export function CardDescription({
  as = "p",
  asChild = false,
  className,
  children,
  ...props
}: CardDescriptionProps) {
  const classes = cn(
    "font-sans text-sm text-card-foreground-muted leading-relaxed",
    "group-data-[size=sm]/card:text-caption",
    "group-data-[size=lg]/card:text-base",
    className,
  );

  if (asChild) {
    return (
      <Slot data-slot="card-description" className={classes} {...props}>
        {children}
      </Slot>
    );
  }

  return (
    <Typography<"p">
      as={as}
      variant="unstyled"
      data-slot="card-description"
      className={classes}
      {...props}
    >
      {children}
    </Typography>
  );
}

export interface CardActionProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export function CardAction({
  asChild = false,
  className,
  children,
  ...props
}: CardActionProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 inline-flex items-center gap-2 self-start justify-self-end",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export interface CardContentProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export function CardContent({
  asChild = false,
  className,
  children,
  ...props
}: CardContentProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="card-content"
      className={cn("zen-card-content flex-1", className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export interface CardFooterProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
}

export function CardFooter({
  asChild = false,
  className,
  children,
  ...props
}: CardFooterProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="card-footer"
      className={cn(
        "zen-card-footer border-line bg-card-inset text-card-foreground mt-auto flex items-center gap-3 border-t",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
