"use client";

import { motion, useReducedMotion } from "motion/react";
import { useId } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type BaseTabEffectProps,
  resolveTriggerDisplay,
  TABS_TONE_TOKENS,
  useControlledTab,
} from "./_shared/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";

export interface SwipeTabsProps extends BaseTabEffectProps {
  /**
   * Optional visual variant passed through to the underlying `Tabs`.
   * @defaultValue "pills"
   */
  variant?: "line" | "pills" | "vertical" | undefined;
}

/**
 * Swipe Tabs effect.
 *
 * Glides a crisp elevated indicator pill smoothly between tab triggers using
 * shared-layout spring motion. Supports horizontal and vertical orientations.
 */
export function SwipeTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  variant = "pills",
  size = "md",
  tone = "primary",
  displayMode = "both",
  orientation,
  ...props
}: SwipeTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const resolvedOrientation =
    orientation ?? (variant === "vertical" ? "vertical" : "horizontal");
  const isVertical = resolvedOrientation === "vertical";

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;

  return (
    <Tabs
      ref={ref}
      data-effect="swipe"
      data-tone={tone}
      data-display-mode={displayMode}
      value={currentValue}
      onValueChange={handleTabChange}
      variant={variant}
      size={size}
      orientation={resolvedOrientation}
      className={cn(
        "flex w-full",
        isVertical
          ? "flex-col items-start gap-5 sm:flex-row"
          : "flex-col gap-4",
        className,
      )}
      {...props}
    >
      {items && items.length > 0 ? (
        <>
          <TabsList
            className={cn(
              "bg-inset border-line relative inline-flex rounded-xl border p-1",
              isVertical ? "w-full flex-col items-stretch sm:w-52" : "w-fit",
              listClassName,
            )}
          >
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
                    "z-decor relative isolate rounded-lg border-transparent after:hidden",
                    "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                    isVertical && "w-full justify-start",
                    isActive
                      ? "text-foreground-emphasis"
                      : "text-foreground-muted hover:text-foreground-emphasis",
                  )}
                >
                  <div className="z-raised relative inline-flex items-center gap-2">
                    {showIcon && (
                      <div
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center",
                          isActive && toneTokens.textInk,
                        )}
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
                  {isActive && (
                    <motion.div
                      layoutId={`${uid}-swipe-indicator`}
                      aria-hidden="true"
                      data-slot="swipe-tabs-indicator"
                      className="bg-card border-control z-base absolute inset-0 rounded-lg border"
                      style={{
                        boxShadow: `0 2px 10px color-mix(in oklab, ${toneTokens.colorVar} 16%, transparent)`,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 350, damping: 30 }
                      }
                    />
                  )}
                </TabsTrigger>
              );
            })}
          </TabsList>

          <div className={cn(isVertical ? "w-full flex-1" : "w-full")}>
            {items.map((item) => (
              <TabsContent key={`${uid}-${item.id}`} value={item.id}>
                {item.content}
              </TabsContent>
            ))}
          </div>
        </>
      ) : (
        children
      )}
    </Tabs>
  );
}
