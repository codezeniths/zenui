"use client";

import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import {
  applyDocumentDarkMode,
  applyDocumentTheme,
  getDocumentIsDark,
  getDocumentTheme,
  subscribeDocumentTheme,
  useOptionalTheme,
} from "#theme/theme-provider";
import {
  DEFAULT_THEME,
  type ResolvedMode,
  type ThemeId,
  type ThemeMode,
} from "#theme/themes";

import type { TransitionCoordinates } from "./types";

const serverFalse = () => false;
const browserTrue = () => true;
const serverDefaultTheme = (): ThemeId => DEFAULT_THEME;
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

  const docDark = useSyncExternalStore(
    subscribeDocumentTheme,
    getDocumentIsDark,
    serverFalse,
  );
  const docTheme = useSyncExternalStore(
    subscribeDocumentTheme,
    getDocumentTheme,
    serverDefaultTheme,
  );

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
    : docDark
      ? "dark"
      : "light";
  const isDark = resolvedMode === "dark";

  const toggleMode = useCallback(() => {
    if (context) {
      context.toggleMode();
      return;
    }
    applyDocumentDarkMode(!getDocumentIsDark());
  }, [context]);

  const setMode = useCallback(
    (next: ThemeMode) => {
      if (context) {
        context.setMode(next);
        return;
      }
      const nextDark =
        next === "system"
          ? typeof window !== "undefined" &&
            (window.matchMedia?.("(prefers-color-scheme: dark)").matches ??
              false)
          : next === "dark";
      applyDocumentDarkMode(nextDark);
    },
    [context],
  );

  const setTheme = useCallback(
    (next: ThemeId) => {
      if (context) {
        context.setTheme(next);
        return;
      }
      applyDocumentTheme(next);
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
    theme: context ? context.theme : docTheme,
    mode: context ? context.mode : docDark ? "dark" : "light",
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
