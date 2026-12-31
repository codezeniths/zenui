"use client";

import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Info,
  Loader2,
  ShieldCheck,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import {
  type CSSProperties,
  memo,
  type MouseEvent,
  type ReactNode,
  type Ref,
  type TransitionEventHandler,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type { ToastPosition, ToastVariant } from "../types";

export const MORPH_TOAST_COLOR_ROLES = [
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
] as const;

export const MORPH_TOAST_COLORS = [
  "neutral",
  ...MORPH_TOAST_COLOR_ROLES,
] as const;

export type MorphToastColor = (typeof MORPH_TOAST_COLORS)[number];

interface MorphColorTokens {
  colorVar: string;
  onColorVar: string;
  inkVar: string;
}

const MORPH_COLOR_TOKENS: Record<MorphToastColor, MorphColorTokens> = {
  neutral: {
    colorVar: "var(--foreground-muted)",
    onColorVar: "var(--foreground-emphasis)",
    inkVar: "var(--foreground-emphasis)",
  },
  primary: {
    colorVar: "var(--primary)",
    onColorVar: "var(--primary-foreground)",
    inkVar: "var(--primary-ink)",
  },
  secondary: {
    colorVar: "var(--secondary-ink)",
    onColorVar: "var(--secondary-foreground)",
    inkVar: "var(--secondary-ink)",
  },
  success: {
    colorVar: "var(--success)",
    onColorVar: "var(--success-foreground)",
    inkVar: "var(--success-ink)",
  },
  warning: {
    colorVar: "var(--warning)",
    onColorVar: "var(--warning-foreground)",
    inkVar: "var(--warning-ink)",
  },
  destructive: {
    colorVar: "var(--destructive)",
    onColorVar: "var(--destructive-foreground)",
    inkVar: "var(--destructive-ink)",
  },
  info: {
    colorVar: "var(--info)",
    onColorVar: "var(--info-foreground)",
    inkVar: "var(--info-ink)",
  },
  rose: {
    colorVar: "var(--rose)",
    onColorVar: "var(--rose-foreground)",
    inkVar: "var(--rose-ink)",
  },
  orange: {
    colorVar: "var(--orange)",
    onColorVar: "var(--orange-foreground)",
    inkVar: "var(--orange-ink)",
  },
  amber: {
    colorVar: "var(--amber)",
    onColorVar: "var(--amber-foreground)",
    inkVar: "var(--amber-ink)",
  },
  gold: {
    colorVar: "var(--gold)",
    onColorVar: "var(--gold-foreground)",
    inkVar: "var(--gold-ink)",
  },
  olive: {
    colorVar: "var(--olive)",
    onColorVar: "var(--olive-foreground)",
    inkVar: "var(--olive-ink)",
  },
  emerald: {
    colorVar: "var(--emerald)",
    onColorVar: "var(--emerald-foreground)",
    inkVar: "var(--emerald-ink)",
  },
  teal: {
    colorVar: "var(--teal)",
    onColorVar: "var(--teal-foreground)",
    inkVar: "var(--teal-ink)",
  },
  cyan: {
    colorVar: "var(--cyan)",
    onColorVar: "var(--cyan-foreground)",
    inkVar: "var(--cyan-ink)",
  },
  indigo: {
    colorVar: "var(--indigo)",
    onColorVar: "var(--indigo-foreground)",
    inkVar: "var(--indigo-ink)",
  },
  violet: {
    colorVar: "var(--violet)",
    onColorVar: "var(--violet-foreground)",
    inkVar: "var(--violet-ink)",
  },
  fuchsia: {
    colorVar: "var(--fuchsia)",
    onColorVar: "var(--fuchsia-foreground)",
    inkVar: "var(--fuchsia-ink)",
  },
};

function getMorphCloseStyles(color: MorphToastColor): Record<string, string> {
  if (color === "neutral" || color === "secondary") {
    return {
      "--toast-close-bg": "color-mix(in oklab, var(--inset) 70%, transparent)",
      "--toast-close-color": "var(--foreground-muted)",
      "--toast-close-hover-bg": "var(--highlight)",
      "--toast-close-glow":
        "color-mix(in oklab, var(--foreground-emphasis) 14%, transparent)",
    };
  }
  const tokens = MORPH_COLOR_TOKENS[color] ?? MORPH_COLOR_TOKENS.primary;
  return {
    "--toast-close-bg": `color-mix(in oklab, ${tokens.colorVar} 16%, var(--popover) 75%)`,
    "--toast-close-color": tokens.inkVar,
    "--toast-close-hover-bg": `color-mix(in oklab, ${tokens.colorVar} 28%, var(--popover) 65%)`,
    "--toast-close-glow": `color-mix(in oklab, ${tokens.colorVar} 45%, transparent)`,
  };
}

export const MORPH_HEIGHT = 40;
export const MORPH_WIDTH = 350;
export const MORPH_DEFAULT_ROUNDNESS = 16;
export const MORPH_DURATION_MS = 600;
export const MORPH_DURATION_S = MORPH_DURATION_MS / 1000;
export const MORPH_DEFAULT_TOAST_DURATION = 6000;
export const MORPH_AUTO_EXPAND_DELAY = 150;
export const MORPH_AUTO_COLLAPSE_OFFSET = 2000;
export const MORPH_BLUR_RATIO = 0.5;
export const MORPH_PILL_PADDING = 10;
export const MORPH_MIN_EXPAND_RATIO = 2.25;
export const MORPH_SWAP_COLLAPSE_MS = 200;
export const MORPH_HEADER_EXIT_MS = MORPH_DURATION_MS * 0.7;
export const MORPH_REGION_SIGMA = 2;

export type MorphToastState =
  "success" | "loading" | "error" | "warning" | "info" | "action";

export type MorphToastAutopilot =
  | boolean
  | {
      expand?: number | undefined;
      collapse?: number | undefined;
    };

export interface MorphToastAction {
  label: string;
  onClick: () => void;
}

export type MorphToastVariant =
  Exclude<ToastVariant, "left-accent"> | "direction-accent";

export interface MorphToastProps {
  id: string | number;
  title?: ReactNode | undefined;
  description?: ReactNode | undefined;
  variant?: MorphToastVariant | undefined;
  color?: MorphToastColor | undefined;
  state?: MorphToastState | undefined;
  position?: ToastPosition | undefined;
  duration?: number | null | undefined;
  icon?: ReactNode | null | undefined;
  roundness?: number | undefined;
  autopilot?: MorphToastAutopilot | undefined;
  action?: MorphToastAction | undefined;
  closeButton?: boolean | undefined;
  refreshKey?: string | undefined;
  exiting?: boolean | undefined;
  onDismiss?: (() => void) | undefined;
  className?: string | undefined;
  ref?: Ref<HTMLDivElement> | undefined;
}

const MORPH_SPRING = {
  type: "spring" as const,
  bounce: 0.25,
  duration: MORPH_DURATION_S,
};

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

export function getMorphPillAlign(
  pos: ToastPosition,
): "left" | "center" | "right" {
  if (pos.includes("right")) return "right";
  if (pos.includes("center")) return "center";
  return "left";
}

export function getMorphExpandEdge(pos: ToastPosition): "top" | "bottom" {
  return pos.startsWith("top") ? "bottom" : "top";
}

/**
 * Returns the pill's outer anchor edge where the direction-aware accent bar sits
 * (`top` for `top-*` positions that expand downward, `bottom` for `bottom-*`).
 */
export function getMorphAccentEdge(pos: ToastPosition): "top" | "bottom" {
  return pos.startsWith("top") ? "top" : "bottom";
}

function getMorphStateIcon(
  state: MorphToastState,
  color: MorphToastColor,
): ReactNode {
  switch (state) {
    case "loading":
      return (
        <Loader2
          aria-hidden="true"
          className="size-3.5 shrink-0 animate-spin motion-reduce:animate-none"
        />
      );
    case "action":
      return <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />;
    case "error":
      return <AlertCircle aria-hidden="true" className="size-3.5 shrink-0" />;
    case "warning":
      return <AlertTriangle aria-hidden="true" className="size-3.5 shrink-0" />;
    case "info":
      return <Info aria-hidden="true" className="size-3.5 shrink-0" />;
    case "success":
    default: {
      if (color === "violet") {
        return <Sparkles aria-hidden="true" className="size-3.5 shrink-0" />;
      }
      if (color === "primary") {
        return <Zap aria-hidden="true" className="size-3.5 shrink-0" />;
      }
      if (color === "secondary") {
        return <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0" />;
      }
      if (color === "neutral") {
        return <Terminal aria-hidden="true" className="size-3.5 shrink-0" />;
      }
      return <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />;
    }
  }
}

function resolveColorFromMorphState(
  state: MorphToastState,
  explicitColor?: MorphToastColor,
): MorphToastColor {
  if (explicitColor) return explicitColor;
  switch (state) {
    case "success":
      return "success";
    case "error":
      return "destructive";
    case "warning":
      return "warning";
    case "info":
      return "info";
    case "loading":
    case "action":
    default:
      return "primary";
  }
}

function resolveMorphStateFromColor(
  color?: MorphToastColor,
  explicitState?: MorphToastState,
): MorphToastState {
  if (explicitState) return explicitState;
  switch (color) {
    case "success":
      return "success";
    case "destructive":
      return "error";
    case "warning":
      return "warning";
    case "info":
      return "info";
    default:
      return "action";
  }
}

interface MorphSurfaceTheme {
  svgFill: string;
  useGradient: boolean;
  gradStops: readonly [string, string, string];
  canvasFilterShadow: string;
  accentBarColor: string | null;
  titleColor: string;
  descColor: string;
  badgeBg: string;
  badgeColor: string;
  actionBg: string;
  actionColor: string;
  actionBorder: string;
}

function resolveMorphSurfaceTheme(
  variant: MorphToastVariant = "tint",
  color: MorphToastColor = "primary",
  gradId: string,
): MorphSurfaceTheme {
  const tokens = MORPH_COLOR_TOKENS[color] ?? MORPH_COLOR_TOKENS.primary;
  const roleColor = tokens.colorVar;
  const inkColor = tokens.inkVar;
  const isNeutral = color === "neutral";

  const baseTitleColor = isNeutral ? "var(--foreground-emphasis)" : inkColor;
  const baseBadgeBg = isNeutral
    ? "color-mix(in oklab, var(--inset) 70%, transparent)"
    : `color-mix(in oklab, ${roleColor} 18%, transparent)`;
  const baseBadgeColor = isNeutral ? "var(--foreground)" : inkColor;
  const baseActionBg = isNeutral
    ? "color-mix(in oklab, var(--inset) 60%, transparent)"
    : `color-mix(in oklab, ${roleColor} 14%, transparent)`;
  const baseActionColor = isNeutral ? "var(--foreground-emphasis)" : inkColor;
  const baseActionBorder = isNeutral
    ? "color-mix(in oklab, var(--line) 65%, transparent)"
    : `color-mix(in oklab, ${roleColor} 30%, transparent)`;

  const glassStops: readonly [string, string, string] = isNeutral
    ? [
        "color-mix(in oklab, var(--inset) 45%, var(--popover))",
        "color-mix(in oklab, var(--inset) 12%, var(--popover))",
        "var(--popover)",
      ]
    : [
        `color-mix(in oklab, ${roleColor} 20%, var(--popover))`,
        `color-mix(in oklab, ${roleColor} 7%, var(--popover))`,
        "var(--popover)",
      ];

  if (variant === "solid") {
    const solidFill = isNeutral ? "var(--inset)" : roleColor;
    const solidText = isNeutral
      ? "var(--foreground-emphasis)"
      : tokens.onColorVar;
    return {
      svgFill: solidFill,
      useGradient: false,
      gradStops: glassStops,
      canvasFilterShadow: "none",
      accentBarColor: null,
      titleColor: solidText,
      descColor: `color-mix(in oklab, ${solidText} 82%, transparent)`,
      badgeBg: `color-mix(in oklab, ${solidText} 16%, transparent)`,
      badgeColor: solidText,
      actionBg: `color-mix(in oklab, ${solidText} 16%, transparent)`,
      actionColor: solidText,
      actionBorder: `color-mix(in oklab, ${solidText} 28%, transparent)`,
    };
  }

  if (variant === "glass") {
    const glowColor = isNeutral ? "var(--inset)" : roleColor;
    return {
      svgFill: `url(#${gradId})`,
      useGradient: true,
      gradStops: glassStops,
      canvasFilterShadow: `drop-shadow(0 0 14px color-mix(in oklab, ${glowColor} 24%, transparent))`,
      accentBarColor: null,
      titleColor: baseTitleColor,
      descColor: "var(--foreground-muted)",
      badgeBg: baseBadgeBg,
      badgeColor: baseBadgeColor,
      actionBg: baseActionBg,
      actionColor: baseActionColor,
      actionBorder: baseActionBorder,
    };
  }

  if (variant === "direction-accent") {
    return {
      svgFill: `color-mix(in oklab, ${roleColor} 6%, var(--popover))`,
      useGradient: false,
      gradStops: glassStops,
      canvasFilterShadow:
        "drop-shadow(0 10px 24px color-mix(in oklab, var(--foreground-emphasis) 16%, transparent))",
      accentBarColor: roleColor,
      titleColor: baseTitleColor,
      descColor: "var(--foreground-muted)",
      badgeBg: baseBadgeBg,
      badgeColor: baseBadgeColor,
      actionBg: baseActionBg,
      actionColor: baseActionColor,
      actionBorder: baseActionBorder,
    };
  }

  if (variant === "tint") {
    const tintFill = isNeutral
      ? "color-mix(in oklab, var(--inset) 45%, var(--popover))"
      : `color-mix(in oklab, ${roleColor} 14%, var(--popover))`;
    return {
      svgFill: tintFill,
      useGradient: false,
      gradStops: glassStops,
      canvasFilterShadow: "none",
      accentBarColor: null,
      titleColor: baseTitleColor,
      descColor: "var(--foreground-muted)",
      badgeBg: baseBadgeBg,
      badgeColor: baseBadgeColor,
      actionBg: baseActionBg,
      actionColor: baseActionColor,
      actionBorder: baseActionBorder,
    };
  }

  return {
    svgFill: "var(--popover)",
    useGradient: false,
    gradStops: glassStops,
    canvasFilterShadow:
      "drop-shadow(0 10px 24px color-mix(in oklab, var(--foreground-emphasis) 18%, transparent))",
    accentBarColor: null,
    titleColor: baseTitleColor,
    descColor: "var(--foreground-muted)",
    badgeBg: baseBadgeBg,
    badgeColor: baseBadgeColor,
    actionBg: baseActionBg,
    actionColor: baseActionColor,
    actionBorder: baseActionBorder,
  };
}

interface MorphView {
  title?: ReactNode | undefined;
  description?: ReactNode | undefined;
  state: MorphToastState;
  color: MorphToastColor;
  variant: MorphToastVariant;
  icon?: ReactNode | null | undefined;
  action?: MorphToastAction | undefined;
}

const GooeyDefs = memo(function GooeyDefs({
  filterId,
  gradId,
  blur,
  width,
  height,
  useGradient,
  gradStops,
}: {
  filterId: string;
  gradId: string;
  blur: number;
  width: number;
  height: number;
  useGradient: boolean;
  gradStops: readonly [string, string, string];
}) {
  const margin = Math.max(4, blur * MORPH_REGION_SIGMA);
  return (
    <defs>
      <filter
        id={filterId}
        filterUnits="userSpaceOnUse"
        x={-margin}
        y={-margin}
        width={width + margin * 2}
        height={height + margin * 2}
        colorInterpolationFilters="sRGB"
      >
        <feGaussianBlur in="SourceGraphic" stdDeviation={blur} result="blur" />
        <feColorMatrix
          in="blur"
          type="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
      {useGradient && (
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={gradStops[0]} />
          <stop offset="60%" stopColor={gradStops[1]} />
          <stop offset="100%" stopColor={gradStops[2]} />
        </linearGradient>
      )}
    </defs>
  );
});

/**
 * Physics-driven morphing toast built on Motion springs and an SVG gooey
 * metaball filter, integrated with semantic surface tiers and all 18 toast colors.
 */
export const MorphToast = memo(function MorphToast({
  ref,
  id,
  title,
  description,
  variant = "tint",
  color,
  state,
  position,
  duration = MORPH_DEFAULT_TOAST_DURATION,
  icon,
  roundness,
  autopilot = true,
  action,
  closeButton = true,
  refreshKey,
  exiting = false,
  onDismiss,
  className,
}: MorphToastProps) {
  const uid = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion();

  const resolvedState: MorphToastState = useMemo(
    () => resolveMorphStateFromColor(color, state),
    [color, state],
  );
  const resolvedColor: MorphToastColor = useMemo(
    () => resolveColorFromMorphState(resolvedState, color),
    [resolvedState, color],
  );

  const nextView: MorphView = useMemo(
    () => ({
      title: title ?? resolvedState,
      description,
      state: resolvedState,
      color: resolvedColor,
      variant,
      icon,
      action,
    }),
    [title, resolvedState, description, resolvedColor, variant, icon, action],
  );

  const [swappedState, setSwappedState] = useState<{
    key: MorphToastProps["refreshKey"];
    view: MorphView;
  }>(() => ({ key: refreshKey, view: nextView }));
  const [isExpanded, setIsExpanded] = useState(false);
  const [ready, setReady] = useState(false);
  const [pillWidth, setPillWidth] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);
  const [detectedPos, setDetectedPos] = useState<ToastPosition>("top-right");

  const view = refreshKey !== undefined ? swappedState.view : nextView;
  const applied = refreshKey !== undefined ? swappedState.key : undefined;

  const resolvedPosition = position ?? detectedPos;
  const pillAlign = getMorphPillAlign(resolvedPosition);
  const expandEdge = getMorphExpandEdge(resolvedPosition);
  const accentEdge = getMorphAccentEdge(resolvedPosition);

  const hasDesc = Boolean(view.description) || Boolean(view.action);
  const isLoading = view.state === "loading";
  const open = hasDesc && isExpanded && !isLoading && !exiting;

  const titleSignature =
    typeof view.title === "string" || typeof view.title === "number"
      ? String(view.title)
      : (applied ?? "jsx");
  const headerKey = `${view.state}-${view.color}-${titleSignature}`;

  const safeId = String(id).replace(/[^a-zA-Z0-9_-]/g, "_");
  const filterId = `morph-gooey-${uid}-${safeId}`;
  const gradId = `morph-grad-${uid}-${safeId}`;
  const accentGradId = `morph-accent-grad-${uid}-${safeId}`;
  const accentGlowFilterId = `morph-accent-glow-filter-${uid}-${safeId}`;

  const resolvedRoundness = Math.max(0, roundness ?? MORPH_DEFAULT_ROUNDNESS);
  const blur = resolvedRoundness * MORPH_BLUR_RATIO;

  const rootRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const headerPadRef = useRef<number | null>(null);
  const autoExpandRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const autoCollapseRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swapCollapseRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastRefreshKeyRef = useRef(refreshKey);
  const isHoveredRef = useRef(false);
  const hoverExpandTimeRef = useRef(0);
  const openRef = useRef(false);
  const pendingRef = useRef<{
    key?: string | undefined;
    payload: MorphView;
  } | null>(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);

  const setMergedRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") {
        ref(node);
      } else if (ref && typeof ref === "object") {
        ref.current = node;
      }
    },
    [ref],
  );

  // Detect anchor position from parent Sonner host when position prop is omitted.
  useEffect(() => {
    if (position) return;
    const raf = requestAnimationFrame(() => {
      const host = rootRef.current?.closest("[data-sonner-toast]");
      if (!host) return;
      const y = host.getAttribute("data-y-position");
      const x = host.getAttribute("data-x-position");
      if (
        (y === "top" || y === "bottom") &&
        (x === "left" || x === "center" || x === "right")
      ) {
        setDetectedPos(`${y}-${x}` as ToastPosition);
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [position, refreshKey]);

  // Measure header pill width via RAF + ResizeObserver.
  useEffect(() => {
    const el = innerRef.current;
    const header = headerRef.current;
    if (!el || !header) return;

    const measure = () => {
      if (headerPadRef.current === null) {
        const cs = getComputedStyle(header);
        headerPadRef.current =
          parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
      }
      const pad = headerPadRef.current ?? 0;
      const w = Math.min(
        MORPH_WIDTH,
        el.scrollWidth + pad + MORPH_PILL_PADDING,
      );
      if (w > MORPH_PILL_PADDING) {
        setPillWidth((prev) => (prev === w ? prev : w));
      }
    };

    const raf = requestAnimationFrame(measure);
    let roRaf = 0;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            cancelAnimationFrame(roRaf);
            roRaf = requestAnimationFrame(measure);
          })
        : null;
    ro?.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(roRaf);
      ro?.disconnect();
    };
  }, [headerKey]);

  // Measure expandable description content height.
  useEffect(() => {
    if (!hasDesc) return;
    const el = contentRef.current;
    if (!el) return;

    const measure = () => {
      const h = el.scrollHeight;
      setContentHeight((prev) => (prev === h ? prev : h));
    };

    const raf = requestAnimationFrame(measure);
    let roRaf = 0;
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => {
            cancelAnimationFrame(roRaf);
            roRaf = requestAnimationFrame(measure);
          })
        : null;
    ro?.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(roRaf);
      ro?.disconnect();
    };
  }, [hasDesc, view.description, view.action]);

  // Flip ready flag after initial mount frame so springs don't jump from origin.
  useEffect(() => {
    const raf = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(raf);
  }, []);

  const nextViewRef = useRef(nextView);
  useEffect(() => {
    nextViewRef.current = nextView;
  });

  useEffect(() => {
    return () => {
      if (swapCollapseRef.current) {
        clearTimeout(swapCollapseRef.current);
        swapCollapseRef.current = null;
      }
      if (swapTimerRef.current) {
        clearTimeout(swapTimerRef.current);
        swapTimerRef.current = null;
      }
    };
  }, []);

  // Refresh collapse-before-swap orchestration when refreshKey changes.
  useEffect(() => {
    if (refreshKey === undefined) {
      pendingRef.current = null;
      lastRefreshKeyRef.current = refreshKey;
      return;
    }

    if (lastRefreshKeyRef.current === refreshKey) return;
    lastRefreshKeyRef.current = refreshKey;

    if (swapCollapseRef.current) {
      clearTimeout(swapCollapseRef.current);
      swapCollapseRef.current = null;
    }
    if (swapTimerRef.current) {
      clearTimeout(swapTimerRef.current);
      swapTimerRef.current = null;
    }

    const payload = nextViewRef.current;

    if (openRef.current) {
      pendingRef.current = { key: refreshKey, payload };
      swapCollapseRef.current = setTimeout(() => {
        swapCollapseRef.current = null;
        setIsExpanded(false);
      }, 0);
      swapTimerRef.current = setTimeout(() => {
        swapTimerRef.current = null;
        const pending = pendingRef.current;
        if (!pending) return;
        setIsExpanded(false);
        setSwappedState({ key: pending.key, view: pending.payload });
        pendingRef.current = null;
      }, MORPH_SWAP_COLLAPSE_MS);
    } else {
      pendingRef.current = null;
      const nextKey = refreshKey;
      swapTimerRef.current = setTimeout(() => {
        swapTimerRef.current = null;
        setSwappedState({ key: nextKey, view: payload });
      }, 0);
    }
  }, [refreshKey]);

  // Autopilot expand / collapse timers.
  useEffect(() => {
    if (autoExpandRef.current) {
      clearTimeout(autoExpandRef.current);
      autoExpandRef.current = null;
    }
    if (autoCollapseRef.current) {
      clearTimeout(autoCollapseRef.current);
      autoCollapseRef.current = null;
    }

    if (!hasDesc || exiting || isLoading || autopilot === false) {
      return;
    }

    const cfg = typeof autopilot === "object" ? autopilot : undefined;
    const finiteDuration =
      duration != null && Number.isFinite(duration) && duration > 0
        ? duration
        : MORPH_DEFAULT_TOAST_DURATION;

    const expandDelay = Math.min(
      finiteDuration,
      Math.max(0, cfg?.expand ?? MORPH_AUTO_EXPAND_DELAY),
    );
    const collapseDelay =
      cfg?.collapse !== undefined
        ? Math.min(finiteDuration, Math.max(0, cfg.collapse))
        : duration != null && Number.isFinite(duration) && duration > 0
          ? Math.max(expandDelay, finiteDuration - MORPH_AUTO_COLLAPSE_OFFSET)
          : 0;

    autoExpandRef.current = setTimeout(() => {
      autoExpandRef.current = null;
      if (!isHoveredRef.current) setIsExpanded(true);
    }, expandDelay);

    if (collapseDelay > 0) {
      autoCollapseRef.current = setTimeout(() => {
        autoCollapseRef.current = null;
        if (!isHoveredRef.current) setIsExpanded(false);
      }, collapseDelay);
    }

    return () => {
      if (autoExpandRef.current) {
        clearTimeout(autoExpandRef.current);
        autoExpandRef.current = null;
      }
      if (autoCollapseRef.current) {
        clearTimeout(autoCollapseRef.current);
        autoCollapseRef.current = null;
      }
    };
  }, [autopilot, duration, hasDesc, exiting, isLoading, applied]);

  // Derived SVG geometry.
  const minExpanded = MORPH_HEIGHT * MORPH_MIN_EXPAND_RATIO;
  const resolvedContentHeight = hasDesc ? contentHeight : 0;
  const expanded = hasDesc
    ? Math.max(minExpanded, MORPH_HEIGHT + resolvedContentHeight)
    : minExpanded;
  const svgHeight = hasDesc ? Math.max(expanded, minExpanded) : MORPH_HEIGHT;
  const expandedContent = Math.max(0, expanded - MORPH_HEIGHT);
  const resolvedPillWidth = Math.min(
    MORPH_WIDTH,
    Math.max(pillWidth || MORPH_HEIGHT, MORPH_HEIGHT),
  );
  const pillHeight = MORPH_HEIGHT + blur * 3;
  const currentPillH = open ? pillHeight : MORPH_HEIGHT;

  const pillX =
    pillAlign === "right"
      ? MORPH_WIDTH - resolvedPillWidth
      : pillAlign === "center"
        ? (MORPH_WIDTH - resolvedPillWidth) / 2
        : 0;

  // Build a slim, gently bending contour-hugging SVG path following the
  // pill's actual rounded shoulder at the active anchor edge & alignment.
  const accentGeometry = useMemo(() => {
    const pad = 1.25;
    const r = Math.min(
      resolvedRoundness,
      Math.min(resolvedPillWidth, MORPH_HEIGHT) / 2,
    );
    const arcR = Math.max(0, Math.min(r, 18));
    const tailLen = Math.min(
      Math.max(42, resolvedPillWidth * 0.56),
      Math.max(42, resolvedPillWidth - 16),
    );
    const isTop = accentEdge === "top";
    const yRim = isTop ? pad : 20 - pad;
    const yDrop = (d: number) => (isTop ? yRim + d : yRim - d);

    if (pillAlign === "left") {
      const shoulder = Math.min(arcR * 0.78, 12);
      const xStart = pillX + pad;
      const xCorner = pillX + arcR;
      const xEnd = Math.min(pillX + resolvedPillWidth - 6, xStart + tailLen);
      const d =
        arcR >= 4
          ? `M ${xStart.toFixed(1)} ${yDrop(shoulder).toFixed(1)} Q ${xStart.toFixed(1)} ${yRim.toFixed(1)} ${xCorner.toFixed(1)} ${yRim.toFixed(1)} L ${xEnd.toFixed(1)} ${yRim.toFixed(1)}`
          : `M ${xStart.toFixed(1)} ${yRim.toFixed(1)} L ${xEnd.toFixed(1)} ${yRim.toFixed(1)}`;
      return { d, fadeMode: "left" as const };
    }

    if (pillAlign === "right") {
      const shoulder = Math.min(arcR * 0.78, 12);
      const xEnd = pillX + resolvedPillWidth - pad;
      const xCorner = pillX + resolvedPillWidth - arcR;
      const xStart = Math.max(pillX + 6, xEnd - tailLen);
      const d =
        arcR >= 4
          ? `M ${xStart.toFixed(1)} ${yRim.toFixed(1)} L ${xCorner.toFixed(1)} ${yRim.toFixed(1)} Q ${xEnd.toFixed(1)} ${yRim.toFixed(1)} ${xEnd.toFixed(1)} ${yDrop(shoulder).toFixed(1)}`
          : `M ${xStart.toFixed(1)} ${yRim.toFixed(1)} L ${xEnd.toFixed(1)} ${yRim.toFixed(1)}`;
      return { d, fadeMode: "right" as const };
    }

    // Center: symmetric compact rim arc gently dipping at both ends.
    const cx = pillX + resolvedPillWidth / 2;
    const span = Math.min(
      Math.max(46, resolvedPillWidth * 0.52),
      Math.max(46, resolvedPillWidth - 20),
    );
    const x0 = cx - span / 2;
    const x1 = cx + span / 2;
    const bend = Math.min(arcR * 0.28, 3.5);
    const inset = Math.min(12, span * 0.22);
    const d = `M ${x0.toFixed(1)} ${yDrop(bend).toFixed(1)} Q ${(x0 + inset * 0.4).toFixed(1)} ${yRim.toFixed(1)} ${(x0 + inset).toFixed(1)} ${yRim.toFixed(1)} L ${(x1 - inset).toFixed(1)} ${yRim.toFixed(1)} Q ${(x1 - inset * 0.4).toFixed(1)} ${yRim.toFixed(1)} ${x1.toFixed(1)} ${yDrop(bend).toFixed(1)}`;
    return { d, fadeMode: "center" as const };
  }, [accentEdge, pillAlign, pillX, resolvedPillWidth, resolvedRoundness]);

  const surfaceTheme = useMemo(
    () => resolveMorphSurfaceTheme(view.variant, view.color, gradId),
    [view.variant, view.color, gradId],
  );

  const closeStyles = useMemo(
    () => getMorphCloseStyles(view.color),
    [view.color],
  );

  const pillAnimate = useMemo(
    () => ({
      x: pillX,
      y: expandEdge === "top" ? svgHeight - currentPillH : 0,
      width: resolvedPillWidth,
      height: currentPillH,
    }),
    [pillX, expandEdge, svgHeight, currentPillH, resolvedPillWidth],
  );

  const bodyAnimate = useMemo(
    () => ({
      y:
        expandEdge === "top"
          ? svgHeight - (open ? expanded : MORPH_HEIGHT)
          : MORPH_HEIGHT,
      height: open ? expandedContent : 0,
      opacity: open ? 1 : 0,
    }),
    [expandEdge, svgHeight, open, expanded, expandedContent],
  );

  const pillTransition = useMemo(
    () => (ready && !shouldReduceMotion ? MORPH_SPRING : { duration: 0 }),
    [ready, shouldReduceMotion],
  );

  const bodyTransition = useMemo(
    () =>
      shouldReduceMotion
        ? { duration: 0 }
        : open
          ? MORPH_SPRING
          : { ...MORPH_SPRING, bounce: 0 },
    [open, shouldReduceMotion],
  );

  const rootStyle = useMemo<CSSProperties & Record<string, string | number>>(
    () => ({
      width: MORPH_WIDTH,
      height: open ? expanded : MORPH_HEIGHT,
      "--_mh": `${open ? expanded : MORPH_HEIGHT}px`,
      "--_mpw": `${resolvedPillWidth}px`,
      "--_mpx": `${pillX}px`,
      "--_mht": `translateY(${open ? (expandEdge === "bottom" ? 3 : -3) : 0}px) scale(${open ? 0.9 : 1})`,
      "--_mco": `${open ? 1 : 0}`,
      ...closeStyles,
    }),
    [open, expanded, resolvedPillWidth, pillX, expandEdge, closeStyles],
  );

  const headerStyle = useMemo<CSSProperties>(
    () => ({
      height: MORPH_HEIGHT,
      left: pillX,
      maxWidth: resolvedPillWidth,
      transform: `translateY(${open ? (expandEdge === "bottom" ? 3 : -3) : 0}px) scale(${open ? 0.9 : 1})`,
    }),
    [pillX, resolvedPillWidth, open, expandEdge],
  );

  const handleMouseEnter = useCallback(() => {
    isHoveredRef.current = true;
    if (autoExpandRef.current) {
      clearTimeout(autoExpandRef.current);
      autoExpandRef.current = null;
    }
    if (autoCollapseRef.current) {
      clearTimeout(autoCollapseRef.current);
      autoCollapseRef.current = null;
    }
    if (hasDesc && !isLoading) {
      if (!openRef.current) {
        hoverExpandTimeRef.current = Date.now();
      }
      setIsExpanded(true);
    }
  }, [hasDesc, isLoading]);

  const handleMouseLeave = useCallback(() => {
    isHoveredRef.current = false;
    hoverExpandTimeRef.current = 0;
    setIsExpanded(false);
  }, []);

  const handleToggleExpand = useCallback(() => {
    if (!hasDesc || isLoading) return;
    if (Date.now() - hoverExpandTimeRef.current < 300) {
      hoverExpandTimeRef.current = 0;
      setIsExpanded(true);
      return;
    }
    setIsExpanded((prev) => !prev);
  }, [hasDesc, isLoading]);

  const handleTransitionEnd: TransitionEventHandler<HTMLDivElement> =
    useCallback(
      (e) => {
        if (e.propertyName !== "height" && e.propertyName !== "transform") {
          return;
        }
        if (open) return;
        const pending = pendingRef.current;
        if (!pending) return;
        if (swapTimerRef.current) {
          clearTimeout(swapTimerRef.current);
          swapTimerRef.current = null;
        }
        setSwappedState({ key: pending.key, view: pending.payload });
        pendingRef.current = null;
      },
      [open],
    );

  const handleActionClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      view.action?.onClick();
    },
    [view.action],
  );

  const handleCloseClick = useCallback(
    (e: MouseEvent<HTMLButtonElement>) => {
      e.stopPropagation();
      onDismiss?.();
    },
    [onDismiss],
  );

  const resolvedIcon =
    view.icon === null
      ? null
      : (view.icon ?? getMorphStateIcon(view.state, view.color));

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={setMergedRef}
        role="status"
        aria-live={view.color === "destructive" ? "assertive" : "polite"}
        data-slot="morph-toast"
        data-morph-toast
        data-variant={view.variant}
        data-color={view.color}
        data-state={view.state}
        data-position={pillAlign}
        data-edge={expandEdge}
        data-ready={ready}
        data-expanded={open}
        data-exiting={exiting}
        style={rootStyle}
        className={cn(
          "group/morph relative shrink-0 overflow-visible border-0 bg-transparent p-0 select-none motion-reduce:transition-none",
          ready && !exiting && "scale-100 opacity-100",
          (!ready || exiting) && "scale-95 opacity-0",
          exiting && "pointer-events-none",
          !exiting && "pointer-events-auto",
          ready &&
            !shouldReduceMotion &&
            "transition-all duration-300 ease-out",
          className,
        )}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTransitionEnd={handleTransitionEnd}
      >
        {/* SVG Gooey Metaball Canvas */}
        <div
          data-morph-canvas
          data-edge={expandEdge}
          style={{ filter: surfaceTheme.canvasFilterShadow }}
          className={cn(
            "pointer-events-none absolute inset-x-0 overflow-visible",
            expandEdge === "top" ? "bottom-0" : "top-0",
          )}
        >
          <svg
            aria-hidden="true"
            data-morph-svg
            width={MORPH_WIDTH}
            height={svgHeight}
            viewBox={`0 0 ${MORPH_WIDTH} ${svgHeight}`}
            className="block overflow-visible"
          >
            <GooeyDefs
              filterId={filterId}
              gradId={gradId}
              blur={blur}
              width={MORPH_WIDTH}
              height={svgHeight}
              useGradient={surfaceTheme.useGradient}
              gradStops={surfaceTheme.gradStops}
            />
            <g filter={`url(#${filterId})`}>
              <motion.rect
                data-morph-pill
                rx={resolvedRoundness}
                ry={resolvedRoundness}
                fill={surfaceTheme.svgFill}
                initial={false}
                animate={pillAnimate}
                transition={pillTransition}
              />
              <motion.rect
                data-morph-body
                width={MORPH_WIDTH}
                rx={resolvedRoundness}
                ry={resolvedRoundness}
                fill={surfaceTheme.svgFill}
                initial={false}
                animate={bodyAnimate}
                transition={bodyTransition}
              />
            </g>
          </svg>
        </div>

        {/* Subtle Glowing Curved Direction-Accent Rim Overlay (above surface) */}
        {surfaceTheme.accentBarColor && (
          <svg
            aria-hidden="true"
            width={MORPH_WIDTH}
            height={20}
            viewBox={`0 0 ${MORPH_WIDTH} 20`}
            className={cn(
              "z-decor pointer-events-none absolute left-0 block overflow-visible",
              accentEdge === "top" ? "top-0" : "bottom-0",
            )}
          >
            <defs>
              <linearGradient
                id={accentGradId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                {accentGeometry.fadeMode === "left" ? (
                  <>
                    <stop
                      offset="0%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.1"
                    />
                    <stop
                      offset="24%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="1"
                    />
                    <stop
                      offset="68%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.55"
                    />
                    <stop
                      offset="100%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0"
                    />
                  </>
                ) : accentGeometry.fadeMode === "right" ? (
                  <>
                    <stop
                      offset="0%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0"
                    />
                    <stop
                      offset="32%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.55"
                    />
                    <stop
                      offset="76%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="1"
                    />
                    <stop
                      offset="100%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.1"
                    />
                  </>
                ) : (
                  <>
                    <stop
                      offset="0%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0"
                    />
                    <stop
                      offset="25%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.72"
                    />
                    <stop
                      offset="50%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="1"
                    />
                    <stop
                      offset="75%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0.72"
                    />
                    <stop
                      offset="100%"
                      stopColor={surfaceTheme.accentBarColor}
                      stopOpacity="0"
                    />
                  </>
                )}
              </linearGradient>
              <filter
                id={accentGlowFilterId}
                x="-20%"
                y="-60%"
                width="140%"
                height="220%"
              >
                <feGaussianBlur stdDeviation="2.6" />
              </filter>
            </defs>

            {/* Soft luminous aura following the curved shoulder contour */}
            <motion.path
              aria-hidden="true"
              data-morph-accent-glow
              d={accentGeometry.d}
              fill="none"
              stroke={`url(#${accentGradId})`}
              strokeWidth={4}
              strokeOpacity={0.5}
              strokeLinecap="round"
              filter={`url(#${accentGlowFilterId})`}
              initial={false}
              animate={{ d: accentGeometry.d }}
              transition={pillTransition}
            />
            {/* Slim crisp glowing accent core */}
            <motion.path
              aria-hidden="true"
              data-morph-accent
              data-accent-edge={accentEdge}
              data-accent-align={pillAlign}
              d={accentGeometry.d}
              fill="none"
              stroke={`url(#${accentGradId})`}
              strokeWidth={1.6}
              strokeLinecap="round"
              initial={false}
              animate={{ d: accentGeometry.d }}
              transition={pillTransition}
            />
          </svg>
        )}

        {/* Morphing Header Pill Content */}
        <div
          ref={headerRef}
          data-morph-header
          data-edge={expandEdge}
          style={headerStyle}
          className={cn(
            "z-decor pointer-events-none absolute flex items-center overflow-hidden p-2 motion-reduce:transition-none",
            expandEdge === "top" ? "bottom-0" : "top-0",
            ready && !shouldReduceMotion && "transition-all duration-300",
          )}
        >
          <div className="relative inline-flex h-full items-center">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                ref={innerRef}
                key={headerKey}
                data-morph-header-inner
                initial={
                  shouldReduceMotion
                    ? { opacity: 1 }
                    : { opacity: 0, filter: "blur(6px)" }
                }
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={
                  shouldReduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(6px)" }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0 }
                    : { duration: 0.28, ease: EASE_OUT }
                }
                className="flex max-w-80 items-center gap-2 whitespace-nowrap"
              >
                {hasDesc && !isLoading ? (
                  <Button
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    aria-expanded={open}
                    onClick={handleToggleExpand}
                    className="focus-visible:outline-halo pointer-events-auto flex min-w-0 cursor-pointer items-center gap-2 rounded-full outline-hidden focus-visible:outline-2 focus-visible:outline-offset-2"
                  >
                    {resolvedIcon !== null && (
                      <div
                        data-morph-badge
                        data-state={view.state}
                        className="flex size-6 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: surfaceTheme.badgeBg,
                          color: surfaceTheme.badgeColor,
                        }}
                      >
                        {resolvedIcon}
                      </div>
                    )}
                    <Typography
                      as="span"
                      variant="label"
                      weight="semibold"
                      color="inherit"
                      data-morph-title
                      className="min-w-0 truncate leading-none"
                      style={{ color: surfaceTheme.titleColor }}
                    >
                      {view.title}
                    </Typography>
                  </Button>
                ) : (
                  <div className="flex min-w-0 items-center gap-2">
                    {resolvedIcon !== null && (
                      <div
                        data-morph-badge
                        data-state={view.state}
                        className="flex size-6 shrink-0 items-center justify-center rounded-full"
                        style={{
                          backgroundColor: surfaceTheme.badgeBg,
                          color: surfaceTheme.badgeColor,
                        }}
                      >
                        {resolvedIcon}
                      </div>
                    )}
                    <Typography
                      as="span"
                      variant="label"
                      weight="semibold"
                      color="inherit"
                      data-morph-title
                      className="min-w-0 truncate leading-none"
                      style={{ color: surfaceTheme.titleColor }}
                    >
                      {view.title}
                    </Typography>
                  </div>
                )}

                {closeButton && onDismiss && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs-full"
                    aria-label="Close notification"
                    data-morph-close
                    onClick={handleCloseClick}
                    className="pointer-events-auto ml-0.5 size-6 shrink-0 rounded-full border p-0 backdrop-blur-sm transition-transform hover:scale-105 active:scale-95"
                    style={{
                      backgroundColor: closeStyles["--toast-close-bg"],
                      color: closeStyles["--toast-close-color"],
                      borderColor: `color-mix(in oklab, ${closeStyles["--toast-close-color"] ?? "var(--line)"} 30%, transparent)`,
                    }}
                  >
                    <X aria-hidden="true" className="size-3" />
                  </Button>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Expandable Card Body */}
        {hasDesc && (
          <div
            data-morph-content
            data-edge={expandEdge}
            data-visible={open}
            aria-hidden={!open}
            style={{ top: expandEdge === "top" ? 0 : MORPH_HEIGHT }}
            className={cn(
              "z-raised absolute left-0 w-full motion-reduce:transition-none",
              open
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0",
              ready &&
                !shouldReduceMotion &&
                (open
                  ? "transition-opacity delay-150 duration-300 ease-out"
                  : "transition-opacity duration-100 ease-out"),
            )}
          >
            <div
              ref={contentRef}
              data-morph-description
              className="w-full px-4 pt-3 pb-4 text-left"
            >
              {view.description && (
                <Typography
                  as="div"
                  variant="caption"
                  color="inherit"
                  className="leading-relaxed text-pretty"
                  style={{ color: surfaceTheme.descColor }}
                >
                  {view.description}
                </Typography>
              )}
              {view.action && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  data-morph-action
                  tabIndex={open ? 0 : -1}
                  onClick={handleActionClick}
                  className="mt-2.5 h-7 cursor-pointer rounded-full border px-3 text-xs font-medium"
                  style={{
                    backgroundColor: surfaceTheme.actionBg,
                    color: surfaceTheme.actionColor,
                    borderColor: surfaceTheme.actionBorder,
                  }}
                >
                  {view.action.label}
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </MotionConfig>
  );
});
