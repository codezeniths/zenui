"use client";

import type * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { Button, type ButtonProps } from "../button";
import {
  StatusSpinner,
  type StatusSpinnerState,
  type StatusSpinnerVariant,
} from "../../../feedback/spinner/widgets/status-spinner";
import { BUTTON_ACTIVE_DISABLED_CLASSES } from "../button.variants";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionTypography = motion.create(Typography);

export type StatusButtonState = StatusSpinnerState | "idle";

export interface StatusButtonProps extends Omit<ButtonProps, "asChild"> {
  /**
   * Current reactive status state.
   * @defaultValue "idle"
   */
  status?: StatusButtonState | undefined;
  /**
   * Motion transition variant for the embedded StatusSpinner.
   * @defaultValue "morph"
   */
  spinnerVariant?: StatusSpinnerVariant | undefined;
  /**
   * Optional custom label overrides per active status state.
   */
  statusText?: Partial<Record<StatusSpinnerState, string>> | undefined;
  /**
   * Duration in milliseconds before returning to `"idle"` for recoverable states
   * (`"error"`, `"warning"`). Set to `false` to disable auto-resetting.
   * `"success"` persists unless explicitly configured via `{ success: <ms> }`.
   */
  autoResetDelay?:
    | number
    | { success?: number; error?: number; warning?: number }
    | false
    | undefined;
  /** Callback fired when auto-reset triggers or user dismisses an error. */
  onReset?: (() => void) | undefined;
  /**
   * Callback fired when user clicks during `"error"` or `"warning"`.
   * If omitted, clicking resets back to `"idle"`.
   */
  onRetry?: (() => void) | undefined;
}

const DEFAULT_ANNOUNCEMENTS: Record<StatusButtonState, string> = {
  idle: "",
  loading: "Action in progress...",
  success: "Action completed successfully",
  error: "Action failed. Click to retry.",
  warning: "Action completed with warning. Click to acknowledge.",
};

const STATUS_VARIANT_MAP: Record<
  Exclude<StatusSpinnerState, "loading">,
  NonNullable<ButtonProps["variant"]>
> = {
  success: "success-tint",
  error: "destructive-tint",
  warning: "warning-tint",
};

/**
 * Reactive async action button orchestrating `StatusSpinner` morphing,
 * semantic outcome tinting, radial countdown draining, and retry/reset flows.
 */
