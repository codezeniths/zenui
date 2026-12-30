"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useId } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  type BaseTabEffectProps,
  TABS_TONE_TOKENS,
  useControlledTab,
} from "./_shared/shared";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../tabs";

export interface ExpandingTabsProps extends BaseTabEffectProps {
  /**
   * Pill fill style for the expanded active tab.
   * @defaultValue "tint"
   */
  pillStyle?: "tint" | "solid" | "surface" | undefined;
}

/**
 * Expanding Label Tabs effect.
 *
 * Inactive tabs stay compact as icon-only triggers; selecting a tab smoothly
 * glides a pill indicator and expands horizontally to reveal the tab label.
 */
export function ExpandingTabs({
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
  pillStyle = "tint",
  orientation = "horizontal",
  ...props
}: ExpandingTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;

  const pillClasses =
    pillStyle === "solid"
      ? toneTokens.solid
      : pillStyle === "surface"
        ? "bg-card text-card-foreground border border-control"
        : cn(toneTokens.tint, "border");

  return (
    <Tabs
      ref={ref}
      data-effect="expanding"
      data-pill-style={pillStyle}
      data-tone={tone}
      data-display-mode={displayMode}
      value={currentValue}
      onValueChange={handleTabChange}
      variant="pills"
      size={size}
      orientation={orientation}
      className={cn("flex w-full flex-col gap-4", className)}
      {...props}
    >
      {items && items.length > 0 ? (
        <>
          <div className="flex justify-center">
            <TabsList
              className={cn(
                "bg-inset border-line relative inline-flex w-fit items-center gap-1 rounded-full border p-1.5",
                listClassName,
              )}
            >
              {items.map((item) => {
                const isActive = item.id === currentValue;
                const showIcon = Boolean(item.icon) && displayMode !== "text";
                const alwaysShowText = displayMode === "text" || !item.icon;
                const expandText =
                  Boolean(item.title) &&
                  !alwaysShowText &&
                  displayMode !== "icon" &&
                  isActive;
                return (
                  <TabsTrigger
                    key={item.id}
                    value={item.id}
                    data-value={item.id}
                    aria-label={item.title}
                    disabled={Boolean(item.disabled)}
                    className={cn(
                      "z-decor relative isolate rounded-full px-3 py-2 transition-colors duration-200",
                      "data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      isActive
                        ? pillStyle === "solid"
                          ? "text-inherit"
                          : pillStyle === "surface"
                            ? "text-foreground-emphasis"
                            : toneTokens.textInk
                        : "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                    style={
                      isActive && pillStyle === "solid"
                        ? { color: toneTokens.onColorVar }
                        : undefined
                    }
                  >
                    {isActive && (
                      <motion.div
                        layoutId={`${uid}-expanding-pill`}
                        aria-hidden="true"
                        data-slot="expanding-tabs-pill"
                        className={cn(
                          "z-base absolute inset-0 rounded-full",
                          pillClasses,
                        )}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                      />
                    )}

                    <div className="z-raised relative inline-flex items-center">
                      {showIcon && (
                        <div className="flex size-4 shrink-0 items-center justify-center">
                          {item.icon}
                        </div>
                      )}

                      {alwaysShowText ? (
                        <Typography
                          as="span"
                          variant="label"
                          color="inherit"
                          weight={isActive ? "semibold" : "medium"}
                          className={cn(
                            "whitespace-nowrap",
                            showIcon && "pl-2",
                          )}
                        >
                          {item.title}
                        </Typography>
                      ) : (
                        <AnimatePresence initial={false} mode="popLayout">
                          {expandText && (
                            <motion.div
                              key="label"
                              initial={
                                shouldReduceMotion
                                  ? false
                                  : {
                                      width: 0,
                                      opacity: 0,
                                      filter: "blur(4px)",
                                    }
                              }
                              animate={{
                                width: "auto",
                                opacity: 1,
                                filter: "blur(0px)",
                              }}
                              exit={
                                shouldReduceMotion
                                  ? { opacity: 0 }
                                  : {
                                      width: 0,
                                      opacity: 0,
                                      filter: "blur(4px)",
                                    }
                              }
                              transition={
                                shouldReduceMotion
                                  ? { duration: 0 }
                                  : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
                              }
                              className="overflow-hidden whitespace-nowrap"
                            >
                              <Typography
                                as="span"
                                variant="label"
                                color="inherit"
                                weight="semibold"
                                className="inline-block pl-2"
                              >
                                {item.title}
                              </Typography>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </div>

          {items.map((item) => (
            <TabsContent key={item.id} value={item.id}>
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
