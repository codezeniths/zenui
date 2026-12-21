"use client";

import { createContext, type Ref, useContext, useMemo } from "react";
import { OTPInput, OTPInputContext } from "input-otp";

import { Minus } from "lucide-react";

import { cn } from "#lib/cn";

import type {
  OtpGroupProps,
  OtpInputContextValue,
  OtpInputProps,
  OtpSeparatorProps,
  OtpSlotProps,
} from "./types";
import { otpSlotVariants } from "./otp-input.variants";

const OtpCustomContext = createContext<OtpInputContextValue>({});

/**
 * Accessible one-time passcode input built on `input-otp` with error states
 * and styled slot primitives.
 */
export function OtpInput({
  ref,
  className,
  containerClassName,
  isError = false,
  children,
  pushPasswordManagerStrategy = "none",
  value,
  defaultValue,
  ...props
}: OtpInputProps & { ref?: Ref<HTMLInputElement> }) {
  const contextValue = useMemo(() => ({ isError }), [isError]);

  return (
    <OtpCustomContext.Provider value={contextValue}>
      <OTPInput
        ref={ref}
        data-slot="otp-input"
        pushPasswordManagerStrategy={pushPasswordManagerStrategy}
        containerClassName={cn(
          "flex items-center justify-center gap-2 select-none has-disabled:opacity-50",
          containerClassName,
        )}
        spellCheck={false}
        className={cn("disabled:cursor-not-allowed", className)}
        {...(value !== undefined
          ? { value }
          : defaultValue !== undefined
            ? { defaultValue }
            : {})}
        {...props}
      >
        {children}
      </OTPInput>
    </OtpCustomContext.Provider>
  );
}

export function OtpGroup({ className, ...props }: OtpGroupProps) {
  const { isError } = useContext(OtpCustomContext);

  return (
    <div
      data-slot="otp-input-group"
      className={cn(
        "flex items-center justify-center gap-2",
        isError &&
          "[&_[data-slot=otp-input-slot]]:border-destructive [&_[data-slot=otp-input-slot]]:ring-destructive",
        className,
      )}
      {...props}
    />
  );
}

export function OtpSlot({ index, className, ...props }: OtpSlotProps) {
  const inputOTPContext = useContext(OTPInputContext);
  const { isError } = useContext(OtpCustomContext);
  const slot = inputOTPContext?.slots?.[index];
  const char = slot?.char;
  const hasFakeCaret = slot?.hasFakeCaret;
  const isActive = slot?.isActive;

  return (
    <div
      data-slot="otp-input-slot"
      data-active={isActive}
      aria-invalid={isError ? "true" : undefined}
      className={cn(
        otpSlotVariants(),
        isError && "border-destructive text-destructive-ink",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div className="bg-primary h-5 w-px animate-pulse duration-700" />
        </div>
      ) : null}
    </div>
  );
}

export function OtpSeparator({
  className,
  children,
  ...props
}: OtpSeparatorProps) {
  return (
    <div
      role="separator"
      data-slot="otp-input-separator"
      className={cn(
        "text-foreground-muted flex items-center justify-center px-1 select-none",
        className,
      )}
      {...props}
    >
      {children ?? <Minus aria-hidden="true" className="size-4" />}
    </div>
  );
}