export function StatusButton({
  status = "idle",
  spinnerVariant = "morph",
  statusText,
  autoResetDelay,
  onReset,
  onRetry,
  variant = "primary",
  size = "md",
  width = "auto",
  disabled,
  leftIcon,
  className,
  children,
  onClick,
  ...props
}: StatusButtonProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [prevStatus, setPrevStatus] = useState<StatusButtonState>(status);
  const [internalStatus, setInternalStatus] =
    useState<StatusButtonState>(status);
  const [countdown, setCountdown] = useState<{
    status: StatusButtonState;
    delay: number;
    value: number;
  } | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  if (status !== prevStatus) {
    setPrevStatus(status);
    setInternalStatus(status);
    setCountdown(null);
  }

  const onResetRef = useRef(onReset);
  const onRetryRef = useRef(onRetry);

  useEffect(() => {
    onResetRef.current = onReset;
  }, [onReset]);

  useEffect(() => {
    onRetryRef.current = onRetry;
  }, [onRetry]);

  let delayMs: number | false = false;
  if (
    internalStatus !== "idle" &&
    internalStatus !== "loading" &&
    autoResetDelay !== false
  ) {
    if (internalStatus === "success") {
      if (
        typeof autoResetDelay === "object" &&
        autoResetDelay !== null &&
        typeof autoResetDelay.success === "number"
      ) {
        delayMs = autoResetDelay.success;
      } else {
        delayMs = false;
      }
    } else if (typeof autoResetDelay === "number") {
      delayMs = autoResetDelay;
    } else if (typeof autoResetDelay === "object" && autoResetDelay !== null) {
      if (internalStatus === "error" && autoResetDelay.error !== undefined) {
        delayMs = autoResetDelay.error;
      } else if (
        internalStatus === "warning" &&
        autoResetDelay.warning !== undefined
      ) {
        delayMs = autoResetDelay.warning;
      } else {
        delayMs = 4000;
      }
    } else {
      delayMs = 4000;
    }
  }

  const countdownProgress =
    delayMs === false
      ? undefined
      : countdown &&
          countdown.status === internalStatus &&
          countdown.delay === delayMs
        ? countdown.value
        : 1;

  useEffect(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (delayMs === false) {
      return;
    }

    const startTime = Date.now();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, delayMs - elapsed);
      setCountdown({
        status: internalStatus,
        delay: delayMs,
        value: remaining / delayMs,
      });

      if (remaining <= 0) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setCountdown(null);
        setInternalStatus("idle");
        onResetRef.current?.();
      }
    }, 40);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [internalStatus, delayMs]);

  const isLoading = internalStatus === "loading";
  const isResolvedTerminal =
    internalStatus === "success" ||
    internalStatus === "error" ||
    internalStatus === "warning";
  const isRetryable =
    internalStatus === "error" || internalStatus === "warning";

  const isNativeDisabled =
    Boolean(disabled) || isLoading || (isResolvedTerminal && !isRetryable);
  const isPointerLocked = isResolvedTerminal && !isRetryable;

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (isRetryable) {
      e.preventDefault();
      e.stopPropagation();

      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setCountdown(null);

      if (onRetryRef.current) {
        onRetryRef.current();
      } else {
        setInternalStatus("idle");
        onResetRef.current?.();
      }
      return;
    }

    if (!isNativeDisabled && !isPointerLocked && onClick) {
      onClick(e);
    }
  };

  const spinnerSize =
    size === "xs"
      ? 14
      : size === "sm"
        ? 16
        : size === "lg"
          ? 20
          : size === "xl"
            ? 22
            : 18;

  const activeLeftIcon =
    internalStatus !== "idle" ? (
      <StatusSpinner
        status={internalStatus}
        variant={spinnerVariant}
        size={spinnerSize}
        color={internalStatus === "loading" ? "currentColor" : undefined}
        countdownProgress={countdownProgress}
        aria-hidden="true"
      />
    ) : (
      leftIcon
    );

  const renderedContent =
    internalStatus !== "idle" && statusText?.[internalStatus] !== undefined
      ? statusText[internalStatus]
      : children;

  const activeVariant =
    internalStatus !== "idle" && internalStatus !== "loading"
      ? STATUS_VARIANT_MAP[internalStatus]
      : variant;

  return (
    <div
      className={cn(
        "relative",
        width === "full" ? "flex w-full" : "inline-flex items-center",
      )}
    >
      <Typography
        as="span"
        className="sr-only"
        role="status"
        aria-live="polite"
      >
        {DEFAULT_ANNOUNCEMENTS[internalStatus]}
      </Typography>

      <Button
        variant={activeVariant}
        size={size}
        width={width}
        disabled={isNativeDisabled}
        aria-disabled={isNativeDisabled || isPointerLocked ? "true" : undefined}
        isLoading={false}
        leftIcon={activeLeftIcon}
        onClick={handleClick}
        data-slot="status-button"
        data-status={internalStatus}
        className={cn(
          "transition-all duration-300",
          internalStatus !== "idle" &&
            cn(
              "disabled:opacity-100 aria-disabled:opacity-100",
              activeVariant && BUTTON_ACTIVE_DISABLED_CLASSES[activeVariant],
            ),
          isLoading && "disabled:cursor-wait",
          isPointerLocked &&
            "pointer-events-none cursor-default disabled:cursor-default",
          isRetryable && "cursor-pointer active:scale-95",
          className,
        )}
        {...props}
      >
        <AnimatePresence mode="wait" initial={false}>
          <MotionTypography
            as="span"
            variant="unstyled"
            key={String(internalStatus)}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 2 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -2 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
            className="inline-flex items-center"
          >
            {renderedContent}
          </MotionTypography>
        </AnimatePresence>
      </Button>
    </div>
  );
}
