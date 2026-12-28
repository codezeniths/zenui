"use client";

import type * as React from "react";
import {
  animate,
  type HTMLMotionProps,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Typography, type TypographyOwnProps } from "../typography";
import { cn } from "#lib/cn";

export const DIA_TEXT_REVEAL_ROLE_PRESETS = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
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

export const DIA_TEXT_REVEAL_NAV_PRESETS = [
  "twilight",
  "horizon",
  "breeze",
  "vernal",
  "orchard",
  "ember",
  "prism",
  "spectrum",
] as const;

export const DIA_TEXT_REVEAL_PRESETS = [
  ...DIA_TEXT_REVEAL_ROLE_PRESETS,
  ...DIA_TEXT_REVEAL_NAV_PRESETS,
] as const;

export type DiaTextRevealPreset = (typeof DIA_TEXT_REVEAL_PRESETS)[number];

const PRESET_COLORS: Record<DiaTextRevealPreset, readonly string[]> = {
  primary: [
    "var(--primary)",
    "var(--foreground-subtle)",
    "var(--fuchsia)",
    "var(--amber)",
    "var(--info)",
  ],
  secondary: [
    "var(--foreground-subtle)",
    "var(--cyan)",
    "var(--indigo)",
    "var(--primary)",
  ],
  success: ["var(--success)", "var(--emerald)", "var(--teal)", "var(--olive)"],
  warning: ["var(--warning)", "var(--amber)", "var(--gold)", "var(--orange)"],
  info: ["var(--info)", "var(--cyan)", "var(--teal)", "var(--indigo)"],
  destructive: [
    "var(--destructive)",
    "var(--rose)",
    "var(--orange)",
    "var(--amber)",
  ],
  rose: ["var(--rose)", "var(--fuchsia)", "var(--orange)", "var(--violet)"],
  orange: ["var(--orange)", "var(--amber)", "var(--gold)", "var(--rose)"],
  amber: ["var(--amber)", "var(--gold)", "var(--warning)", "var(--orange)"],
  gold: ["var(--gold)", "var(--amber)", "var(--olive)", "var(--warning)"],
  olive: ["var(--olive)", "var(--emerald)", "var(--gold)", "var(--teal)"],
  emerald: ["var(--emerald)", "var(--teal)", "var(--success)", "var(--cyan)"],
  teal: ["var(--teal)", "var(--cyan)", "var(--emerald)", "var(--info)"],
  cyan: ["var(--cyan)", "var(--info)", "var(--teal)", "var(--indigo)"],
  indigo: ["var(--indigo)", "var(--violet)", "var(--info)", "var(--cyan)"],
  violet: ["var(--violet)", "var(--fuchsia)", "var(--indigo)", "var(--rose)"],
  fuchsia: ["var(--fuchsia)", "var(--rose)", "var(--violet)", "var(--indigo)"],
  twilight: ["var(--primary)", "var(--violet)", "var(--info)"],
  horizon: ["var(--primary)", "var(--info)", "var(--cyan)"],
  breeze: ["var(--info)", "var(--cyan)", "var(--teal)"],
  vernal: ["var(--emerald)", "var(--teal)", "var(--cyan)"],
  orchard: ["var(--gold)", "var(--olive)", "var(--emerald)"],
  ember: ["var(--amber)", "var(--orange)", "var(--rose)"],
  prism: ["var(--indigo)", "var(--violet)", "var(--fuchsia)"],
  spectrum: ["var(--info)", "var(--violet)", "var(--fuchsia)", "var(--rose)"],
};

const BAND_HALF = 17;
const SWEEP_START = -BAND_HALF;
const SWEEP_END = 100 + BAND_HALF;

function makeLinear(direction: string, ...stops: Array<string>): string {
  return `linear-gradient(${direction}, ${stops.join(", ")})`;
}

const sweepEase = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;

function buildGradient(
  pos: number,
  colors: readonly string[],
  textColor: string,
) {
  const bandStart = pos - BAND_HALF;
  const bandEnd = pos + BAND_HALF;

  if (bandEnd <= 0) {
    return makeLinear("90deg", "transparent", "transparent");
  }
  if (bandStart >= 100) {
    return makeLinear("90deg", textColor, textColor);
  }
  const n = colors.length;
  const parts: string[] = [];

  if (bandStart > 0) {
    parts.push(`${textColor} 0%`, `${textColor} ${bandStart.toFixed(2)}%`);
  }

  colors.forEach((c, i) => {
    const pct = n === 1 ? pos : bandStart + (i / (n - 1)) * BAND_HALF * 2;
    parts.push(`${c} ${pct.toFixed(2)}%`);
  });

  if (bandEnd < 100) {
    parts.push(`transparent ${bandEnd.toFixed(2)}%`, "transparent 100%");
  }

  return makeLinear("90deg", ...parts);
}

