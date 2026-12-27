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

export interface StickerTabsProps extends BaseTabEffectProps {
  /**
   * Tilt angle (degrees) during the peel/lift phase before pressing flat.
   * @defaultValue -6
   */
  peelAngle?: number | undefined;
}

/**
 * Peel-and-Press Sticker Tabs effect.
 *
 * The active indicator behaves like a physical adhesive sticker with a corner
 * dog-ear accent that lifts, tilts, glides across, and presses flat onto the
 * newly selected tab.
 */
export function StickerTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  size = "md",
  tone = "amber",
  displayMode = "both",
  peelAngle = -6,
  ...props
}: StickerTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.amber;

  return (
    <Tabs
      ref={ref}
      data-effect="sticker"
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
          <div className="flex justify-center pt-2">
            <TabsList
              className={cn(
                "bg-inset border-line relative inline-flex w-fit items-center gap-1.5 rounded-2xl border p-1.5",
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
                      "z-decor relative isolate rounded-xl transition-colors duration-200",
                      displayMode === "icon" ? "p-2.5" : "px-4 py-2",
                      "data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      !isActive &&
                        "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                    style={
                      isActive ? { color: toneTokens.onColorVar } : undefined
                    }
                  >
                    {isActive && (
                      <motion.div
                        layoutId={`${uid}-sticker-anchor`}
                        aria-hidden="true"
                        data-slot="sticker-tabs-tile"
                        className="z-base pointer-events-none absolute inset-0"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 320, damping: 26 }
                        }
                      >
                        <motion.div
                          key={currentValue}
                          initial={
                            shouldReduceMotion
                              ? false
                              : { y: -7, rotate: peelAngle, scale: 1.07 }
                          }
                          animate={{ y: 0, rotate: 0, scale: 1 }}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : {
                                  type: "spring",
                                  stiffness: 380,
                                  damping: 22,
                                }
                          }
                          className={cn(
                            "border-line relative size-full overflow-hidden rounded-xl border",
                            toneTokens.solid,
                          )}
                        >
                          <div
                            className="bg-card border-line absolute top-0 right-0 size-2.5 border-b border-l"
                            style={{
                              clipPath: "polygon(0 0, 100% 100%, 0 100%)",
                            }}
                          />
                        </motion.div>
                      </motion.div>
                    )}

                    <div className="z-raised relative inline-flex items-center gap-2">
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
