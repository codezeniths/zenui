"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useId, useRef } from "react";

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

export interface FloatingNotchTabsProps extends BaseTabEffectProps {
  /**
   * Visual treatment for the lifted active tab:
   * - `"notch"`: Carved concave SVG notch in the bar edge cradling a floating icon orb
   * - `"bubble"`: Floating glass bubble popping above the pill track
   * @defaultValue "notch"
   */
  notchStyle?: "notch" | "bubble" | undefined;
}

export function buildNotchBarPath(w: number, h: number, cx: number) {
  if (w <= 0 || h <= 0) return "";
  const r = Math.min(h / 2, 20);
  const notchHalf = 32;
  const depth = Math.min(25, h * 0.46);
  const safeCx = Math.max(10, Math.min(w - 10, cx));
  const nL = Math.max(4, safeCx - notchHalf);
  const nR = Math.min(w - 4, safeCx + notchHalf);
  const leftSpan = safeCx - nL;
  const rightSpan = nR - safeCx;

  const rTL = Math.max(4, Math.min(r, nL));
  const rTR = Math.max(4, Math.min(r, w - nR));

  return (
    `M ${rTL} 0 ` +
    `L ${nL} 0 ` +
    `C ${nL + leftSpan * 0.3} 0, ${safeCx - leftSpan * 0.6} ${depth}, ${safeCx} ${depth} ` +
    `C ${safeCx + rightSpan * 0.6} ${depth}, ${nR - rightSpan * 0.3} 0, ${nR} 0 ` +
    `L ${w - rTR} 0 ` +
    `A ${rTR} ${rTR} 0 0 1 ${w} ${rTR} ` +
    `L ${w} ${h - r} ` +
    `A ${r} ${r} 0 0 1 ${w - r} ${h} ` +
    `L ${r} ${h} ` +
    `A ${r} ${r} 0 0 1 0 ${h - r} ` +
    `L 0 ${rTL} ` +
    `A ${rTL} ${rTL} 0 0 1 ${rTL} 0 Z`
  );
}

/**
 * Floating Notch & Bounce Bubble Tabs effect.
 *
 * - `"notch"`: Carves a dynamic concave SVG notch in the bar edge that glides
 *   horizontally beneath a floating elevated icon orb.
 * - `"bubble"`: Keeps the glass pill bar intact while a bouncy glass bubble pops
 *   up above the active tab carrying its icon.
 */
export function FloatingNotchTabs({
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
  notchStyle = "notch",
  ...props
}: FloatingNotchTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const notchPathRef = useRef<SVGPathElement>(null);
  const hasInitializedRef = useRef(false);

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const targetCx = geometry.activeRect?.centerX ?? 0;
  const springCx = useSpring(targetCx, {
    stiffness: 340,
    damping: 26,
    mass: 0.85,
  });

  useEffect(() => {
    if (targetCx <= 0) return;
    if (!hasInitializedRef.current || shouldReduceMotion) {
      hasInitializedRef.current = true;
      springCx.jump(targetCx);
    } else {
      springCx.set(targetCx);
    }
  }, [targetCx, springCx, shouldReduceMotion]);

  useMotionValueEvent(springCx, "change", (latestCx) => {
    if (notchStyle !== "notch") return;
    notchPathRef.current?.setAttribute(
      "d",
      buildNotchBarPath(
        geometry.containerWidth,
        geometry.containerHeight,
        latestCx,
      ),
    );
  });

  const activeItem = items?.find((it) => it.id === currentValue);
  const initialNotchPath = buildNotchBarPath(
    geometry.containerWidth,
    geometry.containerHeight,
    targetCx,
  );

  return (
    <Tabs
      ref={ref}
      data-effect="floating-notch"
      data-notch-style={notchStyle}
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
          <div className="flex justify-center pt-7">
            <div className="relative inline-flex">
              <TabsList
                ref={listRef}
                className={cn(
                  "relative inline-flex w-fit items-center gap-1 rounded-2xl px-5 py-1.5",
                  notchStyle === "bubble"
                    ? "glass-panel border-line border"
                    : "border-0 bg-transparent shadow-none",
                  listClassName,
                )}
              >
                {notchStyle === "notch" && geometry.containerWidth > 0 && (
                  <svg
                    aria-hidden="true"
                    viewBox={`0 0 ${geometry.containerWidth} ${geometry.containerHeight}`}
                    className="pointer-events-none absolute inset-0 size-full overflow-visible"
                  >
                    <path
                      ref={notchPathRef}
                      d={initialNotchPath}
                      className="fill-card stroke-line"
                      strokeWidth={1.2}
                    />
                  </svg>
                )}

                {geometry.activeRect && (
                  <motion.div
                    aria-hidden="true"
                    data-slot="floating-notch-orb"
                    className={cn(
                      "z-decor pointer-events-none absolute -top-5 left-0 flex size-10 -translate-x-1/2 items-center justify-center rounded-full",
                      notchStyle === "notch"
                        ? cn(toneTokens.solid, "border-line border")
                        : cn(toneTokens.tint, "border backdrop-blur-md"),
                    )}
                    style={{
                      x: springCx,
                      boxShadow: `0 6px 18px ${toneTokens.glowVar}`,
                    }}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentValue}
                        initial={
                          shouldReduceMotion
                            ? false
                            : { opacity: 0, scale: 0.6, y: 6 }
                        }
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, scale: 0.6, y: -4 }
                        }
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 420, damping: 22 }
                        }
                        className="flex size-4 items-center justify-center"
                      >
                        {displayMode !== "text" && activeItem?.icon ? (
                          activeItem.icon
                        ) : (
                          <Typography
                            as="span"
                            variant="caption"
                            color="inherit"
                            weight="bold"
                          >
                            {activeItem?.title.slice(0, 2).toUpperCase()}
                          </Typography>
                        )}
                      </motion.div>
                    </AnimatePresence>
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
                      aria-label={
                        displayMode === "icon" ? item.title : undefined
                      }
                      disabled={Boolean(item.disabled)}
                      className={cn(
                        "z-raised relative isolate flex h-12 min-w-16 flex-col items-center justify-center rounded-full border-0 px-4 py-1.5 backdrop-blur-none transition-colors duration-200",
                        "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                        isActive
                          ? toneTokens.textInk
                          : "text-foreground-muted hover:text-foreground-emphasis",
                      )}
                    >
                      {isActive && notchStyle === "bubble" && (
                        <motion.div
                          layoutId={`${uid}-bubble-active-slot`}
                          aria-hidden="true"
                          className={cn(
                            "z-base pointer-events-none absolute inset-1 rounded-full border",
                            toneTokens.tint,
                          )}
                          transition={
                            shouldReduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 360, damping: 28 }
                          }
                        />
                      )}
                      {showIcon && (
                        <div
                          className={cn(
                            "z-raised relative flex size-4 shrink-0 items-center justify-center transition-all duration-200",
                            isActive
                              ? "scale-50 opacity-0"
                              : "scale-100 opacity-100",
                          )}
                        >
                          {item.icon}
                        </div>
                      )}
                      {showText && (
                        <Typography
                          as="span"
                          variant="caption"
                          color="inherit"
                          weight={isActive ? "semibold" : "medium"}
                          className={cn(
                            "z-raised relative mt-0.5 leading-none transition-all duration-200",
                            !showIcon && isActive ? "scale-75 opacity-0" : "",
                            isActive && "translate-y-0.5",
                          )}
                        >
                          {item.title}
                        </Typography>
                      )}
                    </TabsTrigger>
                  );
                })}
              </TabsList>
            </div>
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
