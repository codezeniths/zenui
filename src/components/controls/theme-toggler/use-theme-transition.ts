"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import {
  DEFAULT_THEME,
  type ResolvedMode,
  type ThemeId,
  type ThemeMode,
} from "#theme/themes";
import { useOptionalTheme } from "#theme/theme-provider";

import type { TransitionCoordinates } from "./types";

const serverFalse = () => false;
const browserTrue = () => true;
const noSubscription = () => () => {};

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia?.(reducedMotionQuery);
  media?.addEventListener("change", callback);
  return () => media?.removeEventListener("change", callback);
}

function getReducedMotion() {
  return window.matchMedia?.(reducedMotionQuery).matches ?? false;
}

export interface UseThemeTransitionReturn {
  theme: ThemeId;
  mode: ThemeMode;
  resolvedMode: ResolvedMode;
  isDark: boolean;
  isLight: boolean;
  mounted: boolean;
  prefersReducedMotion: boolean;
  setTheme: (theme: ThemeId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  toggleWithTransition: (
    position?: TransitionCoordinates,
    duration?: number,
  ) => void;
}

/**
 * Pairs the package's theme provider context with a circular expanding
 * View Transition ripple animation. Falls back cleanly to local state when
 * rendered outside a ThemeProvider.
 */
export function useThemeTransition(
  defaultDuration = 400,
): UseThemeTransitionReturn {
  const context = useOptionalTheme();
  const [localDark, setLocalDark] = useState(false);

  const mounted = useSyncExternalStore(
    noSubscription,
    browserTrue,
    serverFalse,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    serverFalse,
  );

  const resolvedMode: ResolvedMode = context
    ? context.resolvedMode
    : localDark
      ? "dark"
      : "light";
  const isDark = resolvedMode === "dark";

  const toggleMode = useCallback(() => {
    if (context) {
      context.toggleMode();
      return;
    }
    setLocalDark((prev) => {
      const next = !prev;
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", next);
        document.documentElement.style.colorScheme = next ? "dark" : "light";
      }
      return next;
    });
  }, [context]);

  const setMode = useCallback(
    (next: ThemeMode) => {
      if (context) {
        context.setMode(next);
        return;
      }
      const nextDark = next === "dark";
      setLocalDark(nextDark);
      if (typeof document !== "undefined") {
        document.documentElement.classList.toggle("dark", nextDark);
        document.documentElement.style.colorScheme = nextDark
          ? "dark"
          : "light";
      }
    },
    [context],
  );

  const setTheme = useCallback(
    (next: ThemeId) => {
      context?.setTheme(next);
    },
    [context],
  );

  const toggleWithTransition = useCallback(
    (position?: TransitionCoordinates, duration = defaultDuration) => {
      if (typeof document === "undefined") {
        toggleMode();
        return;
      }

      const supportsViewTransition =
        Boolean(position) &&
        "startViewTransition" in document &&
        !prefersReducedMotion;

      if (!supportsViewTransition || !position) {
        toggleMode();
        return;
      }

      const x = position.clientX;
      const y = position.clientY;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const style = document.createElement("style");
      style.textContent = `
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none;
          mix-blend-mode: normal;
        }
        ::view-transition-old(root) {
          z-index: 1;
        }
        ::view-transition-new(root) {
          z-index: 2;
        }
      `;
      document.head.appendChild(style);

      try {
        const docWithVT = document as unknown as {
          startViewTransition: (callback: () => void) => {
            ready: Promise<void>;
            finished: Promise<void>;
          };
        };

        const transition = docWithVT.startViewTransition(() => {
          flushSync(() => {
            toggleMode();
          });
        });

        transition.ready
          .then(() => {
            const clipPath = [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ];
            document.documentElement.animate(
              { clipPath },
              {
                duration,
                easing: "ease-out",
                pseudoElement: "::view-transition-new(root)",
              },
            );
          })
          .catch(() => {
            // Ignore aborted view transitions.
          });

        transition.finished
          .catch(() => {})
          .finally(() => {
            style.remove();
          });
      } catch {
        style.remove();
        toggleMode();
      }
    },
    [toggleMode, defaultDuration, prefersReducedMotion],
  );

  return {
    theme: context ? context.theme : DEFAULT_THEME,
    mode: context ? context.mode : localDark ? "dark" : "light",
    resolvedMode,
    isDark,
    isLight: !isDark,
    mounted,
    prefersReducedMotion,
    setTheme,
    setMode,
    toggleMode,
    toggleWithTransition,
  };
}
