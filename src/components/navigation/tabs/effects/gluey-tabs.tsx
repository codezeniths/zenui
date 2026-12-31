"use client";

import {
  animate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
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

export interface GlueyTabsProps extends BaseTabEffectProps {
  /**
   * Viscous stretch resistance for the gluey transition bridge:
   * - `"light"`: Quick elastic pull with subtle pinch waist
   * - `"medium"`: Balanced syrup stretch and recoil settle
   * - `"heavy"`: Deep hourglass neck with syrupy slow tail snap
   * @defaultValue "medium"
   */
  viscosity?: "light" | "medium" | "heavy" | undefined;
}

const VISCOSITY_PRESETS = {
  light: {
    fast: { type: "spring" as const, stiffness: 460, damping: 32, mass: 0.7 },
    slow: { type: "spring" as const, stiffness: 230, damping: 24, mass: 0.95 },
    maxPinch: 0.36,
  },
  medium: {
    fast: { type: "spring" as const, stiffness: 420, damping: 28, mass: 0.8 },
    slow: { type: "spring" as const, stiffness: 155, damping: 20, mass: 1.15 },
    maxPinch: 0.56,
  },
  heavy: {
    fast: { type: "spring" as const, stiffness: 380, damping: 26, mass: 0.85 },
    slow: { type: "spring" as const, stiffness: 112, damping: 16, mass: 1.35 },
    maxPinch: 0.72,
  },
};

function buildGlueyCapsulePath(
  left: number,
  right: number,
  height: number,
  restWidth: number,
  maxPinch: number,
) {
  if (height <= 0 || right <= left || restWidth <= 0) return "";
  const totalW = right - left;
  const r = Math.min(height / 2, totalW / 2);
  const lx = left + r;
  const rx = right - r;
  const span = Math.max(0, rx - lx);
  const midX = (left + right) / 2;

  const stretch = Math.max(0, totalW - restWidth - 2);
  const tension = Math.min(1, stretch / Math.max(48, restWidth * 0.85));
  const pinch = Math.min(height * 0.41, (height / 2) * tension * maxPinch);

  const c1 = lx + span * 0.32;
  const c2 = midX - span * 0.16;
  const c3 = midX + span * 0.16;
  const c4 = rx - span * 0.32;

  return (
    `M ${left.toFixed(2)} ${r.toFixed(2)} ` +
    `A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${lx.toFixed(2)} 0 ` +
    `C ${c1.toFixed(2)} 0, ${c2.toFixed(2)} ${pinch.toFixed(2)}, ${midX.toFixed(2)} ${pinch.toFixed(2)} ` +
    `C ${c3.toFixed(2)} ${pinch.toFixed(2)}, ${c4.toFixed(2)} 0, ${rx.toFixed(2)} 0 ` +
    `A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${right.toFixed(2)} ${r.toFixed(2)} ` +
    `A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${rx.toFixed(2)} ${height.toFixed(2)} ` +
    `C ${c4.toFixed(2)} ${height.toFixed(2)}, ${c3.toFixed(2)} ${(height - pinch).toFixed(2)}, ${midX.toFixed(2)} ${(height - pinch).toFixed(2)} ` +
    `C ${c2.toFixed(2)} ${(height - pinch).toFixed(2)}, ${c1.toFixed(2)} ${height.toFixed(2)}, ${lx.toFixed(2)} ${height.toFixed(2)} ` +
    `A ${r.toFixed(2)} ${r.toFixed(2)} 0 0 1 ${left.toFixed(2)} ${r.toFixed(2)} Z`
  );
}

/**
 * Gluey Transition Tabs effect.
 *
 * Uses asymmetric fast-lead / sticky-trail edge physics coupled with a live
 * SVG hourglass glue-bridge path so switching tabs stretches a viscous neck
 * from the previous tab and snaps cleanly onto the destination.
 */
export function GlueyTabs({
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
  viscosity = "medium",
  ...props
}: GlueyTabsProps) {
  const uid = useId();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const listRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const { currentValue, handleTabChange } = useControlledTab(
    items,
    defaultValue,
    controlledValue,
    onValueChange,
  );

  const toneTokens = TABS_TONE_TOKENS[tone] ?? TABS_TONE_TOKENS.primary;
  const preset = VISCOSITY_PRESETS[viscosity] ?? VISCOSITY_PRESETS.medium;
  const geometry = useActiveTabGeometry(listRef, currentValue);

  const targetLeft = geometry.activeRect?.left ?? 0;
  const targetWidth = geometry.activeRect?.width ?? 0;
  const targetRight = targetLeft + targetWidth;
  const pillHeight = Math.max(0, geometry.containerHeight - 12);

  const leftMv = useMotionValue(targetLeft);
  const rightMv = useMotionValue(targetRight);
  const initializedRef = useRef(false);
  const prevTargetLeftRef = useRef(targetLeft);

  useEffect(() => {
    if (targetWidth <= 0) return;

    if (!initializedRef.current || shouldReduceMotion) {
      leftMv.jump(targetLeft);
      rightMv.jump(targetRight);
      initializedRef.current = true;
      prevTargetLeftRef.current = targetLeft;
      pathRef.current?.setAttribute(
        "d",
        buildGlueyCapsulePath(
          targetLeft,
          targetRight,
          pillHeight,
          targetWidth,
          preset.maxPinch,
        ),
      );
      return;
    }

    const movingRight = targetLeft >= prevTargetLeftRef.current;
    prevTargetLeftRef.current = targetLeft;

    const leftAnim = animate(
      leftMv,
      targetLeft,
      movingRight ? preset.slow : preset.fast,
    );
    const rightAnim = animate(
      rightMv,
      targetRight,
      movingRight ? preset.fast : preset.slow,
    );

    return () => {
      leftAnim.stop();
      rightAnim.stop();
    };
  }, [
    targetLeft,
    targetRight,
    targetWidth,
    pillHeight,
    shouldReduceMotion,
    preset,
    leftMv,
    rightMv,
  ]);

  const pathRafRef = useRef(0);

  useEffect(() => {
    return () => {
      if (pathRafRef.current) {
        cancelAnimationFrame(pathRafRef.current);
        pathRafRef.current = 0;
      }
    };
  }, []);

  const scheduleSvgPath = () => {
    if (pathRafRef.current) return;
    pathRafRef.current = requestAnimationFrame(() => {
      pathRafRef.current = 0;
      const left = leftMv.get();
      const right = rightMv.get();
      pathRef.current?.setAttribute(
        "d",
        buildGlueyCapsulePath(
          left,
          right,
          pillHeight,
          targetWidth,
          preset.maxPinch,
        ),
      );
    });
  };

  useMotionValueEvent(leftMv, "change", scheduleSvgPath);
  useMotionValueEvent(rightMv, "change", scheduleSvgPath);

  const initialPath = buildGlueyCapsulePath(
    targetLeft,
    targetRight,
    pillHeight,
    targetWidth,
    preset.maxPinch,
  );

  return (
    <Tabs
      ref={ref}
      data-effect="gluey"
      data-tone={tone}
      data-viscosity={viscosity}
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
                "bg-inset border-line relative inline-flex w-fit items-center gap-1 rounded-full border p-1.5",
                listClassName,
              )}
            >
              {geometry.containerWidth > 0 && targetWidth > 0 && (
                <svg
                  aria-hidden="true"
                  data-slot="gluey-tabs-bridge"
                  viewBox={`0 0 ${geometry.containerWidth} ${pillHeight}`}
                  className="z-raised pointer-events-none absolute inset-x-0 top-1.5 w-full overflow-visible"
                  style={{ height: pillHeight }}
                >
                  <path
                    ref={pathRef}
                    d={initialPath}
                    fill={toneTokens.colorVar}
                    style={{
                      filter: `drop-shadow(0 4px 12px ${toneTokens.glowVar})`,
                    }}
                  />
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
