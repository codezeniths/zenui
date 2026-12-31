"use client";

import * as React from "react";

import { cn } from "#lib/cn";

import type {
  NavigationListener,
  NavigationProgressBarProps,
  NavigationProgressBarVariant,
} from "./types";
import {
  navigationProgressBarInnerVariants,
  navigationProgressBarVariants,
} from "./navigation-progress-bar.variants";

const DEFAULT_CHANNEL = "global";
const channelListeners = new Map<string, Set<NavigationListener>>();

const historyPatchListeners = new Set<() => void>();
let origPushState: History["pushState"] | null = null;
let origReplaceState: History["replaceState"] | null = null;
let wrappedPushState: History["pushState"] | null = null;
let wrappedReplaceState: History["replaceState"] | null = null;

function notifyHistoryListeners() {
  queueMicrotask(() => {
    for (const listener of historyPatchListeners) {
      listener();
    }
  });
}

function subscribeHistoryChanges(listener: () => void): () => void {
  if (typeof window === "undefined" || !window.history) {
    return () => {};
  }
  if (historyPatchListeners.size === 0) {
    // eslint-disable-next-line @typescript-eslint/unbound-method -- Restored unbound and invoked via .apply(this, args).
    origPushState = window.history.pushState;
    // eslint-disable-next-line @typescript-eslint/unbound-method -- Restored unbound and invoked via .apply(this, args).
    origReplaceState = window.history.replaceState;
    wrappedPushState = function pushStatePatched(
      this: History,
      ...args: Parameters<History["pushState"]>
    ) {
      notifyHistoryListeners();
      return origPushState!.apply(this, args);
    };
    wrappedReplaceState = function replaceStatePatched(
      this: History,
      ...args: Parameters<History["replaceState"]>
    ) {
      notifyHistoryListeners();
      return origReplaceState!.apply(this, args);
    };
    window.history.pushState = wrappedPushState;
    window.history.replaceState = wrappedReplaceState;
  }
  historyPatchListeners.add(listener);

  return () => {
    historyPatchListeners.delete(listener);
    if (historyPatchListeners.size === 0) {
      if (window.history.pushState === wrappedPushState && origPushState) {
        window.history.pushState = origPushState;
      }
      if (
        window.history.replaceState === wrappedReplaceState &&
        origReplaceState
      ) {
        window.history.replaceState = origReplaceState;
      }
      origPushState = null;
      origReplaceState = null;
      wrappedPushState = null;
      wrappedReplaceState = null;
    }
  };
}

function emit(
  channel: string,
  status: "start" | "complete" | "reset",
  value?: number,
) {
  channelListeners.get(channel)?.forEach((listener) => listener(status, value));
}

export function startNavigationProgress(channel: string = DEFAULT_CHANNEL) {
  emit(channel, "start");
}

export function completeNavigationProgress(channel: string = DEFAULT_CHANNEL) {
  emit(channel, "complete");
}

export function setNavigationProgress(
  value: number,
  channel: string = DEFAULT_CHANNEL,
) {
  emit(channel, "start", value);
}

export function resetNavigationProgress(channel: string = DEFAULT_CHANNEL) {
  emit(channel, "reset");
}

interface GradientStop {
  offset: string;
  token: string;
}

const GRADIENT_STOPS: Partial<
  Record<NavigationProgressBarVariant, readonly GradientStop[]>
