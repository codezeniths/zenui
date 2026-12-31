"use client";

import { Slot, Slottable } from "@radix-ui/react-slot";
import { X } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { BadgeDotProps, BadgeProps, TopicBadgeProps } from "./types";
import { BADGE_DOT_COLORS } from "./constants";
import { badgeVariants } from "./badge.variants";

/**
 * Status indicator dot with optional pinging ring animation.
 */
export function BadgeDot({
  color = "primary",
  pulse = false,
  className,
  ...props
}: BadgeDotProps) {
  const dotColorClass = BADGE_DOT_COLORS[color] ?? "bg-primary";

  return (
    <span
      data-slot="badge-dot"
      aria-hidden="true"
      className={cn("relative flex size-1.5 shrink-0", className)}
      {...props}
    >
      {pulse ? (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inline-flex size-full animate-ping rounded-full opacity-75",
            dotColorClass,
          )}
        />
      ) : null}
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex size-1.5 rounded-full",
          dotColorClass,
        )}
      />
    </span>
  );
}

/**
 * Versatile status, categorical tag, and chip primitive across semantic palettes.
 */
export function Badge({
  variant = "tint",
  color = "primary",
  size = "md",
  shape = "pill",
  asChild = false,
  dot = false,
  pulse = false,
  leftIcon,
  rightIcon,
  removable = false,
  onRemove,
  className,
  children,
  ...props
}: BadgeProps) {
  const classes = cn(badgeVariants({ variant, color, size, shape }), className);
  const dotNode = dot ? <BadgeDot color={color} pulse={pulse} /> : null;
  const leftNode = leftIcon ? (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center"
    >
      {leftIcon}
    </span>
  ) : null;
  const rightNode = rightIcon ? (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center"
    >
      {rightIcon}
    </span>
  ) : null;
  const removeNode = removable ? (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      data-slot="badge-remove"
      onClick={(e) => {
        e.stopPropagation();
        onRemove?.();
      }}
      className="hover:bg-highlight -mr-1 ml-0.5 inline-flex size-3.5 cursor-pointer items-center justify-center rounded-full transition-colors"
      aria-label="Remove badge"
    >
      <X aria-hidden="true" className="size-2.5" strokeWidth={2.5} />
    </Button>
  ) : null;

  if (asChild) {
    return (
      <Slot
        data-slot="badge"
        data-variant={variant}
        data-color={color}
        className={classes}
        {...props}
      >
        {dotNode}
        {leftNode}
        <Slottable>{children}</Slottable>
        {rightNode}
        {removeNode}
      </Slot>
    );
  }

  return (
    <Typography<"span">
      as="span"
      variant="unstyled"
      color="inherit"
      data-slot="badge"
      data-variant={variant}
      data-color={color}
      className={classes}
      {...props}
    >
      {dotNode}
      {leftNode}
      {children}
      {rightNode}
      {removeNode}
    </Typography>
  );
}

/**
 * Categorical badge paired with a numerical counter or frequency indicator.
 */
export function TopicBadge({
  label,
  count,
  variant = "outline",
  color = "primary",
  size = "md",
  shape = "pill",
  className,
  countClassName,
  ...badgeProps
}: TopicBadgeProps) {
  return (
    <div
      data-slot="topic-badge"
      className={cn(
        "inline-flex items-center justify-center gap-1.5",
        className,
      )}
    >
      <Badge
        variant={variant}
        color={color}
        size={size}
        shape={shape}
        {...badgeProps}
      >
        {label}
      </Badge>
      <Typography
        as="span"
        aria-hidden="true"
        data-slot="topic-badge-separator"
        className="text-foreground-subtle inline-flex items-center justify-center font-mono text-xs leading-none select-none"
      >
        ×
      </Typography>
      <Typography
        as="span"
        data-slot="topic-badge-count"
        className={cn(
          "text-foreground-muted inline-flex items-center justify-center font-mono text-xs leading-none font-medium tabular-nums",
          countClassName,
        )}
      >
        {count}
      </Typography>
    </div>
  );
}
