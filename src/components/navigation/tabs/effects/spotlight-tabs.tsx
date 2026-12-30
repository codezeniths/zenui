"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type BaseTabEffectProps,
  resolveTriggerDisplay,
  TABS_TONE_TOKENS,
  useActiveTabGeometry,
  useControlledTab,
} from "./_shared/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";
import type { TabsSize } from "../types";

export interface SpotlightTabsProps extends BaseTabEffectProps {
  /**
   * Show the conical overhead spotlight beam beneath the active LED bar.
   * @defaultValue true
   */
  showBeam?: boolean | undefined;
  /** Optional className override for the overhead limelight emitter bar. */
  limelightClassName?: string | undefined;
}

interface SpotlightSizeSpec {
  listClass: string;
  barWidth: number;
  barSizeClass: string;
  coneHeightClass: string;
  iconTriggerPadding: string;
  textTriggerPadding: string;
  iconBoxClass: string;
}

const SPOTLIGHT_SIZE_CONFIG: Record<TabsSize, SpotlightSizeSpec> = {
  sm: {
    listClass: "h-12 px-1.5",
    barWidth: 36,
    barSizeClass: "w-9 h-1",
    coneHeightClass: "h-11",
    iconTriggerPadding: "px-3.5",
    textTriggerPadding: "px-3",
    iconBoxClass: "size-4",
  },
  md: {
    listClass: "h-16 px-2",
    barWidth: 44,
    barSizeClass: "w-11 h-1",
    coneHeightClass: "h-14",
    iconTriggerPadding: "px-5",
    textTriggerPadding: "px-4",
    iconBoxClass: "size-5",
  },
  lg: {
    listClass: "h-20 px-2.5",
    barWidth: 52,
    barSizeClass: "w-13 h-1.5",
    coneHeightClass: "h-16",
    iconTriggerPadding: "px-6",
    textTriggerPadding: "px-5",
    iconBoxClass: "size-6",
  },
};

/**
 * Overhead Limelight Spotlight Tabs effect.
 *
 * Slides a flush top-edge LED emitter bar and a downward trapezoidal spotlight
 * cone across a navigation rail, illuminating the active tab while gently
 * dimming unlit items.
 */
export function SpotlightTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  limelightClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  size = "md",
  tone = "primary",
  displayMode = "both",
  showBeam = true,
  ...props
}: SpotlightTabsProps) {
  const uid = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;
  const sizeKey: TabsSize = size ?? "md";
  const sizeCfg = SPOTLIGHT_SIZE_CONFIG[sizeKey] ?? SPOTLIGHT_SIZE_CONFIG.md;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const hasActiveRect = geometry.activeRect !== null;
  const targetLeft = geometry.activeRect
    ? geometry.activeRect.centerX - sizeCfg.barWidth / 2
    : 0;

  useEffect(() => {
    if (!hasActiveRect || isReady) return;
    const rafId = requestAnimationFrame(() => {
      setIsReady(true);
    });
    return () => cancelAnimationFrame(rafId);
  }, [hasActiveRect, isReady]);

  return (
    <Tabs
      ref={ref}
      data-effect="spotlight"
      data-tone={tone}
      data-display-mode={displayMode}
      value={currentValue}
      onValueChange={handleTabChange}
      variant="pills"
      size={size}
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    >
      {items && items.length > 0 ? (
        <>
          <div className="flex justify-center">
            <TabsList
              ref={listRef}
              className={cn(
                "bg-card text-card-foreground border-line relative inline-flex w-fit items-center gap-0.5 overflow-hidden rounded-xl border py-0 backdrop-blur-md",
                sizeCfg.listClass,
                listClassName,
              )}
            >
              <motion.div
                aria-hidden="true"
                data-slot="spotlight-tabs-beam"
                className={cn(
                  "z-raised pointer-events-none absolute top-0 left-0 rounded-full",
                  sizeCfg.barSizeClass,
                  limelightClassName,
                )}
                style={{
                  backgroundColor: toneTokens.colorVar,
                  boxShadow: showBeam
                    ? `0 0 12px 1px ${toneTokens.glowVar}, 0 28px 16px 2px color-mix(in oklab, ${toneTokens.colorVar} 45%, transparent)`
                    : `0 0 12px 1px ${toneTokens.glowVar}`,
                }}
                initial={false}
                animate={{
                  x: targetLeft,
                  opacity: hasActiveRect ? 1 : 0,
                }}
                transition={
                  shouldReduceMotion || !isReady
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 360, damping: 32 }
                }
              >
                {showBeam && (
                  <svg
                    data-slot="spotlight-tabs-cone"
                    aria-hidden="true"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className={cn(
                      "pointer-events-none absolute",
                      sizeCfg.coneHeightClass,
                    )}
                    style={{
                      left: "-30%",
                      top: "100%",
                      width: "160%",
                    }}
                  >
                    <defs>
                      <linearGradient
                        id={`${uid}-spotlight-cone`}
                        x1="0%"
                        y1="0%"
                        x2="0%"
                        y2="100%"
                      >
                        <stop
                          offset="0%"
                          stopColor={toneTokens.colorVar}
                          stopOpacity="0.34"
                        />
                        <stop
                          offset="55%"
                          stopColor={toneTokens.colorVar}
                          stopOpacity="0.12"
                        />
                        <stop
                          offset="100%"
                          stopColor={toneTokens.colorVar}
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="25,0 75,0 95,100 5,100"
                      fill={`url(#${uid}-spotlight-cone)`}
                    />
                  </svg>
                )}
              </motion.div>

              {items.map((item) => {
                const isActive = item.id === currentValue;
                const { showIcon, showText } = resolveTriggerDisplay(
                  item,
                  displayMode,
                );
                const isIconOnly = showIcon && !showText;

                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    data-value={item.id}
                    aria-label={displayMode === "icon" ? item.title : undefined}
                    disabled={Boolean(item.disabled)}
                    className={cn(
                      "z-decor relative h-full rounded-xl border-0 bg-transparent backdrop-blur-none transition-colors duration-150",
                      "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      isIconOnly
                        ? sizeCfg.iconTriggerPadding
                        : sizeCfg.textTriggerPadding,
                      isActive
                        ? "text-foreground-emphasis"
                        : "text-foreground-muted hover:text-foreground",
                    )}
                  >
                    <div
                      className={cn(
                        "z-raised relative inline-flex items-center gap-2 transition-opacity duration-150 ease-in-out",
                        isActive
                          ? "opacity-100"
                          : "opacity-45 hover:opacity-80",
                      )}
                    >
                      {showIcon && (
                        <div
                          className={cn(
                            "flex shrink-0 items-center justify-center transition-colors duration-150",
                            isIconOnly
                              ? cn(sizeCfg.iconBoxClass, "[&_svg]:size-full")
                              : "size-4",
                            isActive && toneTokens.textInk,
                          )}
                          style={
                            isActive && showBeam
                              ? {
                                  filter: `drop-shadow(0 0 6px ${toneTokens.glowVar})`,
                                }
                              : undefined
                          }
                        >
                          {item.icon}
                        </div>
                      )}
                      {showText && (
                        <Typography
                          as="span"
                          variant="label"
                          color="inherit"
                          weight={isActive ? "semibold" : "medium"}
                        >
                          {item.title}
                        </Typography>
                      )}
                    </div>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {items.map((item) => (
            <TabsContent key={`${uid}-${item.id}`} value={item.id}>
              {item.content}
            </TabsContent>
          ))}
        </>
      ) : (
        children
      )}
    </Tabs>
  );
}
