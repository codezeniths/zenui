"use client";

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  Loader2,
} from "lucide-react";
import { type CSSProperties, useEffect } from "react";
import { Toaster as Sonner } from "sonner";

import { cn } from "#lib/cn";

import { syncToasterDefaults } from "./use-toast";
import type { ToasterProps } from "./types";

export function Toaster({
  theme = "system",
  variant = "tint",
  position = "top-right",
  closeButtonPosition = "top-right",
  className,
  toastOptions,
  ...props
}: ToasterProps) {
  const isTopRight = closeButtonPosition === "top-right";
  const defaultDuration = toastOptions?.duration ?? 4000;

  useEffect(() => {
    syncToasterDefaults({
      variant,
      position,
      closeButtonPosition,
    });
  }, [variant, position, closeButtonPosition]);

  return (
    <div data-slot="toaster" className={cn("contents", className)}>
      <Sonner
        theme={theme}
        position={position}
        className={cn("zen-toaster group z-toast font-sans", className)}
        icons={{
          success: (
            <CheckCircle2 className="text-success-ink size-5 shrink-0" />
          ),
          info: <Info className="text-info-ink size-5 shrink-0" />,
          warning: (
            <AlertTriangle className="text-warning-ink size-5 shrink-0" />
          ),
          error: (
            <AlertCircle className="text-destructive-ink size-5 shrink-0" />
          ),
          loading: (
            <Loader2 className="text-primary-ink size-5 shrink-0 animate-spin motion-reduce:animate-none" />
          ),
        }}
        style={
          {
            "--normal-bg": "var(--popover)",
            "--normal-text": "var(--popover-foreground)",
            "--normal-border": "transparent",
            "--border-radius": "0.5rem",
            "--font-family": "var(--font-sans)",
            "--toast-duration": `${defaultDuration}ms`,
          } as CSSProperties
        }
        closeButton
        toastOptions={{
          duration: defaultDuration,
          ...toastOptions,
          classNames: {
            toast: cn(
              "zen-toast group overflow-visible rounded-md py-3 font-sans text-subtext select-none flex items-start gap-3 w-full bg-popover text-popover-foreground",
              isTopRight
                ? "pr-4 pl-4 zen-toast-close-top-right"
                : "pl-4 pr-4 zen-toast-close-top-left",
              toastOptions?.classNames?.toast,
            ),
            icon: "shrink-0 size-5 mt-0.5",
            content: "flex flex-col flex-1 gap-1 min-w-0",
            title: "font-sans font-semibold text-label leading-snug",
            description:
              "font-sans text-xs leading-relaxed text-popover-foreground-muted text-pretty",
            actionButton: cn(
              "font-sans font-medium text-xs h-6.5 px-2.5 rounded-md transition-all mt-1.5 border cursor-pointer",
              toastOptions?.classNames?.actionButton,
            ),
            cancelButton: cn(
              "font-sans font-medium text-xs h-6.5 px-2 rounded-md bg-transparent text-popover-foreground-muted border border-line hover:bg-highlight hover:text-popover-foreground transition-colors mt-1.5 cursor-pointer",
              toastOptions?.classNames?.cancelButton,
            ),
            closeButton: cn(
              "transition-all cursor-pointer",
              toastOptions?.classNames?.closeButton,
            ),
            success: "zen-toast-color-success",
            error: "zen-toast-color-destructive",
            warning: "zen-toast-color-warning",
            info: "zen-toast-color-info",
            default: "zen-toast-color-primary",
            ...toastOptions?.classNames,
          },
        }}
        {...props}
      />
    </div>
  );
}
