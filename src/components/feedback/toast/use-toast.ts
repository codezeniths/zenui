"use client";

import {
  type CSSProperties,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react";
import { toast as sonnerToast } from "sonner";

import { cn } from "#lib/cn";

import type {
  CustomToastOptions,
  ToastColor,
  ToastPosition,
  ToastPromiseData,
  ToastVariant,
} from "./types";
import {
  getColorCloseStyles,
  getColorIcon,
  getColorProgressColor,
} from "./toast.tokens";
import { toastVariants } from "./toast.variants";

export { getColorCloseStyles, getColorIcon, getColorProgressColor };

const toasterDefaults: {
  variant: ToastVariant;
  position: ToastPosition;
  closeButtonPosition: "top-left" | "top-right";
} = {
  variant: "tint",
  position: "top-right",
  closeButtonPosition: "top-right",
};

export function syncToasterDefaults(next: {
  variant?: ToastVariant | undefined;
  position?: ToastPosition | undefined;
  closeButtonPosition?: "top-left" | "top-right" | undefined;
}) {
  if (next.variant) toasterDefaults.variant = next.variant;
  if (next.position) toasterDefaults.position = next.position;
  if (next.closeButtonPosition) {
    toasterDefaults.closeButtonPosition = next.closeButtonPosition;
  }
}

export function createToastStyle(
  duration: number,
  color?: ToastColor,
  customStyle?: CSSProperties,
): CSSProperties {
  const closeStyles = getColorCloseStyles(color);
  return {
    "--toast-duration": `${duration}ms`,
    "--toast-progress-color": getColorProgressColor(color),
    ...closeStyles,
    ...customStyle,
  } as CSSProperties;
}

const VALID_COLORS: readonly ToastColor[] = [
  "neutral",
  "primary",
  "secondary",
  "success",
  "warning",
  "destructive",
  "info",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
];

function isToastColor(value: unknown): value is ToastColor {
  return (
    typeof value === "string" &&
    (VALID_COLORS as readonly string[]).includes(value)
  );
}

function parseToastArgs(
  message: ReactNode,
  arg2?: ReactNode | CustomToastOptions,
  arg3?: CustomToastOptions,
): { message: ReactNode; options: CustomToastOptions } {
  if (
    typeof arg2 === "string" ||
    (arg2 !== null && typeof arg2 === "object" && isValidElement(arg2))
  ) {
    return {
      message,
      options: {
        ...arg3,
        description: arg2,
      },
    };
  }
  return {
    message,
    options: (arg2 as CustomToastOptions | undefined) ?? {},
  };
}

function parseTierArgs(
  message: ReactNode,
  arg2?: ReactNode | CustomToastOptions,
  arg3?: ToastColor | CustomToastOptions,
  arg4?: CustomToastOptions,
): { message: ReactNode; color: ToastColor; options: CustomToastOptions } {
  let color: ToastColor = "primary";
  let options: CustomToastOptions = {};

  if (isToastColor(arg2)) {
    color = arg2;
    options = (arg3 as CustomToastOptions | undefined) ?? {};
  } else if (
    typeof arg2 === "string" ||
    (arg2 !== null && typeof arg2 === "object" && isValidElement(arg2))
  ) {
    options.description = arg2 as ReactNode;
    if (isToastColor(arg3)) {
      color = arg3;
      options = { ...options, ...arg4 };
    } else {
      options = { ...options, ...arg3 };
      if (options.color) color = options.color;
    }
  } else if (typeof arg2 === "object" && arg2 !== null) {
    options = arg2 as CustomToastOptions;
    if (isToastColor(arg3)) {
      color = arg3;
    } else if (options.color) {
      color = options.color;
    }
  }

  return { message, color, options };
}

export function buildToastOptions(
  variant: ToastVariant = "tint",
  color: ToastColor = "neutral",
  options?: CustomToastOptions,
): CustomToastOptions {
  const duration = options?.duration ?? 4000;
  const variantClass = toastVariants({ variant, color });
  return {
    ...options,
    duration,
    style: createToastStyle(duration, color, options?.style),
    className: cn(variantClass, options?.className),
  };
}

function dispatchSonnerByColor(
  message: ReactNode,
  variant: ToastVariant,
  color: ToastColor,
  options: CustomToastOptions,
): string | number {
  const toastOpts = buildToastOptions(variant, color, options);

  switch (color) {
    case "success":
      return sonnerToast.success(message, toastOpts);
    case "destructive":
      return sonnerToast.error(message, toastOpts);
    case "warning":
      return sonnerToast.warning(message, toastOpts);
    case "info":
      return sonnerToast.info(message, toastOpts);
    default:
      return sonnerToast(message, {
        icon: getColorIcon(color),
        ...toastOpts,
      });
  }
}

export interface ToastFunction {
  (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ): string | number;
  default: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => string | number;
  success: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => string | number;
  error: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => string | number;
  warning: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => string | number;
  info: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => string | number;
  promise: <ToastData>(
    promise: Promise<ToastData> | (() => Promise<ToastData>),
    data?: ToastPromiseData<ToastData>,
  ) => ReturnType<typeof sonnerToast.promise>;
  dismiss: (id?: number | string) => string | number;
  loading: (
    message: ReactNode,
    options?: CustomToastOptions,
  ) => string | number;
  custom: (
    jsx: (id: number | string) => ReactElement,
    options?: CustomToastOptions,
  ) => string | number;
  subtle: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => string | number;
  tint: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => string | number;
  glass: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => string | number;
  solid: (
    message: ReactNode,
    color?: ToastColor,
    options?: CustomToastOptions,
  ) => string | number;
  leftAccent: (
    message: ReactNode,
    color?: ToastColor,
    options?: CustomToastOptions,
  ) => string | number;
}

const baseToast = (
  message: ReactNode,
  descriptionOrOptions?: ReactNode | CustomToastOptions,
  options?: CustomToastOptions,
): string | number => {
  const parsed = parseToastArgs(message, descriptionOrOptions, options);
  const variant = parsed.options.variant ?? toasterDefaults.variant;
  const color = parsed.options.color ?? "primary";
  return dispatchSonnerByColor(parsed.message, variant, color, parsed.options);
};

export const toast: ToastFunction = Object.assign(baseToast, {
  default: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => {
    const parsed = parseToastArgs(message, descriptionOrOptions, options);
    const variant = parsed.options.variant ?? toasterDefaults.variant;
    const color = parsed.options.color ?? "primary";
    return dispatchSonnerByColor(
      parsed.message,
      variant,
      color,
      parsed.options,
    );
  },

  success: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => {
    const parsed = parseToastArgs(message, descriptionOrOptions, options);
    const variant = parsed.options.variant ?? toasterDefaults.variant;
    const color = parsed.options.color ?? "success";
    return dispatchSonnerByColor(
      parsed.message,
      variant,
      color,
      parsed.options,
    );
  },

  error: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => {
    const parsed = parseToastArgs(message, descriptionOrOptions, options);
    const variant = parsed.options.variant ?? toasterDefaults.variant;
    const color = parsed.options.color ?? "destructive";
    return dispatchSonnerByColor(
      parsed.message,
      variant,
      color,
      parsed.options,
    );
  },

  warning: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => {
    const parsed = parseToastArgs(message, descriptionOrOptions, options);
    const variant = parsed.options.variant ?? toasterDefaults.variant;
    const color = parsed.options.color ?? "warning";
    return dispatchSonnerByColor(
      parsed.message,
      variant,
      color,
      parsed.options,
    );
  },

  info: (
    message: ReactNode,
    descriptionOrOptions?: ReactNode | CustomToastOptions,
    options?: CustomToastOptions,
  ) => {
    const parsed = parseToastArgs(message, descriptionOrOptions, options);
    const variant = parsed.options.variant ?? toasterDefaults.variant;
    const color = parsed.options.color ?? "info";
    return dispatchSonnerByColor(
      parsed.message,
      variant,
      color,
      parsed.options,
    );
  },

  promise: <ToastData>(
    promise: Promise<ToastData> | (() => Promise<ToastData>),
    data?: ToastPromiseData<ToastData>,
  ) =>
    sonnerToast.promise(
      promise,
      data as Parameters<typeof sonnerToast.promise>[1],
    ),

  dismiss: sonnerToast.dismiss,

  loading: (message: ReactNode, options?: CustomToastOptions) => {
    const duration = options?.duration ?? 4000;
    return sonnerToast.loading(message, {
      ...options,
      duration,
      style: {
        "--toast-duration": `${duration}ms`,
        ...options?.style,
      } as CSSProperties,
    });
  },

  custom: sonnerToast.custom,

  subtle: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => {
    const {
      message: msg,
      color,
      options,
    } = parseTierArgs(message, arg2, arg3, arg4);
    return dispatchSonnerByColor(msg, "subtle", color, options);
  },

  tint: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => {
    const {
      message: msg,
      color,
      options,
    } = parseTierArgs(message, arg2, arg3, arg4);
    return dispatchSonnerByColor(msg, "tint", color, options);
  },

  glass: (
    message: ReactNode,
    arg2?: ReactNode | CustomToastOptions,
    arg3?: ToastColor | CustomToastOptions,
    arg4?: CustomToastOptions,
  ) => {
    const {
      message: msg,
      color,
      options,
    } = parseTierArgs(message, arg2, arg3, arg4);
    return dispatchSonnerByColor(msg, "glass", color, options);
  },

  solid: (
    message: ReactNode,
    color: ToastColor = "primary",
    options?: CustomToastOptions,
  ) => dispatchSonnerByColor(message, "solid", color, options ?? {}),

  leftAccent: (
    message: ReactNode,
    color: ToastColor = "primary",
    options?: CustomToastOptions,
  ) => dispatchSonnerByColor(message, "left-accent", color, options ?? {}),
});

export function useToast(): ToastFunction {
  return toast;
}
