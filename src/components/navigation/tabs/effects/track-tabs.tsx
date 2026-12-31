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

export interface TrackTabsProps extends BaseTabEffectProps {
  /**
   * Indicator style for station nodes along the transit track.
   * @defaultValue "capsule"
   */
  nodeStyle?: "capsule" | "ring" | undefined;
}

/**
 * Transit Track Tabs effect.
 *
 * Connects tab triggers along a continuous route line punctuated by station
 * node markers, gliding an active capsule/ring smoothly from stop to stop.
 * Supports horizontal and vertical orientations.
 */
export function TrackTabs({
  ref,
  items,
  children,
  className,
  listClassName,
  defaultValue,
  value: controlledValue,
  onValueChange,
  size = "md",
  tone = "secondary",
  displayMode = "both",
  nodeStyle = "capsule",
  orientation = "horizontal",
  ...props
}: TrackTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const isVertical = orientation === "vertical";

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.secondary;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const firstCenterX = geometry.allRects[0]?.centerX ?? 0;
  const lastCenterX =
    geometry.allRects[geometry.allRects.length - 1]?.centerX ?? 0;
  const activeCenterX = geometry.activeRect?.centerX ?? firstCenterX;
  const progressWidth = Math.max(0, activeCenterX - firstCenterX);

  const firstCenterY = geometry.allRects[0]?.centerY ?? 0;
  const lastCenterY =
    geometry.allRects[geometry.allRects.length - 1]?.centerY ?? 0;
  const activeCenterY = geometry.activeRect?.centerY ?? firstCenterY;
  const progressHeight = Math.max(0, activeCenterY - firstCenterY);

  return (
    <Tabs
      ref={ref}
      data-effect="track"
      data-node-style={nodeStyle}
      data-tone={tone}
      data-display-mode={displayMode}
      value={currentValue}
      onValueChange={handleTabChange}
      variant={isVertical ? "vertical" : "line"}
      size={size}
      orientation={orientation}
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
          <div
            className={cn("flex", isVertical ? "shrink-0" : "justify-center")}
          >
            <TabsList
              ref={listRef}
              className={cn(
                "bg-section text-section-foreground border-line relative inline-flex w-fit rounded-2xl border",
                isVertical
                  ? "flex-col items-stretch gap-1 py-3 pr-4 pl-8 sm:w-52"
                  : "items-center gap-2 px-4 pt-2.5 pb-6",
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
                      "z-decor relative rounded-lg border border-transparent transition-colors duration-200",
                      isVertical
                        ? "w-full justify-start px-3 py-2"
                        : displayMode === "icon"
                          ? "px-3.5 py-1.5"
                          : "px-3 py-1.5",
                      "after:hidden hover:bg-transparent data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      isActive
                        ? "text-foreground-emphasis"
                        : "text-foreground-muted hover:text-foreground",
                    )}
                  >
                    <div className="inline-flex items-center gap-1.5">
                      {showIcon && (
                        <div
                          className={cn(
                            "flex size-4 shrink-0 items-center justify-center transition-colors",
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
                  </TabsTrigger>
                );
              })}

              {geometry.allRects.length > 0 && (
                <div
                  key={isVertical ? "vertical" : "horizontal"}
                  aria-hidden="true"
                  data-slot="track-tabs-rail"
                  className={cn(
                    "pointer-events-none absolute",
                    isVertical
                      ? "inset-y-0 left-3 w-3"
                      : "inset-x-0 bottom-3 h-3",
                  )}
                >
                  {isVertical ? (
                    <>
                      <div
                        className="bg-line absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full"
                        style={{
                          top: firstCenterY,
                          height: Math.max(0, lastCenterY - firstCenterY),
                        }}
                      />

                      <motion.div
                        className="absolute left-1/2 w-0.5 -translate-x-1/2 rounded-full"
                        style={{
                          top: firstCenterY,
                          backgroundColor: toneTokens.colorVar,
                          boxShadow: `0 0 8px ${toneTokens.glowVar}`,
                        }}
                        initial={false}
                        animate={{ height: progressHeight }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 300, damping: 28 }
                        }
                      />

                      {geometry.allRects.map((rect) => {
                        const passed = rect.centerY <= activeCenterY + 0.5;
                        return (
                          <div
                            key={rect.value}
                            className="bg-card absolute left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-200"
                            style={{
                              top: rect.centerY,
                              borderColor: passed
                                ? toneTokens.colorVar
                                : "var(--control)",
                            }}
                          />
                        );
                      })}

                      <motion.div
                        data-slot="track-tabs-vehicle"
                        className={cn(
                          "absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2",
                          nodeStyle === "capsule"
                            ? "bg-inset h-5 w-3 rounded-full"
                            : "bg-card size-3.5 rounded-full",
                        )}
                        style={{
                          top: 0,
                          borderColor: toneTokens.colorVar,
                          boxShadow: `0 0 10px ${toneTokens.glowVar}`,
                        }}
                        initial={false}
                        animate={{ y: activeCenterY }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 300, damping: 26 }
                        }
                      />
                    </>
                  ) : (
                    <>
                      <div
                        className="bg-line absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full"
                        style={{
                          left: firstCenterX,
                          width: Math.max(0, lastCenterX - firstCenterX),
                        }}
                      />

                      <motion.div
                        className="absolute top-1/2 h-0.5 -translate-y-1/2 rounded-full"
                        style={{
                          left: firstCenterX,
                          backgroundColor: toneTokens.colorVar,
                          boxShadow: `0 0 8px ${toneTokens.glowVar}`,
                        }}
                        initial={false}
                        animate={{ width: progressWidth }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 300, damping: 28 }
                        }
                      />

                      {geometry.allRects.map((rect) => {
                        const passed = rect.centerX <= activeCenterX + 0.5;
                        return (
                          <div
                            key={rect.value}
                            className="bg-card absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border transition-colors duration-200"
                            style={{
                              left: rect.centerX,
                              borderColor: passed
                                ? toneTokens.colorVar
                                : "var(--control)",
                            }}
                          />
                        );
                      })}

                      <motion.div
                        data-slot="track-tabs-vehicle"
                        className={cn(
                          "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 border-2",
                          nodeStyle === "capsule"
                            ? "bg-inset h-3 w-5 rounded-full"
                            : "bg-card size-3.5 rounded-full",
                        )}
                        style={{
                          left: 0,
                          borderColor: toneTokens.colorVar,
                          boxShadow: `0 0 10px ${toneTokens.glowVar}`,
                        }}
                        initial={false}
                        animate={{ x: activeCenterX }}
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 300, damping: 26 }
                        }
                      />
                    </>
                  )}
                </div>
              )}
            </TabsList>
          </div>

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
