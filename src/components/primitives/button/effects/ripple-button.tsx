"use client";

import type * as React from "react";
import {
  type MouseEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button, type ButtonProps } from "../button";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { ButtonSpinner } from "../button-elements";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

interface RippleItem {
  x: number;
  y: number;
  size: number;
  key: number;
  color: string;
  duration: string;
  opacity: number;
}

export interface RippleButtonProps extends ButtonProps {
  /**
   * Color of the expanding click-origin ripple wave.
   * Defaults to a semantic `color-mix` derived from the active button variant.
   */
  rippleColor?: string | undefined;
  /**
   * Duration of the ripple expansion (e.g. `"600ms"` or `"0.6s"`).
   * @defaultValue "600ms"
   */
  rippleDuration?: string | undefined;
  /**
   * Peak opacity of the ripple wave.
   * @defaultValue 0.45
   */
  rippleOpacity?: number | undefined;
}

const SPINNER_SIZE_CLASSES: Record<string, string> = {
  xs: "size-3",
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
  xl: "size-5",
};

function parseDurationMs(value: string): number {
  const numeric = Number.parseFloat(value);
  if (!Number.isFinite(numeric) || numeric <= 0) return 600;
  return value.trim().endsWith("ms") || !value.trim().endsWith("s")
    ? numeric
    : numeric * 1000;
}

function getDefaultRippleColor(variant: ButtonProps["variant"]): string {
  switch (variant) {
    case "primary":
    case "secondary":
    case "destructive":
    case "success":
    case "warning":
    case "info":
      return `color-mix(in oklab, var(--${variant}-foreground) 45%, transparent)`;
    default:
      return "color-mix(in oklab, var(--primary) 30%, transparent)";
  }
}

/**
 * Tactile button effect emitting a radial click-origin ripple wave while
 * cleaning up all pending timers on unmount and honoring reduced motion.
 */
export function RippleButton({
  children,
  className,
  rippleColor,
  rippleDuration = "600ms",
  rippleOpacity = 0.45,
  onClick,
  variant = "primary",
  size = "md",
  radius,
  isLoading = false,
  loadingText,
  leftIcon,
  rightIcon,
  spinner,
  disabled,
  asChild = false,
  type = "button",
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Array<RippleItem>>([]);
  const nextKeyRef = useRef(0);
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());

  const resolvedRippleColor = rippleColor ?? getDefaultRippleColor(variant);
  const resolvedSpinnerClass =
    SPINNER_SIZE_CLASSES[size ?? "md"] ?? SPINNER_SIZE_CLASSES.md;

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const timer of timers) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const spawnRipple = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      if (
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }

      const rect = event.currentTarget.getBoundingClientRect();
      const rippleSize = Math.max(rect.width, rect.height, 24);
      const x = event.clientX - rect.left - rippleSize / 2;
      const y = event.clientY - rect.top - rippleSize / 2;

      nextKeyRef.current += 1;
      const key = nextKeyRef.current;

      setRipples((prev) => [
        ...prev,
        {
          x,
          y,
          size: rippleSize,
          key,
          color: resolvedRippleColor,
          duration: rippleDuration,
          opacity: rippleOpacity,
        },
      ]);

      const timer = setTimeout(() => {
        timersRef.current.delete(timer);
        setRipples((prev) => prev.filter((item) => item.key !== key));
      }, parseDurationMs(rippleDuration));

      timersRef.current.add(timer);
    },
    [resolvedRippleColor, rippleDuration, rippleOpacity],
  );

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return;
    if (!asChild) {
      spawnRipple(event);
    }
    onClick?.(event);
  };

  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      radius={radius}
      asChild={asChild}
      disabled={Boolean(disabled || isLoading)}
      aria-busy={isLoading ? "true" : undefined}
      data-loading={isLoading ? "true" : undefined}
      isLoading={asChild ? isLoading : false}
      data-effect="ripple"
      className={cn(
        "relative overflow-hidden",
        !asChild &&
          isLoading &&
          cn(
            "cursor-wait opacity-75 disabled:cursor-wait disabled:opacity-75 aria-disabled:opacity-75",
            variant && BUTTON_ACTIVE_DISABLED_CLASSES[variant],
          ),
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      {asChild ? (
        children
      ) : (
        <>
          <div className="z-raised pointer-events-none relative inline-flex items-center justify-center gap-2 whitespace-nowrap">
            {isLoading
              ? (spinner ?? (
                  <ButtonSpinner
                    className={cn("shrink-0", resolvedSpinnerClass)}
                  />
                ))
              : null}
            {!isLoading && leftIcon ? (
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center justify-center"
              >
                {leftIcon}
              </span>
            ) : null}
            {isLoading && loadingText ? (
              <Typography as="span" color="inherit">
                {loadingText}
              </Typography>
            ) : (
              children
            )}
            {!isLoading && rightIcon ? (
              <span
                aria-hidden="true"
                className="inline-flex shrink-0 items-center justify-center"
              >
                {rightIcon}
              </span>
            ) : null}
          </div>

          <div
            aria-hidden="true"
            className="z-base pointer-events-none absolute inset-0 overflow-hidden"
            style={{ borderRadius: "inherit" }}
          >
            {ripples.map((ripple) => (
              <div
                key={ripple.key}
                className="zen-button-rippling pointer-events-none absolute rounded-full"
                style={
                  {
                    width: `${ripple.size}px`,
                    height: `${ripple.size}px`,
                    top: `${ripple.y}px`,
                    left: `${ripple.x}px`,
                    backgroundColor: ripple.color,
                    "--zen-button-duration": ripple.duration,
                    "--zen-button-ripple-opacity": ripple.opacity,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>
        </>
      )}
    </Button>
  );
}