function measureWidths(el: HTMLElement, texts: string[]) {
  const ghost = el.cloneNode() as HTMLElement;
  Object.assign(ghost.style, {
    position: "absolute",
    visibility: "hidden",
    pointerEvents: "none",
    width: "auto",
    whiteSpace: "nowrap",
  });
  el.parentElement?.appendChild(ghost);
  const widths = texts.map((t) => {
    ghost.textContent = t;
    return ghost.getBoundingClientRect().width;
  });
  ghost.remove();
  return widths;
}

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (typeof ref === "function") {
    ref(value);
  } else if (ref) {
    ref.current = value;
  }
}

export interface DiaTextRevealProps
  extends
    TypographyOwnProps,
    Omit<
      HTMLMotionProps<"span">,
      | "ref"
      | "children"
      | "style"
      | "animate"
      | "transition"
      | "color"
      | "className"
    > {
  /**
   * Optional forwarded ref to the underlying root element.
   */
  ref?: React.Ref<HTMLElement> | undefined;
  /**
   * Text string or array of strings to rotate through.
   * Falls back to `children` when omitted.
   */
  text?: string | string[] | undefined;
  /**
   * Optional string or element child (used when `text` is omitted or with `asChild`).
   */
  children?: React.ReactNode | undefined;
  /**
   * Semantic or categorical preset for the travelling gradient band.
   * @defaultValue "primary"
   */
  preset?: DiaTextRevealPreset | undefined;
  /**
   * Custom colors sampled across the travelling gradient band.
   */
  colors?: readonly string[] | undefined;
  /**
   * Base ink color for revealed text.
   * @defaultValue "var(--foreground-emphasis)"
   */
  textColor?: string | undefined;
  /**
   * Duration of one reveal pass in seconds.
   * @defaultValue 1.5
   */
  duration?: number | undefined;
  /**
   * Delay before the sweep begins in seconds.
   * @defaultValue 0
   */
  delay?: number | undefined;
  /**
   * When text is an array, continuously cycle through the strings.
   * @defaultValue false
   */
  repeat?: boolean | undefined;
  /**
   * Pause between cycling strings in seconds.
   * @defaultValue 0.5
   */
  repeatDelay?: number | undefined;
  /**
   * Whether to begin animation only when scrolled into view.
   * @defaultValue true
   */
  startOnView?: boolean | undefined;
  /**
   * In-view detection triggers only once.
   * @defaultValue true
   */
  once?: boolean | undefined;
  /**
   * Lock layout width to widest string in array to prevent layout shift.
   * @defaultValue false
   */
  fixedWidth?: boolean | undefined;
}

/**
 * Drop-in typography effect sweeping a travelling semantic gradient band
 * to reveal text. Honors `prefers-reduced-motion` and cleans up timers/controls on unmount.
 */
