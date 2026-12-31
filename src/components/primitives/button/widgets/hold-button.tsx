"use client";

import type * as React from "react";
import {
  animate,
  AnimatePresence,
  type AnimationPlaybackControls,
  motion,
  type MotionStyle,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { Check, type LucideIcon, Trash2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "../button";
import type { ButtonSize } from "../button.variants";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export type HoldButtonVariant =
  "destructive" | "primary" | "secondary" | "success" | "warning";

export interface HoldButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onAnimationEnd"
> {
  /**
   * Hold duration required to confirm (in milliseconds).
   * @defaultValue 1500
   */
  holdDuration?: number | undefined;
  /**
   * Semantic variant for the resting and completed states.
   * @defaultValue "destructive"
   */
  variant?: HoldButtonVariant | undefined;
  /** Optional custom fill progress color token (for example `"var(--primary)"`). */
  fillColor?: string | undefined;
  /** Initial resting label. */
  label?: string | undefined;
  /** Label shown upon successful completion. */
  completeLabel?: string | undefined;
  /** Custom leading icon. */
  icon?: LucideIcon | undefined;
  /**
   * Button dimension tier.
   * @defaultValue "md"
   */
  size?: ButtonSize | undefined;
  /**
   * Border radius class applied to the button.
   * @defaultValue "rounded-full"
   */
  borderRadius?: "rounded-xs" | "rounded-sm" | "rounded-full" | undefined;
  /** Callback fired once the hold is completed. */
  onComplete?: (() => void) | undefined;
}

const VARIANT_STYLES: Record<
  HoldButtonVariant,
  {
    border: string;
    bg: string;
    text: string;
    fillDefault: string;
    completeBg: string;
    completeText: string;
    completeBorder: string;
    defaultIcon: LucideIcon;
    defaultLabel: string;
    defaultComplete: string;
  }
> = {
  destructive: {
    border: "border-destructive",
    bg: "bg-destructive-subtle hover:bg-destructive-muted",
    text: "text-destructive-ink",
    fillDefault: "color-mix(in oklab, var(--destructive) 32%, transparent)",
    completeBg: "bg-destructive",
    completeText: "text-destructive-foreground",
    completeBorder: "border-destructive",
    defaultIcon: Trash2,
    defaultLabel: "Hold to Delete",
    defaultComplete: "Deleted",
  },
  primary: {
    border: "border-primary",
    bg: "bg-primary-subtle hover:bg-primary-muted",
    text: "text-primary-ink",
    fillDefault: "color-mix(in oklab, var(--primary) 32%, transparent)",
    completeBg: "bg-primary",
    completeText: "text-primary-foreground",
    completeBorder: "border-primary",
    defaultIcon: Check,
    defaultLabel: "Hold to Confirm",
    defaultComplete: "Confirmed",
  },
  secondary: {
    border: "border-secondary",
    bg: "bg-secondary-subtle hover:bg-secondary-muted",
    text: "text-secondary-ink",
    fillDefault: "color-mix(in oklab, var(--secondary-ink) 32%, transparent)",
    completeBg: "bg-secondary",
    completeText: "text-secondary-foreground",
    completeBorder: "border-secondary",
    defaultIcon: Check,
    defaultLabel: "Hold to Continue",
    defaultComplete: "Completed",
  },
  success: {
    border: "border-success",
    bg: "bg-success-subtle hover:bg-success-muted",
    text: "text-success-ink",
    fillDefault: "color-mix(in oklab, var(--success) 32%, transparent)",
    completeBg: "bg-success",
    completeText: "text-success-foreground",
    completeBorder: "border-success",
    defaultIcon: Check,
    defaultLabel: "Hold to Deploy",
    defaultComplete: "Deployed",
  },
  warning: {
    border: "border-warning",
    bg: "bg-warning-subtle hover:bg-warning-muted",
    text: "text-warning-ink",
    fillDefault: "color-mix(in oklab, var(--warning) 32%, transparent)",
    completeBg: "bg-warning",
    completeText: "text-warning-foreground",
    completeBorder: "border-warning",
    defaultIcon: Trash2,
    defaultLabel: "Hold to Reset",
    defaultComplete: "Reset",
  },
};

const SIZE_CONFIG: Record<
  ButtonSize,
  { height: string; minW: string; px: string; text: string; icon: string }
> = {
  xs: {
    height: "h-7",
    minW: "min-w-28",
    px: "px-2.5",
    text: "text-xs font-normal",
    icon: "size-3",
  },
  sm: {
    height: "h-8",
    minW: "min-w-32",
    px: "px-3",
    text: "text-caption font-medium",
    icon: "size-3.5",
  },
  md: {
    height: "h-9",
    minW: "min-w-36",
    px: "px-4",
    text: "text-sm font-medium",
    icon: "size-3.5",
  },
  lg: {
    height: "h-11",
    minW: "min-w-44",
    px: "px-5",
    text: "text-sm font-medium",
    icon: "size-4",
  },
  xl: {
    height: "h-12",
    minW: "min-w-52",
    px: "px-6",
    text: "text-base font-medium",
    icon: "size-4.5",
  },
  "icon-xs": {
    height: "size-7 min-w-7 aspect-square shrink-0",
    minW: "min-w-7",
    px: "p-0",
    text: "text-xs",
    icon: "size-3",
  },
  "icon-sm": {
    height: "size-8 min-w-8 aspect-square shrink-0",
    minW: "min-w-8",
    px: "p-0",
    text: "text-caption",
    icon: "size-3.5",
  },
  "icon-md": {
    height: "size-10 min-w-10 aspect-square shrink-0",
    minW: "min-w-10",
    px: "p-0",
    text: "text-sm",
    icon: "size-3.5",
  },
  "icon-lg": {
    height: "size-12 min-w-12 aspect-square shrink-0",
    minW: "min-w-12",
    px: "p-0",
    text: "text-base",
    icon: "size-4",
  },
  "icon-xs-full": {
    height: "size-7 min-w-7 aspect-square shrink-0",
    minW: "min-w-7",
    px: "p-0",
    text: "text-xs",
    icon: "size-3",
  },
  "icon-sm-full": {
    height: "size-8 min-w-8 aspect-square shrink-0",
    minW: "min-w-8",
    px: "p-0",
    text: "text-caption",
    icon: "size-3.5",
  },
  "icon-md-full": {
    height: "size-10 min-w-10 aspect-square shrink-0",
    minW: "min-w-10",
    px: "p-0",
    text: "text-sm",
    icon: "size-3.5",
  },
  "icon-lg-full": {
    height: "size-12 min-w-12 aspect-square shrink-0",
    minW: "min-w-12",
    px: "p-0",
    text: "text-base",
    icon: "size-4",
  },
  unstyled: {
    height: "h-auto",
    minW: "min-w-0",
    px: "p-0",
    text: "text-sm",
    icon: "size-3.5",
  },
};

/**
 * Confirmation button widget requiring a sustained pointer or keyboard hold
 * before committing an action.
 */
export function HoldButton({
  holdDuration = 1500,
  variant = "destructive",
  fillColor,
  label,
  completeLabel,
  icon,
  size = "md",
  borderRadius = "rounded-full",
  onComplete,
  disabled,
  className,
  ...props
}: HoldButtonProps) {
  const cfg = VARIANT_STYLES[variant];
  const sizeCfg = SIZE_CONFIG[size] ?? SIZE_CONFIG.md;
  const Icon = icon ?? cfg.defaultIcon;
  const initialLabel = label ?? cfg.defaultLabel;
  const doneLabel = completeLabel ?? cfg.defaultComplete;
  const reduceMotion = useReducedMotion() ?? false;

  const [isCompleted, setIsCompleted] = useState(false);
  const progress = useMotionValue(0);
  const widthTransform = useTransform(progress, [0, 1], ["0%", "100%"]);
  const animControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const drainControlsRef = useRef<AnimationPlaybackControls | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    return () => {
      animControlsRef.current?.stop();
      drainControlsRef.current?.stop();
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }
    };
  }, []);

  const startHold = () => {
    if (isCompleted || disabled) return;
    drainControlsRef.current?.stop();
    animControlsRef.current?.stop();
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (reduceMotion) {
      progress.set(1);
      holdTimerRef.current = setTimeout(() => {
        holdTimerRef.current = null;
        setIsCompleted(true);
        onCompleteRef.current?.();
      }, holdDuration);
      return;
    }

    animControlsRef.current = animate(progress, 1, {
      duration: holdDuration / 1000,
      ease: "linear",
      onComplete: () => {
        animControlsRef.current = null;
        setIsCompleted(true);
        onCompleteRef.current?.();
      },
    });
  };

  const cancelHold = () => {
    if (isCompleted) return;
    animControlsRef.current?.stop();
    animControlsRef.current = null;
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }

    if (reduceMotion) {
      progress.set(0);
      return;
    }

    drainControlsRef.current = animate(progress, 0, {
      duration: 0.25,
      ease: "easeOut",
    });
  };

  useEffect(() => {
    if (!disabled) return;
    animControlsRef.current?.stop();
    animControlsRef.current = null;
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (reduceMotion) {
      progress.set(0);
      return;
    }
    drainControlsRef.current = animate(progress, 0, {
      duration: 0.25,
      ease: "easeOut",
    });
  }, [disabled, progress, reduceMotion]);

  return (
    <Button
      type="button"
      variant="unstyled"
      size="unstyled"
      data-slot="hold-button"
      data-completed={isCompleted ? "true" : undefined}
      disabled={disabled}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        startHold();
      }}
      onPointerUp={cancelHold}
      onPointerLeave={cancelHold}
      onPointerCancel={cancelHold}
      onBlur={cancelHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          cancelHold();
        }
      }}
      className={cn(
        "group focus-visible:ring-halo relative inline-flex cursor-pointer items-center justify-center overflow-hidden border font-sans transition-colors duration-150 ease-out outline-none select-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50",
        borderRadius,
        sizeCfg.height,
        sizeCfg.minW,
        sizeCfg.px,
        sizeCfg.text,
        !isCompleted && cn(cfg.border, cfg.bg, cfg.text),
        isCompleted && cn(cfg.completeBorder, cfg.completeBg, cfg.completeText),
        className,
      )}
      {...props}
    >
      {!isCompleted && (
        <motion.div
          aria-hidden="true"
          data-slot="hold-button-fill"
          style={
            {
              width: widthTransform,
              "--zen-button-hold-fill": fillColor ?? cfg.fillDefault,
            } as MotionStyle
          }
          className="zen-button-hold-fill z-base pointer-events-none absolute inset-y-0 left-0"
        />
      )}

      <div className="z-raised relative inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
        <AnimatePresence mode="wait">
          {isCompleted ? (
            <motion.div
              key="complete"
              initial={
                reduceMotion ? { opacity: 1 } : { scale: 0.85, opacity: 0 }
              }
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className="inline-flex items-center gap-1.5 font-medium"
            >
              <Check
                aria-hidden="true"
                className={cn(sizeCfg.icon, "shrink-0")}
              />
              <Typography as="span" color="inherit">
                {doneLabel}
              </Typography>
            </motion.div>
          ) : (
            <motion.div
              key="idle"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : 0.16 }}
              className="inline-flex items-center gap-1.5"
            >
              <Icon
                aria-hidden="true"
                className={cn(
                  sizeCfg.icon,
                  "shrink-0 transition-transform group-hover:scale-105 motion-reduce:transition-none",
                )}
              />
              <Typography as="span" color="inherit">
                {initialLabel}
              </Typography>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Button>
  );
}
