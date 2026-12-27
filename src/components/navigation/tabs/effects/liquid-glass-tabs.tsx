"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  type PointerEvent,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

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

export interface LiquidGlassTabsProps extends BaseTabEffectProps {
  /**
   * Visual lens treatment:
   * - `"refract"`: Frosted refractive glass lens with specular bevel highlights
   * - `"neon-lens"`: Luminous tinted radial lens with crisp hairline aura
   * @defaultValue "refract"
   */
  lensVariant?: "refract" | "neon-lens" | undefined;
  /**
   * Enables pointer scrubbing/dragging across the tab bar to move the lens live.
   * @defaultValue true
   */
  interactiveScrub?: boolean | undefined;
}

function getReducedTransparency(): boolean {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return false;
  }
  return window.matchMedia("(prefers-reduced-transparency: reduce)").matches;
}

function subscribeReducedTransparency(callback: () => void): () => void {
  if (
    typeof window === "undefined" ||
    typeof window.matchMedia !== "function"
  ) {
    return () => {};
  }
  const query = window.matchMedia("(prefers-reduced-transparency: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/**
 * Liquid Glass & Neon Lens tabs effect.
 *
 * Glides a self-contained frosted specular glass lens (or luminous neon lens)
 * across tab triggers, subtly scaling the active tab and supporting live pointer
 * scrubbing across the bar while honoring reduced motion and transparency.
 */
export function LiquidGlassTabs({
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
  lensVariant = "refract",
  interactiveScrub = true,
  ...props
}: LiquidGlassTabsProps) {
  const uid = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion() ?? false;
  const reducedTransparency = useSyncExternalStore(
    subscribeReducedTransparency,
    getReducedTransparency,
    () => false,
  );
  const listRef = useRef<HTMLDivElement>(null);
  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const [scrubX, setScrubX] = useState<number | null>(null);
  const isScrubbingRef = useRef(false);

  const activeWidth = geometry.activeRect?.width ?? 0;
  const activeLeft = geometry.activeRect?.left ?? 0;
  const lensX = scrubX !== null ? scrubX : activeLeft;

  const updateScrubFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const list = listRef.current;
    if (!list || !geometry.allRects.length || activeWidth <= 0) return;
    const listRect = list.getBoundingClientRect();
    const relX = event.clientX - listRect.left;
    const clampedX = Math.max(
      4,
      Math.min(
        geometry.containerWidth - activeWidth - 4,
        relX - activeWidth / 2,
      ),
    );
    setScrubX(clampedX);

    let nearest = geometry.allRects[0];
    let minDist = Infinity;
    for (const r of geometry.allRects) {
      const dist = Math.abs(r.centerX - relX);
      if (dist < minDist) {
        minDist = dist;
        nearest = r;
      }
    }
    if (nearest && nearest.value !== currentValue) {
      handleTabChange(nearest.value);
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactiveScrub || shouldReduceMotion || event.button !== 0) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('[data-slot="tabs-trigger"]')) {
      isScrubbingRef.current = true;
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isScrubbingRef.current || !interactiveScrub || shouldReduceMotion) {
      return;
    }
    if ((event.buttons & 1) !== 1) {
      isScrubbingRef.current = false;
      setScrubX(null);
      return;
    }
    updateScrubFromPointer(event);
  };

  const handlePointerUp = () => {
    isScrubbingRef.current = false;
    setScrubX(null);
  };

  return (
    <Tabs
      ref={ref}
      data-effect="liquid-glass"
      data-lens-variant={lensVariant}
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
          <div className="relative flex justify-center">
            <TabsList
              ref={listRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={cn(
                "relative inline-flex w-fit touch-none items-center rounded-full p-1.5",
                lensVariant === "refract"
                  ? reducedTransparency
                    ? "bg-card text-card-foreground border-line border"
                    : "glass-panel border-line border"
                  : "bg-section text-section-foreground border-line border",
                listClassName,
              )}
            >
              {activeWidth > 0 && (
                <motion.div
                  aria-hidden="true"
                  data-slot="liquid-glass-lens"
                  className="z-raised pointer-events-none absolute top-1.5 bottom-1.5 left-0"
                  initial={false}
                  animate={{
                    x: lensX,
                    width: activeWidth,
                  }}
                  transition={
                    shouldReduceMotion || scrubX !== null
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                          mass: 0.85,
                        }
                  }
                >
                  {lensVariant === "refract" ? (
                    <div
                      className={cn(
                        "border-control relative size-full overflow-hidden rounded-full border",
                        reducedTransparency ? "bg-card" : "glass-panel",
                      )}
                      style={{
                        boxShadow: [
                          "inset 0 1px 0 color-mix(in oklab, var(--foreground-emphasis) 20%, transparent)",
                          "inset 0 -1px 0 color-mix(in oklab, var(--card) 60%, transparent)",
                          `0 4px 14px color-mix(in oklab, ${toneTokens.colorVar} 18%, transparent)`,
                        ].join(", "),
                      }}
                    >
                      <div className="bg-foreground-emphasis absolute inset-x-3 top-0 h-px rounded-full opacity-25" />
                      <div
                        className="absolute inset-x-5 bottom-0 h-px rounded-full opacity-70"
                        style={{
                          backgroundColor: `color-mix(in oklab, ${toneTokens.colorVar} 45%, transparent)`,
                        }}
                      />
                    </div>
                  ) : (
                    <div
                      className="relative size-full overflow-hidden rounded-full border"
                      style={{
                        borderColor: `color-mix(in oklab, ${toneTokens.colorVar} 45%, var(--line))`,
                        backgroundColor: `color-mix(in oklab, ${toneTokens.colorVar} 20%, transparent)`,
                        boxShadow: `0 0 18px ${toneTokens.glowVar}`,
                      }}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 100 40"
                        preserveAspectRatio="none"
                        className="pointer-events-none absolute inset-0 size-full"
                      >
                        <defs>
                          <radialGradient
                            id={`${uid}-neon-lens-glow`}
                            cx="50%"
                            cy="50%"
                            r="55%"
                          >
                            <stop
                              offset="0%"
                              stopColor={toneTokens.colorVar}
                              stopOpacity="0.3"
                            />
                            <stop
                              offset="100%"
                              stopColor={toneTokens.colorVar}
                              stopOpacity="0"
                            />
                          </radialGradient>
                        </defs>
                        <rect
                          x="0"
                          y="0"
                          width="100"
                          height="40"
                          fill={`url(#${uid}-neon-lens-glow)`}
                        />
                      </svg>
                      <div
                        className="absolute inset-x-4 top-0 h-px rounded-full"
                        style={{ backgroundColor: toneTokens.colorVar }}
                      />
                      <div
                        className="absolute inset-x-6 bottom-0 h-px rounded-full opacity-60"
                        style={{ backgroundColor: toneTokens.colorVar }}
                      />
                    </div>
                  )}
                </motion.div>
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
                      "z-decor relative rounded-full border-0 backdrop-blur-none transition-colors duration-200",
                      displayMode === "icon" ? "p-2.5" : "px-4 py-2",
                      "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      isActive
                        ? lensVariant === "neon-lens"
                          ? toneTokens.textInk
                          : "text-foreground-emphasis"
                        : "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                  >
                    <motion.div
                      className="inline-flex items-center gap-2"
                      animate={{
                        scale: isActive && !shouldReduceMotion ? 1.06 : 1,
                      }}
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 26 }
                      }
                    >
                      {showIcon && (
                        <div
                          className="flex size-4 shrink-0 items-center justify-center"
                          style={
                            isActive && lensVariant === "neon-lens"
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
                    </motion.div>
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
