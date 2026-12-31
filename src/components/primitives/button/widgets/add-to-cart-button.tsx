"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "../button";
import type { ButtonSize } from "../button.variants";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface AddToCartButtonProps {
  /** Controlled item count. */
  quantity?: number | undefined;
  /**
   * Initial quantity.
   * @defaultValue 0
   */
  defaultQuantity?: number | undefined;
  /**
   * Maximum allowed quantity.
   * @defaultValue 99
   */
  max?: number | undefined;
  /**
   * Resting button label.
   * @defaultValue "Add to Cart"
   */
  label?: string | undefined;
  /**
   * Button dimension tier.
   * @defaultValue "md"
   */
  size?: ButtonSize | undefined;
  /**
   * Border radius class applied to the stepper shell.
   * @defaultValue "rounded-full"
   */
  borderRadius?: "rounded-xs" | "rounded-sm" | "rounded-full" | undefined;
  onQuantityChange?: ((quantity: number) => void) | undefined;
  className?: string | undefined;
}

const STEPPER_SIZES: Record<
  ButtonSize,
  { container: string; btn: string; icon: string; count: string }
> = {
  xs: {
    container: "h-7 px-1 gap-1",
    btn: "size-5",
    icon: "size-2.5",
    count: "w-4 text-xs",
  },
  sm: {
    container: "h-8 px-1.5 gap-1.5",
    btn: "size-6",
    icon: "size-3",
    count: "w-5 text-xs",
  },
  md: {
    container: "h-10 px-2 gap-2",
    btn: "size-7",
    icon: "size-3.5",
    count: "w-6 text-sm",
  },
  lg: {
    container: "h-12 px-2.5 gap-2.5",
    btn: "size-8",
    icon: "size-4",
    count: "w-7 text-base",
  },
  xl: {
    container: "h-14 px-3 gap-3",
    btn: "size-9",
    icon: "size-4.5",
    count: "w-8 text-h6",
  },
  "icon-xs": {
    container: "h-7 px-1 gap-1",
    btn: "size-5",
    icon: "size-2.5",
    count: "w-4 text-xs",
  },
  "icon-sm": {
    container: "h-8 px-1.5 gap-1.5",
    btn: "size-6",
    icon: "size-3",
    count: "w-5 text-xs",
  },
  "icon-md": {
    container: "h-10 px-2 gap-2",
    btn: "size-7",
    icon: "size-3.5",
    count: "w-6 text-sm",
  },
  "icon-lg": {
    container: "h-12 px-2.5 gap-2.5",
    btn: "size-8",
    icon: "size-4",
    count: "w-7 text-base",
  },
  "icon-xs-full": {
    container: "h-7 px-1 gap-1",
    btn: "size-5",
    icon: "size-2.5",
    count: "w-4 text-xs",
  },
  "icon-sm-full": {
    container: "h-8 px-1.5 gap-1.5",
    btn: "size-6",
    icon: "size-3",
    count: "w-5 text-xs",
  },
  "icon-md-full": {
    container: "h-10 px-2 gap-2",
    btn: "size-7",
    icon: "size-3.5",
    count: "w-6 text-sm",
  },
  "icon-lg-full": {
    container: "h-12 px-2.5 gap-2.5",
    btn: "size-8",
    icon: "size-4",
    count: "w-7 text-base",
  },
  unstyled: {
    container: "h-auto p-0 gap-1",
    btn: "size-6",
    icon: "size-3",
    count: "w-5 text-xs",
  },
};

/**
 * Action button widget that morphs into an interactive quantity stepper
 * once an item is added.
 */
export function AddToCartButton({
  quantity: controlledQuantity,
  defaultQuantity = 0,
  max = 99,
  label = "Add to Cart",
  size = "md",
  borderRadius = "rounded-full",
  onQuantityChange,
  className,
}: AddToCartButtonProps) {
  const [internalQuantity, setInternalQuantity] = useState(defaultQuantity);
  const reduceMotion = useReducedMotion() ?? false;
  const qty = Math.min(
    max,
    Math.max(0, controlledQuantity ?? internalQuantity),
  );
  const cfg = STEPPER_SIZES[size] ?? STEPPER_SIZES.md;

  const updateQuantity = (next: number) => {
    const clamped = Math.min(max, Math.max(0, next));
    if (controlledQuantity === undefined) {
      setInternalQuantity(clamped);
    }
    onQuantityChange?.(clamped);
  };

  return (
    <div
      data-slot="add-to-cart-button"
      className={cn("inline-flex items-center justify-center", className)}
    >
      <AnimatePresence mode="wait">
        {qty === 0 ? (
          <Button
            key="add"
            variant="primary"
            size={size}
            radius={
              borderRadius === "rounded-full"
                ? "full"
                : borderRadius === "rounded-xs"
                  ? "xs"
                  : "sm"
            }
            leftIcon={
              <ShoppingCart aria-hidden="true" className="size-4 shrink-0" />
            }
            onClick={() => updateQuantity(1)}
          >
            <Typography as="span" color="inherit" className="whitespace-nowrap">
              {label}
            </Typography>
          </Button>
        ) : (
          <motion.div
            key="stepper"
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: "easeOut" }}
            className={cn(
              "border-primary bg-primary-subtle text-primary-ink inline-flex items-center border select-none",
              borderRadius,
              cfg.container,
            )}
          >
            <Button
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={() => updateQuantity(qty - 1)}
              className={cn(
                "text-primary-ink hover:bg-primary-muted flex cursor-pointer items-center justify-center rounded-full p-0 transition-colors",
                cfg.btn,
              )}
              aria-label="Decrease quantity"
            >
              {qty === 1 ? (
                <Trash2 aria-hidden="true" className={cfg.icon} />
              ) : (
                <Minus aria-hidden="true" className={cfg.icon} />
              )}
            </Button>

            <Typography
              as="span"
              color="inherit"
              className={cn(
                "text-center font-mono font-bold tabular-nums",
                cfg.count,
              )}
            >
              {qty}
            </Typography>

            <Button
              type="button"
              variant="unstyled"
              size="unstyled"
              disabled={qty >= max}
              onClick={() => updateQuantity(qty + 1)}
              className={cn(
                "text-primary-ink hover:bg-primary-muted flex cursor-pointer items-center justify-center rounded-full p-0 transition-colors disabled:opacity-40",
                cfg.btn,
              )}
              aria-label="Increase quantity"
            >
              <Plus aria-hidden="true" className={cfg.icon} />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
