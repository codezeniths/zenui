"use client";

import type * as React from "react";
import { useCallback, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

import {
  applyDocumentDarkMode,
  getDocumentIsDark,
  getDocumentTheme,
  subscribeDocumentTheme,
  useOptionalTheme,
} from "#theme/theme-provider";
import { DEFAULT_THEME, type ThemeId } from "#theme/themes";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const serverFalse = () => false;
const serverDefaultTheme = (): ThemeId => DEFAULT_THEME;

function subscribeReducedMotion(callback: () => void) {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }
  const media = window.matchMedia(REDUCED_MOTION_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotion(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

/**
 * Generates an organic, undulating multi-point liquid wavefront contour
 * expanding from the click origin (x, y) to maxRadius.
 */
export function getLiquidWavefrontKeyframes(
  originX: number,
  originY: number,
  maxRadius: number,
): Keyframe[] {
  const steps = 18;
  const numPoints = 20;
  const keyframes: Keyframe[] = [];

  for (let s = 0; s <= steps; s++) {
    const progress = s / steps;
    const baseR = maxRadius * Math.pow(progress, 1.25);

    if (progress === 0) {
      keyframes.push({
        clipPath: `circle(0px at ${originX}px ${originY}px)`,
      });
      continue;
    }

    if (progress === 1) {
      keyframes.push({
        clipPath: `circle(${maxRadius * 1.3}px at ${originX}px ${originY}px)`,
      });
      continue;
    }

    const damp = Math.sin(Math.pow(progress, 0.75) * Math.PI);
    const points: string[] = [];
    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      const wave =
        (Math.sin(angle * 4 + progress * Math.PI * 2.5) * 0.1 +
          Math.cos(angle * 6 - progress * Math.PI * 1.8) * 0.05) *
        damp;
      const r = baseR * (1 + wave);
      const px = Math.round(originX + Math.cos(angle) * r);
      const py = Math.round(originY + Math.sin(angle) * r);
      points.push(`${px}px ${py}px`);
    }

    keyframes.push({
      clipPath: `polygon(${points.join(", ")})`,
    });
  }

  return keyframes;
}

export function useFluidThemeTransition(duration = 950) {
  const themeContext = useOptionalTheme();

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

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    serverFalse,
  );

  const isDark = themeContext ? themeContext.resolvedMode === "dark" : docDark;
  const themeKey = themeContext ? themeContext.theme : docTheme;

  const setTargetDark = useCallback(
    (nextDark: boolean) => {
      if (themeContext) {
        themeContext.setMode(nextDark ? "dark" : "light");
        return;
      }
      applyDocumentDarkMode(nextDark);
    },
    [themeContext],
  );

  const toggleMode = useCallback(() => {
    setTargetDark(!isDark);
  }, [isDark, setTargetDark]);

  const toggleWithLiquidTransition = useCallback(
    (e?: React.MouseEvent) => {
      const nextDark = !isDark;

      if (typeof window === "undefined" || typeof document === "undefined") {
        setTargetDark(nextDark);
        return;
      }

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => {
          ready: Promise<void>;
          finished?: Promise<void>;
        };
      };

      if (!doc.startViewTransition || prefersReducedMotion) {
        setTargetDark(nextDark);
        return;
      }

      const x = e ? e.clientX : window.innerWidth / 2;
      const y = e ? e.clientY : window.innerHeight / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      const keyframes = getLiquidWavefrontKeyframes(x, y, maxRadius);

      const style = document.createElement("style");
      style.textContent = `
        ::view-transition-old(root),
        ::view-transition-new(root) {
          animation: none !important;
          mix-blend-mode: normal !important;
        }
      `;
      document.head.appendChild(style);

      let transition: { ready: Promise<void>; finished?: Promise<void> };
      try {
        transition = doc.startViewTransition(() => {
          flushSync(() => {
            setTargetDark(nextDark);
          });
        });
      } catch {
        style.remove();
        setTargetDark(nextDark);
        return;
      }

      if (transition.finished) {
        void transition.finished
          .catch(() => {})
          .finally(() => {
            style.remove();
          });
      } else {
        window.setTimeout(() => style.remove(), duration + 150);
      }

      transition.ready
        .then(() => {
          document.documentElement.animate(keyframes, {
            duration,
            easing: "cubic-bezier(0.25, 1, 0.35, 1)",
            pseudoElement: "::view-transition-new(root)",
          });
        })
        .catch(() => {
          style.remove();
        });
    },
    [duration, isDark, prefersReducedMotion, setTargetDark],
  );

  return {
    isDark,
    themeKey,
    prefersReducedMotion,
    toggleMode,
    toggleWithLiquidTransition,
  };
}
