"use client";

import type * as React from "react";
import { type RefObject, useCallback, useEffect, useState } from "react";

import type { TabsProps } from "../../types";

export const TAB_EFFECT_TONES = [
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

export type TabEffectTone = (typeof TAB_EFFECT_TONES)[number];

export type TabEffectDisplayMode = "both" | "icon" | "text";

export interface SwipeTabItem {
  id: string;
  title: string;
  icon?: React.ReactNode | undefined;
  content?: React.ReactNode | undefined;
  disabled?: boolean | undefined;
}

export interface TabEffectItem extends SwipeTabItem {
  /** Optional short badge rendered next to the tab label or inside content panels. */
  badge?: string | undefined;
}

export interface BaseTabEffectProps extends Omit<
  TabsProps,
  "children" | "variant"
> {
  items?: TabEffectItem[] | undefined;
  children?: React.ReactNode | undefined;
  tone?: TabEffectTone | undefined;
  /**
   * Controls whether triggers render icon + label, icon-only, or text-only.
   * @defaultValue "both"
   */
  displayMode?: TabEffectDisplayMode | undefined;
  listClassName?: string | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export function resolveTriggerDisplay(
  item: TabEffectItem,
  displayMode: TabEffectDisplayMode = "both",
) {
  const showIcon = Boolean(item.icon) && displayMode !== "text";
  const showText =
    Boolean(item.title) && (displayMode !== "icon" || !item.icon);
  return { showIcon, showText };
}

export interface ToneTokenSet {
  solid: string;
  tint: string;
  textInk: string;
  colorVar: string;
  onColorVar: string;
  glowVar: string;
}

export const TABS_TONE_TOKENS: Record<TabEffectTone, ToneTokenSet> = {
  primary: {
    solid: "bg-primary text-primary-foreground",
    tint: "bg-primary-muted text-primary-ink border-control",
    textInk: "text-primary-ink",
    colorVar: "var(--primary)",
    onColorVar: "var(--primary-foreground)",
    glowVar: "color-mix(in oklab, var(--primary) 38%, transparent)",
  },
  secondary: {
    solid:
      "bg-secondary-emphasis text-secondary-foreground border border-control",
    tint: "bg-secondary-muted text-secondary-ink border-control",
    textInk: "text-secondary-ink",
    colorVar: "var(--secondary-emphasis)",
    onColorVar: "var(--secondary-foreground)",
    glowVar: "color-mix(in oklab, var(--foreground-muted) 30%, transparent)",
  },
  success: {
    solid: "bg-success text-success-foreground",
    tint: "bg-success-muted text-success-ink border-control",
    textInk: "text-success-ink",
    colorVar: "var(--success)",
    onColorVar: "var(--success-foreground)",
    glowVar: "color-mix(in oklab, var(--success) 38%, transparent)",
  },
  warning: {
    solid: "bg-warning text-warning-foreground",
    tint: "bg-warning-muted text-warning-ink border-control",
    textInk: "text-warning-ink",
    colorVar: "var(--warning)",
    onColorVar: "var(--warning-foreground)",
    glowVar: "color-mix(in oklab, var(--warning) 38%, transparent)",
  },
  info: {
    solid: "bg-info text-info-foreground",
    tint: "bg-info-muted text-info-ink border-control",
    textInk: "text-info-ink",
    colorVar: "var(--info)",
    onColorVar: "var(--info-foreground)",
    glowVar: "color-mix(in oklab, var(--info) 38%, transparent)",
  },
  destructive: {
    solid: "bg-destructive text-destructive-foreground",
    tint: "bg-destructive-muted text-destructive-ink border-control",
    textInk: "text-destructive-ink",
    colorVar: "var(--destructive)",
    onColorVar: "var(--destructive-foreground)",
    glowVar: "color-mix(in oklab, var(--destructive) 38%, transparent)",
  },
  rose: {
    solid: "bg-rose text-rose-foreground",
    tint: "bg-rose-muted text-rose-ink border-control",
    textInk: "text-rose-ink",
    colorVar: "var(--rose)",
    onColorVar: "var(--rose-foreground)",
    glowVar: "color-mix(in oklab, var(--rose) 38%, transparent)",
  },
  orange: {
    solid: "bg-orange text-orange-foreground",
    tint: "bg-orange-muted text-orange-ink border-control",
    textInk: "text-orange-ink",
    colorVar: "var(--orange)",
    onColorVar: "var(--orange-foreground)",
    glowVar: "color-mix(in oklab, var(--orange) 38%, transparent)",
  },
  amber: {
    solid: "bg-amber text-amber-foreground",
    tint: "bg-amber-muted text-amber-ink border-control",
    textInk: "text-amber-ink",
    colorVar: "var(--amber)",
    onColorVar: "var(--amber-foreground)",
    glowVar: "color-mix(in oklab, var(--amber) 38%, transparent)",
  },
  gold: {
    solid: "bg-gold text-gold-foreground",
    tint: "bg-gold-muted text-gold-ink border-control",
    textInk: "text-gold-ink",
    colorVar: "var(--gold)",
    onColorVar: "var(--gold-foreground)",
    glowVar: "color-mix(in oklab, var(--gold) 38%, transparent)",
  },
  olive: {
    solid: "bg-olive text-olive-foreground",
    tint: "bg-olive-muted text-olive-ink border-control",
    textInk: "text-olive-ink",
    colorVar: "var(--olive)",
    onColorVar: "var(--olive-foreground)",
    glowVar: "color-mix(in oklab, var(--olive) 38%, transparent)",
  },
  emerald: {
    solid: "bg-emerald text-emerald-foreground",
    tint: "bg-emerald-muted text-emerald-ink border-control",
    textInk: "text-emerald-ink",
    colorVar: "var(--emerald)",
    onColorVar: "var(--emerald-foreground)",
    glowVar: "color-mix(in oklab, var(--emerald) 38%, transparent)",
  },
  teal: {
    solid: "bg-teal text-teal-foreground",
    tint: "bg-teal-muted text-teal-ink border-control",
    textInk: "text-teal-ink",
    colorVar: "var(--teal)",
    onColorVar: "var(--teal-foreground)",
    glowVar: "color-mix(in oklab, var(--teal) 38%, transparent)",
  },
  cyan: {
    solid: "bg-cyan text-cyan-foreground",
    tint: "bg-cyan-muted text-cyan-ink border-control",
    textInk: "text-cyan-ink",
    colorVar: "var(--cyan)",
    onColorVar: "var(--cyan-foreground)",
    glowVar: "color-mix(in oklab, var(--cyan) 38%, transparent)",
  },
  indigo: {
    solid: "bg-indigo text-indigo-foreground",
    tint: "bg-indigo-muted text-indigo-ink border-control",
    textInk: "text-indigo-ink",
    colorVar: "var(--indigo)",
    onColorVar: "var(--indigo-foreground)",
    glowVar: "color-mix(in oklab, var(--indigo) 38%, transparent)",
  },
  violet: {
    solid: "bg-violet text-violet-foreground",
    tint: "bg-violet-muted text-violet-ink border-control",
    textInk: "text-violet-ink",
    colorVar: "var(--violet)",
    onColorVar: "var(--violet-foreground)",
    glowVar: "color-mix(in oklab, var(--violet) 38%, transparent)",
  },
  fuchsia: {
    solid: "bg-fuchsia text-fuchsia-foreground",
    tint: "bg-fuchsia-muted text-fuchsia-ink border-control",
    textInk: "text-fuchsia-ink",
    colorVar: "var(--fuchsia)",
    onColorVar: "var(--fuchsia-foreground)",
    glowVar: "color-mix(in oklab, var(--fuchsia) 38%, transparent)",
  },
};

export function useControlledTab(
  items: SwipeTabItem[] | undefined,
  defaultValue: string | undefined,
  controlledValue: string | undefined,
  onValueChange: ((value: string) => void) | undefined,
) {
  const initial = defaultValue ?? items?.[0]?.id ?? "";
  const [internalValue, setInternalValue] = useState<string>(initial);
  const currentValue =
    controlledValue !== undefined ? controlledValue : internalValue;

  const handleTabChange = useCallback(
    (next: string) => {
      if (controlledValue === undefined) {
        setInternalValue(next);
      }
      onValueChange?.(next);
    },
    [controlledValue, onValueChange],
  );

  return { currentValue, handleTabChange };
}

export interface TabTriggerRect {
  value: string;
  left: number;
  top: number;
  width: number;
  height: number;
  centerX: number;
  centerY: number;
}

export interface ActiveTabGeometry {
  activeRect: TabTriggerRect | null;
  allRects: TabTriggerRect[];
  containerWidth: number;
  containerHeight: number;
}

/**
 * Shared ResizeObserver + MutationObserver hook measuring trigger positions
 * relative to their TabsList container for dynamic SVG contours, notches, and lens overlays.
 */
export function useActiveTabGeometry(
  listRef: RefObject<HTMLDivElement | null>,
  activeValue: string,
): ActiveTabGeometry {
  const [geometry, setGeometry] = useState<ActiveTabGeometry>({
    activeRect: null,
    allRects: [],
    containerWidth: 0,
    containerHeight: 0,
  });

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const measure = () => {
      const containerWidth = list.clientWidth;
      const containerHeight = list.clientHeight;
      const triggers = list.querySelectorAll<HTMLElement>(
        '[data-slot="tabs-trigger"]',
      );
      const allRects: TabTriggerRect[] = [];
      let activeRect: TabTriggerRect | null = null;

      triggers.forEach((trigger, index) => {
        const left = trigger.offsetLeft;
        const top = trigger.offsetTop;
        const width = trigger.offsetWidth;
        const height = trigger.offsetHeight;
        const val =
          trigger.getAttribute("data-value") ??
          trigger.getAttribute("id") ??
          String(index);
        const rect: TabTriggerRect = {
          value: val,
          left,
          top,
          width,
          height,
          centerX: left + width / 2,
          centerY: top + height / 2,
        };
        allRects.push(rect);
        if (trigger.getAttribute("data-state") === "active") {
          activeRect = rect;
        }
      });

      setGeometry((prev) => {
        if (
          prev.containerWidth === containerWidth &&
          prev.containerHeight === containerHeight &&
          prev.activeRect?.value === activeRect?.value &&
          prev.activeRect?.left === activeRect?.left &&
          prev.activeRect?.top === activeRect?.top &&
          prev.activeRect?.width === activeRect?.width &&
          prev.activeRect?.height === activeRect?.height &&
          prev.allRects.length === allRects.length &&
          prev.allRects.every((r, i) => {
            const next = allRects[i];
            return (
              next !== undefined &&
              r.value === next.value &&
              r.left === next.left &&
              r.top === next.top &&
              r.width === next.width &&
              r.height === next.height
            );
          })
        ) {
          return prev;
        }
        return {
          activeRect,
          allRects,
          containerWidth,
          containerHeight,
        };
      });
    };

    let rafId = requestAnimationFrame(measure);
    const scheduleMeasure = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(scheduleMeasure)
        : null;
    if (ro) {
      ro.observe(list);
      list
        .querySelectorAll<HTMLElement>('[data-slot="tabs-trigger"]')
        .forEach((el) => {
          ro.observe(el);
        });
    }

    const mo =
      typeof MutationObserver !== "undefined"
        ? new MutationObserver((records) => {
            const relevant = records.some(
              (rec) =>
                rec.target instanceof Element &&
                rec.target.matches('[data-slot="tabs-trigger"]'),
            );
            if (relevant) scheduleMeasure();
          })
        : null;
    if (mo) {
      mo.observe(list, {
        attributes: true,
        subtree: true,
        attributeFilter: ["data-state"],
      });
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro?.disconnect();
      mo?.disconnect();
    };
  }, [listRef, activeValue]);

  return geometry;
}
