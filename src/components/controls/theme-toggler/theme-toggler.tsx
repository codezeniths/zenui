"use client";

import { Moon, Sun } from "lucide-react";
import { type MouseEvent, type Ref, useCallback, useRef } from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { ThemeTogglerProps } from "./types";
import { themeTogglerVariants } from "./theme-toggler.variants";
import { useThemeTransition } from "./use-theme-transition";

/**
 * Accessible theme switcher button with circular View Transition ripple animations.
 * Integrates with ThemeProvider when present and falls back to standalone state.
 */
export function ThemeToggler({
  ref,
  className,
  duration = 400,
  variant = "ghost",
  size = "icon",
  shape = "rounded",
  showLabel = false,
  "aria-label": ariaLabel = "Toggle theme",
  onClick,
  onThemeToggle,
  ...props
}: ThemeTogglerProps & { ref?: Ref<HTMLButtonElement> }) {
  const { isDark, mounted, toggleWithTransition } =
    useThemeTransition(duration);
  const internalRef = useRef<HTMLButtonElement | null>(null);

  const setRefs = useCallback(
    (node: HTMLButtonElement | null) => {
      internalRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref && typeof ref === "object") {
        ref.current = node;
      }
    },
    [ref],
  );

  const handleToggle = useCallback(
    (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;

      const rect = internalRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : event.clientX;
      const y = rect ? rect.top + rect.height / 2 : event.clientY;

      toggleWithTransition({ clientX: x, clientY: y }, duration);
      onThemeToggle?.(!isDark);
    },
    [onClick, toggleWithTransition, duration, onThemeToggle, isDark],
  );

  return (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      ref={setRefs}
      data-slot="theme-toggler"
      data-variant={variant}
      data-size={size}
      aria-label={ariaLabel}
      onClick={handleToggle}
      className={cn(
        themeTogglerVariants({ variant, size, shape, showLabel }),
        className,
      )}
      {...props}
    >
      {mounted ? (
        <>
          {isDark ? (
            <Sun
              aria-hidden="true"
              data-slot="theme-icon-sun"
              className="shrink-0 transition-transform duration-300 hover:rotate-45"
            />
          ) : (
            <Moon
              aria-hidden="true"
              data-slot="theme-icon-moon"
              className="shrink-0 transition-transform duration-300 hover:-rotate-12"
            />
          )}
          {showLabel && (
            <Typography
              as="span"
              className="font-sans font-medium text-current"
            >
              {isDark ? "Light" : "Dark"}
            </Typography>
          )}
        </>
      ) : (
        <div
          aria-hidden="true"
          className="bg-section inline-block size-4.5 animate-pulse rounded-full"
        />
      )}
    </Button>
  );
}
