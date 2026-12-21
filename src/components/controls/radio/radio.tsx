"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";

import { useId } from "react";

import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import { Typography } from "#components/primitives/typography";

import type {
  RadioGroupCardProps,
  RadioGroupItemProps,
  RadioGroupPillProps,
  RadioGroupProps,
} from "./types";
import { radioItemVariants } from "./radio.variants";

export const RadioGroupIndicator = RadioGroupPrimitive.Indicator;

/**
 * Accessible radio selection group built on Radix UI RadioGroup.
 */
export function RadioGroup({ ref, className, ...props }: RadioGroupProps) {
  return (
    <RadioGroupPrimitive.Root
      ref={ref}
      data-slot="radio-group"
      className={cn("grid w-full gap-2.5", className)}
      {...props}
    />
  );
}

export function RadioGroupItem({
  ref,
  size = "md",
  isError = false,
  className,
  ...props
}: RadioGroupItemProps) {
  const dotSizeClass =
    size === "sm" ? "size-1.5" : size === "lg" ? "size-2.5" : "size-2";

  return (
    <RadioGroupPrimitive.Item
      ref={ref}
      data-slot="radio-group-item"
      className={cn(
        radioItemVariants({ size }),
        isError && "border-destructive text-destructive-ink",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator
        data-slot="radio-group-indicator"
        className="text-primary flex items-center justify-center"
      >
        <div className={cn("bg-primary rounded-full", dotSizeClass)} />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}

/**
 * Card-styled selectable radio option pairing heading, description, and optional badge.
 */
export function RadioGroupCard({
  ref,
  id: propId,
  value,
  title,
  description,
  badge,
  cardClassName,
  className,
  ...props
}: RadioGroupCardProps) {
  const autoId = useId();
  const id = propId || autoId;

  return (
    <Label
      htmlFor={id}
      data-slot="radio-group-card"
      className={cn(
        "group/radio-card border-line bg-card flex w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all duration-150",
        "hover:border-control hover:bg-section",
        "has-[:focus-visible]:outline-halo has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
        "has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:bg-primary-subtle",
        "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        cardClassName,
      )}
    >
      <div className="pt-0.5">
        <RadioGroupItem
          ref={ref}
          id={id}
          value={value}
          className={className}
          {...props}
        />
      </div>
      <div className="flex flex-1 flex-col gap-0.5">
        <div className="flex items-center justify-between gap-2">
          <Typography<"span">
            as="span"
            className="text-card-foreground text-base font-medium select-none"
          >
            {title}
          </Typography>
          {badge}
        </div>
        {description ? (
          <Typography<"p">
            as="p"
            className="text-caption text-card-foreground-muted leading-relaxed select-none"
          >
            {description}
          </Typography>
        ) : null}
      </div>
    </Label>
  );
}

/**
 * Compact pill radio option with hidden native focusable control.
 */
export function RadioGroupPill({
  ref,
  id: propId,
  value,
  children,
  pillClassName,
  className,
  ...props
}: RadioGroupPillProps) {
  const autoId = useId();
  const id = propId || autoId;

  return (
    <Label
      htmlFor={id}
      data-slot="radio-group-pill"
      className={cn(
        "border-line bg-card text-caption relative inline-flex cursor-pointer items-center justify-center rounded-lg border px-4 py-1.5 font-medium transition-all duration-150 select-none",
        "hover:bg-section hover:border-control",
        "has-[:focus-visible]:outline-halo has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2",
        "has-[[data-state=checked]]:bg-primary has-[[data-state=checked]]:text-primary-foreground has-[[data-state=checked]]:border-primary",
        "has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50",
        pillClassName,
      )}
    >
      <RadioGroupItem
        ref={ref}
        id={id}
        value={value}
        className={cn("sr-only", className)}
        {...props}
      />
      <Typography<"span"> as="span">{children}</Typography>
    </Label>
  );
}
