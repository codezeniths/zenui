"use client";

import * as CheckboxPrimitive from "@radix-ui/react-checkbox";
import { Check, Minus } from "lucide-react";

import { useId } from "react";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";

import type { CheckboxCardProps, CheckboxProps } from "./types";
import { checkboxVariants } from "./checkbox.variants";

export const CheckboxIndicator = CheckboxPrimitive.Indicator;

const ICON_SIZE_MAP = {
  sm: "size-2.5",
  md: "size-3",
  lg: "size-3.5",
} as const;

/**
 * Accessible checkbox control built on Radix UI Checkbox with indeterminate state
 * support and semantic tint/solid palettes.
 */
export function Checkbox({
  ref,
  shape = "minimal",
  size = "md",
  variant = "solid",
  isError = false,
  className,
  ...props
}: CheckboxProps) {
  const iconSize = ICON_SIZE_MAP[size ?? "md"];

  return (
    <CheckboxPrimitive.Root
      ref={ref}
      data-slot="checkbox"
      data-variant={variant}
      className={cn(
        checkboxVariants({ shape, size, variant }),
        isError && "border-destructive text-destructive-ink",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="flex items-center justify-center text-current transition-none"
      >
        {props.checked === "indeterminate" ? (
          <Minus aria-hidden="true" className={iconSize} strokeWidth={3} />
        ) : (
          <Check aria-hidden="true" className={iconSize} strokeWidth={3} />
        )}
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

/**
 * Selectable card built on `Card` pairing a `Checkbox` with header,
 * optional badge action, body content, and footer slots.
 */
export function CheckboxCard({
  ref,
  id: propId,
  title,
  description,
  badge,
  children,
  footer,
  cardClassName,
  className,
  shape = "minimal",
  size = "md",
  variant = "solid",
  ...props
}: CheckboxCardProps) {
  const autoId = useId();
  const id = propId || autoId;

  return (
    <Card
      variant="default"
      size="default"
      data-slot="checkbox-card"
      data-variant={variant}
      className={cn("w-full transition-colors duration-150", cardClassName)}
    >
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className="pt-0.5">
            <Checkbox
              ref={ref}
              id={id}
              shape={shape}
              size={size}
              variant={variant}
              className={className}
              {...props}
            />
          </div>
          <Label
            htmlFor={id}
            className="flex min-w-0 flex-1 cursor-pointer flex-col items-start gap-1 leading-normal font-normal"
          >
            <CardTitle as="span" className="select-none">
              {title}
            </CardTitle>
            {description ? (
              <CardDescription as="span" className="select-none">
                {description}
              </CardDescription>
            ) : null}
          </Label>
        </div>
        {badge ? <CardAction>{badge}</CardAction> : null}
      </CardHeader>
      {children ? <CardContent>{children}</CardContent> : null}
      {footer ? <CardFooter>{footer}</CardFooter> : null}
    </Card>
  );
}
