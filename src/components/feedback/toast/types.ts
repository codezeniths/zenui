import type * as React from "react";
import type { ExternalToast, ToasterProps as SonnerToasterProps } from "sonner";

import type { ToastVariantProps } from "./toast.variants";

export type ToastVariant =
  "subtle" | "tint" | "glass" | "left-accent" | "solid";

export type ToastColor =
  | "neutral"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
  | "rose"
  | "orange"
  | "amber"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia";

export type ToastPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

export interface CustomToastOptions extends ExternalToast {
  variant?: ToastVariant | undefined;
  color?: ToastColor | undefined;
}

export interface ToasterProps extends Omit<
  SonnerToasterProps,
  "theme" | "className"
> {
  /**
   * Theme mode override. When omitted, automatically adapts to the system or active dark class.
   */
  theme?: "light" | "dark" | "system" | undefined;
  /**
   * Default toast presentation variant.
   * @defaultValue "tint"
   */
  variant?: ToastVariant | undefined;
  /**
   * Position of the frosted circular close button.
   * @defaultValue "top-right"
   */
  closeButtonPosition?: "top-left" | "top-right" | undefined;
  className?: string | undefined;
}

export interface ToastPromiseData<ToastData> {
  toasterId?: string | undefined;
  loading?: string | React.ReactNode | undefined;
  success?:
    | string
    | React.ReactNode
    | ((data: ToastData) => React.ReactNode | string)
    | undefined;
  error?:
    | string
    | React.ReactNode
    | ((error: unknown) => React.ReactNode | string)
    | undefined;
  description?:
    | string
    | React.ReactNode
    | ((data: unknown) => React.ReactNode | string)
    | undefined;
  finally?: (() => void | Promise<void>) | undefined;
}

export type { ToastVariantProps };
