import type * as React from "react";
import type { OTPInput } from "input-otp";

export interface OtpInputContextValue {
  isError?: boolean | undefined;
}

export interface OtpInputProps extends Omit<
  React.ComponentProps<typeof OTPInput>,
  "render" | "containerClassName"
> {
  /** Visually highlights all slots with error styling. */
  isError?: boolean | undefined;
  /** Container outer className. */
  containerClassName?: string | undefined;
}

export type OtpGroupProps = React.ComponentProps<"div">;

export interface OtpSlotProps extends React.ComponentProps<"div"> {
  /** Zero-indexed digit position within the OTP input. */
  index: number;
}

export type OtpSeparatorProps = React.ComponentProps<"div">;
