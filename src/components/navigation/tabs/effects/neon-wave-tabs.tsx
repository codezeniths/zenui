"use client";

import { useEffect, useId, useRef } from "react";
import { useMotionValueEvent, useReducedMotion, useSpring } from "motion/react";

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

export interface NeonWaveTabsProps extends BaseTabEffectProps {
  /**
   * Height of the arched wave crest above the bar top edge in px.
   * @defaultValue 14
   */
  waveHeight?: number | undefined;
}

export function buildNeonWavePath(
  w: number,
  h: number,
  cx: number,
  waveH: number,
) {
  if (w <= 0 || h <= 0) return "";
  const topY = waveH;
  const totalH = h + waveH;
  const peakY = 2;
  const r = Math.min(h / 2, 20);
  const span = 28;
  const safeCx = Math.max(12, Math.min(w - 12, cx));
  const wL = Math.max(6, safeCx - span);
  const wR = Math.min(w - 6, safeCx + span);
  const leftSpan = safeCx - wL;
  const rightSpan = wR - safeCx;

  const rTL = Math.max(6, Math.min(r, wL));
  const rTR = Math.max(6, Math.min(r, w - wR));

  return (
    `M ${rTL} ${topY} ` +
    `L ${wL} ${topY} ` +
    `C ${wL + leftSpan * 0.45} ${topY}, ${safeCx - leftSpan * 0.45} ${peakY}, ${safeCx} ${peakY} ` +
    `C ${safeCx + rightSpan * 0.45} ${peakY}, ${wR - rightSpan * 0.45} ${topY}, ${wR} ${topY} ` +
    `L ${w - rTR} ${topY} ` +
    `A ${rTR} ${rTR} 0 0 1 ${w} ${topY + rTR} ` +
    `L ${w} ${totalH - r} ` +
    `A ${r} ${r} 0 0 1 ${w - r} ${totalH} ` +
    `L ${r} ${totalH} ` +
    `A ${r} ${r} 0 0 1 0 ${totalH - r} ` +
    `L 0 ${topY + rTL} ` +
    `A ${rTL} ${rTL} 0 0 1 ${rTL} ${topY} Z`
  );
}

/**
 * Neon Wave Tabs effect.
 *
 * The bar's top contour dynamically arches into a luminous wave crest
 * centered over the active tab and glides smoothly between triggers.
 */
export function NeonWaveTabs({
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
  waveHeight = 14,
  ...props
}: NeonWaveTabsProps) {
  const uid = useId().replace(/:/g, "");
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const clipPathRef = useRef<SVGPathElement>(null);
  const glowRef = useRef<SVGCircleElement>(null);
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
    stiffness: 320,
    damping: 24,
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
    const nextPath = buildNeonWavePath(
      geometry.containerWidth,
      geometry.containerHeight,
      latestCx,
      waveHeight,
    );
    pathRef.current?.setAttribute("d", nextPath);
    clipPathRef.current?.setAttribute("d", nextPath);
    glowRef.current?.setAttribute("cx", latestCx.toFixed(1));
  });

  const initialWavePath = buildNeonWavePath(
    geometry.containerWidth,
    geometry.containerHeight,
    targetCx,
    waveHeight,
  );

  return (
    <Tabs
      ref={ref}
      data-effect="neon-wave"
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
          <div
            className="flex justify-center"
            style={{ paddingTop: waveHeight }}
          >
            <TabsList
              ref={listRef}
              className={cn(
                "relative inline-flex w-fit items-center gap-1 rounded-2xl border-0 bg-transparent px-5 py-2 shadow-none",
                listClassName,
              )}
            >
              {geometry.containerWidth > 0 && (
                <svg
                  aria-hidden="true"
                  viewBox={`0 0 ${geometry.containerWidth} ${geometry.containerHeight + waveHeight}`}
                  className="pointer-events-none absolute inset-x-0 bottom-0 w-full overflow-visible"
                  style={{ height: geometry.containerHeight + waveHeight }}
                >
                  <defs>
                    <radialGradient
                      id={`${uid}-wave-aura`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop
                        offset="0%"
                        stopColor={toneTokens.colorVar}
                        stopOpacity="0.34"
                      />
                      <stop
                        offset="100%"
                        stopColor={toneTokens.colorVar}
                        stopOpacity="0"
                      />
                    </radialGradient>
                    <clipPath id={`${uid}-wave-clip`}>
                      <path ref={clipPathRef} d={initialWavePath} />
                    </clipPath>
                  </defs>

                  <path
                    ref={pathRef}
                    d={initialWavePath}
                    className="fill-card"
                    style={{
                      stroke: toneTokens.colorVar,
                      strokeWidth: 1.6,
                      filter: `drop-shadow(0 0 8px ${toneTokens.glowVar})`,
                    }}
                  />

                  <g clipPath={`url(#${uid}-wave-clip)`}>
                    <circle
                      ref={glowRef}
                      cx={targetCx}
                      cy={waveHeight + 8}
                      r={44}
                      fill={`url(#${uid}-wave-aura)`}
                    />
                  </g>
                </svg>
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
                      "z-decor relative flex h-auto flex-col items-center justify-center rounded-2xl border-0 backdrop-blur-none transition-colors duration-200",
                      displayMode === "icon" ? "px-4 py-2.5" : "px-4 py-1.5",
                      "data-[state=active]:border-transparent data-[state=active]:bg-transparent data-[state=active]:shadow-none",
                      isActive
                        ? toneTokens.textInk
                        : "text-foreground-muted hover:text-foreground-emphasis",
                    )}
                  >
                    {showIcon && (
                      <div
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center transition-transform duration-200",
                          isActive && "-translate-y-1.5 scale-110",
                        )}
                      >
                        {item.icon}
                      </div>
                    )}
                    {showText && (
                      <Typography
                        as="span"
                        variant={showIcon ? "caption" : "label"}
                        color="inherit"
                        weight={isActive ? "semibold" : "medium"}
                        className={cn(
                          "leading-none transition-transform duration-200",
                          showIcon ? "mt-1" : "py-1",
                          !showIcon && isActive && "-translate-y-1",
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
