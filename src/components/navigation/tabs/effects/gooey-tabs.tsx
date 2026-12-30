"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId, useRef } from "react";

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

export interface GooeyTabsProps extends BaseTabEffectProps {
  /**
   * Gooey metaball blur radius in px.
   * @defaultValue 7
   */
  blurAmount?: number | undefined;
}

/**
 * Gooey Split Tabs effect.
 *
 * Uses a scoped SVG metaball contrast filter (`feGaussianBlur` + `feColorMatrix`)
 * on a dual-blob indicator layer so the pill stretches like liquid gum and snaps
 * cleanly onto the selected tab while text stays razor-sharp above.
 */
export function GooeyTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  size = "md",
  tone = "primary",
  displayMode = "both",
  blurAmount = 7,
  ...props
}: GooeyTabsProps) {
  const uid = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const activeLeft = geometry.activeRect?.left ?? 0;
  const activeWidth = geometry.activeRect?.width ?? 0;
  const activeCenter =
    geometry.activeRect?.centerX ?? activeLeft + activeWidth / 2;
  const trailingWidth = Math.max(20, Math.min(activeWidth * 0.72, 34));

  return (
    <Tabs
      ref={ref}
      data-effect="gooey"
      data-tone={tone}
      data-display-mode={displayMode}
      value={currentValue}
      onValueChange={handleTabChange}
      variant="pills"
      size={size}
      className={cn("relative flex w-full flex-col gap-4", className)}
      {...props}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute size-0 overflow-hidden"
        width="0"
        height="0"
      >
        <defs>
          <filter id={`${uid}-gooey`}>
            <feGaussianBlur
              in="SourceGraphic"
              stdDeviation={blurAmount}
              result="blur"
            />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>

      {items && items.length > 0 ? (
        <>
          <div className="flex justify-center">
            <TabsList
              ref={listRef}
              className={cn(
                "bg-inset border-line relative inline-flex w-fit items-center gap-1 rounded-full border p-1.5",
                listClassName,
              )}
            >
              {activeWidth > 0 && (
                <div
                  aria-hidden="true"
                  data-slot="gooey-tabs-filter-layer"
                  className="z-raised pointer-events-none absolute inset-0 overflow-hidden rounded-full"
                  style={
                    shouldReduceMotion
                      ? undefined
                      : { filter: `url(#${uid}-gooey)` }
                  }
                >
                  <motion.div
                    className="absolute top-1.5 bottom-1.5 left-0 rounded-full"
                    style={{ backgroundColor: toneTokens.colorVar }}
                    initial={false}
                    animate={{
                      x: activeLeft,
                      width: activeWidth,
                    }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 28 }
                    }
                  />
                  {!shouldReduceMotion && (
                    <motion.div
                      className="absolute top-2 bottom-2 left-0 rounded-full"
                      style={{ backgroundColor: toneTokens.colorVar }}
                      initial={false}
                      animate={{
                        x: activeCenter - trailingWidth / 2,
                        width: trailingWidth,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 19,
                        mass: 1.1,
                      }}
                    />
                  )}
                </div>
              )}

              {items.map((item) => {
                const isActive = item.id === currentValue;
                const { showIcon, showText } = resolveTriggerDisplay(
                  item,
                  displayMode,
                );
                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    data-value={item.id}
                    aria-label={displayMode === "icon" ? item.title : undefined}
                    disabled={Boolean(item.disabled)}
                    className={cn(
                      "z-decor relative rounded-full transition-colors duration-200",
                      displayMode === "icon" ? "p-2.5" : "px-4 py-2",
                      "data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      !isActive &&
                        "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                    style={
                      isActive ? { color: toneTokens.onColorVar } : undefined
                    }
                  >
                    <div className="inline-flex items-center gap-2">
                      {showIcon && (
                        <div className="flex size-4 shrink-0 items-center justify-center">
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
