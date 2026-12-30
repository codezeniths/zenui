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

export interface RippleHopTabsProps extends BaseTabEffectProps {
  /**
   * Vertical hop height in px when switching tabs.
   * @defaultValue 12
   */
  hopHeight?: number | undefined;
}

/**
 * Ripple Hop Tabs effect.
 *
 * On switching tabs, the active indicator hops along a buoyant parabolic arc
 * and radiates concentric ripple rings upon landing.
 */
export function RippleHopTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  size = "md",
  tone = "emerald",
  displayMode = "both",
  hopHeight = 12,
  ...props
}: RippleHopTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.emerald;

  return (
    <Tabs
      ref={ref}
      data-effect="ripple-hop"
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
          <div className="flex justify-center pt-3">
            <TabsList
              className={cn(
                "bg-inset border-line relative inline-flex w-fit items-center gap-1 rounded-2xl border p-1.5",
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
                      isActive
                        ? toneTokens.textInk
                        : "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                  >
                    {isActive && (
                      <>
                        {!shouldReduceMotion && (
                          <div
                            key={`${currentValue}-ripples`}
                            aria-hidden="true"
                            className="z-base pointer-events-none absolute inset-0 flex items-center justify-center"
                          >
                            {[0, 0.14].map((delay, idx) => (
                              <motion.div
                                key={idx}
                                initial={{ scale: 0.45, opacity: 0.65 }}
                                animate={{ scale: 1.45, opacity: 0 }}
                                transition={{
                                  duration: 0.65,
                                  delay,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                                className="absolute inset-0 rounded-xl border"
                                style={{ borderColor: toneTokens.colorVar }}
                              />
                            ))}
                          </div>
                        )}

                        <motion.div
                          layoutId={`${uid}-ripple-hop-pill`}
                          aria-hidden="true"
                          data-slot="ripple-hop-indicator"
                          className={cn(
                            "z-base absolute inset-0 rounded-xl border",
                            toneTokens.tint,
                          )}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 340, damping: 24 }
                          }
                        />
                      </>
                    )}

                    <motion.div
                      key={isActive ? `${currentValue}-hop` : item.id}
                      className="z-raised relative inline-flex items-center gap-2"
                      animate={
                        isActive && !shouldReduceMotion
                          ? { y: [0, -hopHeight, 0], scale: [1, 1.1, 1] }
                          : { y: 0, scale: 1 }
                      }
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.42,
                              times: [0, 0.45, 1],
                              ease: [0.22, 1, 0.36, 1],
                            }
                      }
                    >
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
                    </motion.div>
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