> = {
  twilight: [
    { offset: "0%", token: "var(--primary)" },
    { offset: "52%", token: "var(--violet)" },
    { offset: "100%", token: "var(--info)" },
  ],
  horizon: [
    { offset: "0%", token: "var(--primary)" },
    { offset: "55%", token: "var(--info)" },
    { offset: "100%", token: "var(--cyan)" },
  ],
  breeze: [
    { offset: "0%", token: "var(--info)" },
    { offset: "50%", token: "var(--cyan)" },
    { offset: "100%", token: "var(--teal)" },
  ],
  vernal: [
    { offset: "0%", token: "var(--emerald)" },
    { offset: "50%", token: "var(--teal)" },
    { offset: "100%", token: "var(--cyan)" },
  ],
  orchard: [
    { offset: "0%", token: "var(--gold)" },
    { offset: "48%", token: "var(--olive)" },
    { offset: "100%", token: "var(--emerald)" },
  ],
  ember: [
    { offset: "0%", token: "var(--amber)" },
    { offset: "50%", token: "var(--orange)" },
    { offset: "100%", token: "var(--rose)" },
  ],
  prism: [
    { offset: "0%", token: "var(--indigo)" },
    { offset: "50%", token: "var(--violet)" },
    { offset: "100%", token: "var(--fuchsia)" },
  ],
  spectrum: [
    { offset: "0%", token: "var(--info)" },
    { offset: "36%", token: "var(--violet)" },
    { offset: "70%", token: "var(--fuchsia)" },
    { offset: "100%", token: "var(--rose)" },
  ],
};