export function DiaTextReveal({
  text,
  children,
  preset = "primary",
  colors,
  textColor = "var(--foreground-emphasis)",
  duration = 1.5,
  delay = 0,
  repeat = false,
  repeatDelay = 0.5,
  startOnView = true,
  once = true,
  className,
  fixedWidth = false,
  variant = "paragraph",
  asChild = false,
  family,
  color,
  ref,
  ...props
}: DiaTextRevealProps) {
  const fallbackText =
    typeof children === "string" || typeof children === "number"
      ? String(children)
      : "";
  const resolvedInput = text ?? fallbackText;
  const resolvedColors =
    colors && colors.length > 0 ? colors : PRESET_COLORS[preset];

  const texts = useMemo(
    () => (Array.isArray(resolvedInput) ? resolvedInput : [resolvedInput]),
    [resolvedInput],
  );
  const textKey = useMemo(
    () =>
      Array.isArray(resolvedInput) ? resolvedInput.join("\0") : resolvedInput,
    [resolvedInput],
  );
  const isMulti = texts.length > 1;
  const prefersReducedMotion = useReducedMotion();

  const spanRef = useRef<HTMLSpanElement | null>(null);
  const optsRef = useRef({
    colors: resolvedColors,
    textColor,
    duration,
    delay,
    repeat,
    repeatDelay,
    texts,
  });
  useEffect(() => {
    optsRef.current = {
      colors: resolvedColors,
      textColor,
      duration,
      delay,
      repeat,
      repeatDelay,
      texts,
    };
  }, [resolvedColors, textColor, duration, delay, repeat, repeatDelay, texts]);

  const indexRef = useRef(0);
  const hasPlayedRef = useRef(false);
  const completedRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const playRef = useRef<() => void>(() => undefined);
  const stopRef = useRef<(() => void) | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [measuredWidths, setMeasuredWidths] = useState<number[]>([]);

  const sweepPos = useMotionValue(
    prefersReducedMotion ? SWEEP_END : SWEEP_START,
  );

  const backgroundImage = useTransform(sweepPos, (pos) =>
    buildGradient(pos, optsRef.current.colors, optsRef.current.textColor),
  );

  const isInView = useInView(spanRef, { once, amount: 0.1 });

  useEffect(() => {
    const el = spanRef.current;
    if (!el || !isMulti) return;
    setMeasuredWidths(measureWidths(el, texts));
  }, [isMulti, textKey, texts]);

  useEffect(() => {
    playRef.current = () => {
      const {
        duration: d,
        delay: dl,
        repeat: rp,
        repeatDelay: rpd,
        texts: txs,
      } = optsRef.current;

      completedRef.current = false;
      sweepPos.set(SWEEP_START);

      const controls = animate(sweepPos, SWEEP_END, {
        duration: d,
        delay: dl,
        ease: sweepEase,
        onComplete() {
          completedRef.current = true;
          if (!rp || txs.length === 0) return;
          timerRef.current = setTimeout(() => {
            const next = (indexRef.current + 1) % txs.length;
            indexRef.current = next;
            setActiveIndex(next);
            playRef.current();
          }, rpd * 1000);
        },
      });

      stopRef.current = () => controls.stop();
    };
  }, [sweepPos]);

  useEffect(() => {
    if (asChild) return;
    if (prefersReducedMotion) {
      completedRef.current = true;
      sweepPos.set(SWEEP_END);
      return;
    }
    if (startOnView && !isInView) return;
    if (once && hasPlayedRef.current) return;
    hasPlayedRef.current = true;
    playRef.current();

    return () => {
      stopRef.current?.();
      clearTimeout(timerRef.current);
      if (!completedRef.current) {
        hasPlayedRef.current = false;
      }
    };
  }, [asChild, isInView, startOnView, once, prefersReducedMotion, sweepPos]);

  if (asChild) {
    return (
      <Typography
        asChild
        variant={variant}
        family={family}
        color={color}
        data-effect="dia-text-reveal"
        className={cn("align-bottom leading-none text-inherit", className)}
        ref={ref as React.Ref<never>}
        {...(props as Record<string, unknown>)}
      >
        {children}
      </Typography>
    );
  }

  const fixedW =
    isMulti && fixedWidth && measuredWidths.length > 0
      ? Math.max(...measuredWidths)
      : undefined;

  const animatedW =
    isMulti && !fixedWidth && measuredWidths[activeIndex] != null
      ? measuredWidths[activeIndex]
      : undefined;

  return (
    <Typography
      asChild
      variant={variant}
      family={family}
      color={color}
      data-effect="dia-text-reveal"
      className={cn("align-bottom leading-none text-inherit", className)}
    >
      <motion.span
        ref={(node) => {
          spanRef.current = node;
          assignRef(ref, node);
        }}
        style={{
          transform: "translateY(-2px)",
          color: prefersReducedMotion ? textColor : "transparent",
          WebkitTextFillColor: prefersReducedMotion ? textColor : "transparent",
          backgroundClip: prefersReducedMotion ? undefined : "text",
          WebkitBackgroundClip: prefersReducedMotion ? undefined : "text",
          backgroundSize: "100% 100%",
          backgroundImage: prefersReducedMotion ? undefined : backgroundImage,
          ...(isMulti && {
            display: "inline-block",
            overflow: "hidden",
            whiteSpace: "nowrap",
            verticalAlign: "bottom",
            ...(fixedW != null && { width: fixedW }),
          }),
        }}
        {...(animatedW != null ? { animate: { width: animatedW } } : {})}
        transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        {...props}
      >
        {texts[activeIndex]}
      </motion.span>
    </Typography>
  );
}