function clampProgress(value: number): number {
  return Math.max(0, Math.min(100, value));
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Top-edge SPA route transition indicator supporting solid and smooth
 * multi-stop semantic SVG gradients, optional subtle glow, and a continuous
 * frame-synced easing engine (zero discrete step-and-stop jitter).
 */
export function NavigationProgressBar({
  height = "default",
  variant = "primary",
  glow = false,
  channel = DEFAULT_CHANNEL,
  forceVisible = false,
  initialProgress = 0,
  className,
  barClassName,
  style,
  ...props
}: NavigationProgressBarProps) {
  const gradientId = React.useId();
  const [prevInitial, setPrevInitial] = React.useState(initialProgress);
  const [progress, setProgress] = React.useState(
    clampProgress(initialProgress),
  );
  const [isVisible, setIsVisible] = React.useState(
    forceVisible || initialProgress > 0,
  );
  const [isTrickling, setIsTrickling] = React.useState(false);

  if (initialProgress !== prevInitial) {
    setPrevInitial(initialProgress);
    setProgress(clampProgress(initialProgress));
  }

  const barRef = React.useRef<HTMLDivElement | null>(null);
  const progressRef = React.useRef(clampProgress(initialProgress));
  const rafRef = React.useRef<number | null>(null);
  const finishTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  React.useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const applyBarWidth = React.useCallback((value: number) => {
    const clamped = clampProgress(value);
    progressRef.current = clamped;
    if (barRef.current) {
      barRef.current.style.width = `${clamped}%`;
    }
  }, []);

  const clearTimers = React.useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (finishTimeoutRef.current) {
      clearTimeout(finishTimeoutRef.current);
      finishTimeoutRef.current = null;
    }
  }, []);

  const startProgress = React.useCallback(
    (customVal?: number) => {
      clearTimers();
      setIsVisible(true);

      if (customVal !== undefined) {
        const target = clampProgress(customVal);
        setIsTrickling(false);
        setProgress(target);
        return;
      }

      // Soft launch directly from current position (or a tiny initial nudge from 0).
      const startVal =
        progressRef.current > 0 && progressRef.current < 90
          ? progressRef.current
          : 6;
      applyBarWidth(startVal);
      setProgress(startVal);

      if (prefersReducedMotion()) {
        setIsTrickling(false);
        applyBarWidth(72);
        setProgress(72);
        return;
      }

      setIsTrickling(true);
      let lastTime = performance.now();

      const tick = (now: number) => {
        const dt = Math.min((now - lastTime) / 1000, 0.05);
        lastTime = now;

        const current = progressRef.current;
        const ceiling = 92;
        // Continuous exponential ease toward 92%: fast graceful launch,
        // silky tapering glide, never stops-and-starts in discrete ticks.
        const rate = current < 35 ? 1.55 : current < 65 ? 0.65 : 0.28;
        const next = current + (ceiling - current) * (1 - Math.exp(-dt * rate));

        applyBarWidth(next);

        if (ceiling - next > 0.15) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          rafRef.current = null;
          setProgress(progressRef.current);
          setIsTrickling(false);
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [applyBarWidth, clearTimers],
  );

  const completeProgress = React.useCallback(() => {
    clearTimers();
    setIsTrickling(false);
    setProgress(progressRef.current);

    // Next frame triggers the soft CSS glide from the exact live rAF position to 100%.
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      applyBarWidth(100);
      setProgress(100);
    });

    finishTimeoutRef.current = setTimeout(() => {
      if (!forceVisible) {
        setIsVisible(false);
        applyBarWidth(0);
        setProgress(0);
      }
    }, 520);
  }, [applyBarWidth, clearTimers, forceVisible]);

  const resetProgress = React.useCallback(() => {
    clearTimers();
    setIsTrickling(false);
    if (forceVisible) {
      applyBarWidth(0);
      setProgress(0);
      return;
    }
    setIsVisible(false);
    applyBarWidth(0);
    setProgress(0);
  }, [applyBarWidth, clearTimers, forceVisible]);

  React.useEffect(() => {
    const handleStatus: NavigationListener = (status, value) => {
      if (status === "start") {
        startProgress(value);
      } else if (status === "complete") {
        completeProgress();
      } else if (status === "reset") {
        resetProgress();
      }
    };

    let set = channelListeners.get(channel);
    if (!set) {
      set = new Set();
      channelListeners.set(channel, set);
    }
    set.add(handleStatus);
    return () => {
      set.delete(handleStatus);
      if (set.size === 0) {
        channelListeners.delete(channel);
      }
      clearTimers();
    };
  }, [channel, startProgress, completeProgress, resetProgress, clearTimers]);

  React.useEffect(() => {
    const handlePopState = () => {
      completeProgress();
    };
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [completeProgress]);

  React.useEffect(() => {
    return subscribeHistoryChanges(completeProgress);
  }, [completeProgress]);

  React.useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
        return;

      const anchor =
        event.target instanceof Element ? event.target.closest("a") : null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;
      if (
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      )
        return;

      try {
        const targetUrl = new URL(anchor.href, window.location.href);
        const currentUrl = new URL(window.location.href);

        if (targetUrl.origin !== currentUrl.origin) return;

        if (
          targetUrl.pathname !== currentUrl.pathname ||
          targetUrl.search !== currentUrl.search
        ) {
          startProgress();
        }
      } catch {
        // Ignore malformed URLs.
      }
    };

    document.addEventListener("click", handleGlobalClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleGlobalClick, {
        capture: true,
      });
    };
  }, [startProgress]);

  const active = forceVisible || isVisible;
  const clamped = clampProgress(progress);
  const resolvedVariant = variant ?? "primary";
  const stops = GRADIENT_STOPS[resolvedVariant];

  return (
    <div
      data-slot="navigation-progress-bar"
      data-glow={glow ? "true" : "false"}
      data-trickling={isTrickling ? "true" : "false"}
      aria-hidden="true"
      className={cn(navigationProgressBarVariants({ height }), className)}
      style={{
        opacity: active ? 1 : 0,
        transition: active
          ? "opacity 180ms ease-out"
          : "opacity 320ms ease-out",
        pointerEvents: "none",
        ...style,
      }}
      {...props}
    >
      <div
        ref={barRef}
        data-slot="navigation-progress-bar-inner"
        data-variant={resolvedVariant}
        className={cn(
          navigationProgressBarInnerVariants({
            variant: resolvedVariant,
            glow,
          }),
          barClassName,
        )}
        style={{
          width: `${clamped}%`,
          // Zero CSS transition while rAF drives frame-by-frame motion;
          // silky deceleration curve on explicit jumps and completion.
          transition: isTrickling
            ? "none"
            : clamped === 100
              ? "width 340ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "width 520ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {stops ? (
          <svg
            aria-hidden="true"
            focusable="false"
            preserveAspectRatio="none"
            className="block size-full rounded-r-full"
          >
            <defs>
              <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                {stops.map((stop) => (
                  <stop
                    key={stop.offset}
                    offset={stop.offset}
                    stopColor={stop.token}
                  />
                ))}
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${gradientId})`} />
          </svg>
        ) : null}
        {glow && clamped > 0 && (
          <div
            aria-hidden="true"
            className="zen-nav-progress-tip absolute inset-y-0 right-0 w-1.5 rounded-full"
          />
        )}
      </div>
    </div>
  );
}
