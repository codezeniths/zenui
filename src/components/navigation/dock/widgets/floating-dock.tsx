"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { cva } from "class-variance-authority";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { sanitizeHref } from "../../../_shared/safe-href";

export type DockOrientation = "horizontal" | "vertical";
export type DockTooltipSide = "top" | "bottom" | "left" | "right";
export type DockAlignment = "start" | "center" | "end";
export type DockSpeed = "fast" | "balanced" | "slow";

export interface FloatingDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface FloatingDockProps {
  items: FloatingDockItem[];
  /** Orientation of the dock: horizontal (bottom/top) or vertical (sidebar). @defaultValue "horizontal" */
  orientation?: DockOrientation | undefined;
  /** Side where tooltips emerge. Defaults to "top" for horizontal (or "bottom" when aligned start) and "right" for vertical (or "left" when aligned end). */
  tooltipSide?: DockTooltipSide | undefined;
  /** Cross-axis alignment controlling which edge icons anchor to and grow away from. Defaults to "end" for horizontal and "start" for vertical. */
  align?: DockAlignment | undefined;
  /** Magnification spring tempo preset. @defaultValue "balanced" */
  speed?: DockSpeed | undefined;
  /** Optional class override applied to the dock rail. */
  desktopClassName?: string | undefined;
  className?: string | undefined;
}

export const DOCK_SPEED_SPRINGS: Record<
  DockSpeed,
  { mass: number; stiffness: number; damping: number }
> = {
  fast: { mass: 0.1, stiffness: 150, damping: 12 },
  balanced: { mass: 0.3, stiffness: 150, damping: 14 },
  slow: { mass: 0.6, stiffness: 110, damping: 18 },
};

const TOOLTIP_DURATION: Record<DockSpeed, number> = {
  fast: 0.12,
  balanced: 0.2,
  slow: 0.32,
};

const REDUCED_SPRING_CONFIG = { duration: 0 };

const LINK_FOCUS_RING =
  "rounded-full outline-none focus-visible:ring-2 focus-visible:ring-halo focus-visible:ring-offset-2";

export const floatingDockDesktopVariants = cva(
  "flex gap-3 rounded-2xl bg-popover text-popover-foreground border border-line select-none transition-colors duration-200",
  {
    variants: {
      orientation: {
        horizontal: "h-16 flex-row px-4",
        vertical: "w-16 flex-col py-4",
      },
      align: {
        start: "",
        center: "items-center",
        end: "",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        align: "end",
        className: "items-end pb-3",
      },
      {
        orientation: "horizontal",
        align: "start",
        className: "items-start pt-3",
      },
      {
        orientation: "horizontal",
        align: "center",
        className: "items-center py-3",
      },
      {
        orientation: "vertical",
        align: "start",
        className: "items-start pl-3",
      },
      {
        orientation: "vertical",
        align: "end",
        className: "items-end pr-3",
      },
      {
        orientation: "vertical",
        align: "center",
        className: "items-center px-3",
      },
    ],
    defaultVariants: {
      orientation: "horizontal",
      align: "end",
    },
  },
);

const TOOLTIP_CONFIG: Record<
  DockTooltipSide,
  {
    className: string;
    initial: { opacity: number; x: string | number; y: string | number };
    animate: { opacity: number; x: string | number; y: string | number };
    exit: { opacity: number; x: string | number; y: string | number };
  }
> = {
  top: {
    className: "absolute bottom-full left-1/2 mb-2.5",
    initial: { opacity: 0, y: 8, x: "-50%" },
    animate: { opacity: 1, y: 0, x: "-50%" },
    exit: { opacity: 0, y: 2, x: "-50%" },
  },
  bottom: {
    className: "absolute top-full left-1/2 mt-2.5",
    initial: { opacity: 0, y: -8, x: "-50%" },
    animate: { opacity: 1, y: 0, x: "-50%" },
    exit: { opacity: 0, y: -2, x: "-50%" },
  },
  right: {
    className: "absolute left-full top-1/2 ml-3",
    initial: { opacity: 0, x: -8, y: "-50%" },
    animate: { opacity: 1, x: 0, y: "-50%" },
    exit: { opacity: 0, x: -2, y: "-50%" },
  },
  left: {
    className: "absolute right-full top-1/2 mr-3",
    initial: { opacity: 0, x: 8, y: "-50%" },
    animate: { opacity: 1, x: 0, y: "-50%" },
    exit: { opacity: 0, x: 2, y: "-50%" },
  },
};

function resolveDefaultTooltipSide(
  orientation: DockOrientation,
  align: DockAlignment,
): DockTooltipSide {
  if (orientation === "vertical") {
    return align === "end" ? "left" : "right";
  }
  return align === "start" ? "bottom" : "top";
}

export function FloatingDock({
  items = [],
  orientation = "horizontal",
  tooltipSide,
  align,
  speed = "balanced",
  desktopClassName,
  className,
}: FloatingDockProps) {
  const mouseCoordinate = useMotionValue(Infinity);
  const reduced = useReducedMotion() ?? false;
  const resolvedAlign = align ?? (orientation === "vertical" ? "start" : "end");
  const resolvedTooltipSide =
    tooltipSide ?? resolveDefaultTooltipSide(orientation, resolvedAlign);

  return (
    <motion.div
      data-slot="floating-dock"
      data-orientation={orientation}
      data-align={resolvedAlign}
      data-speed={speed}
      data-tooltip-side={resolvedTooltipSide}
      onMouseMove={(e) => {
        if (!reduced) {
          mouseCoordinate.set(
            orientation === "vertical" ? e.clientY : e.clientX,
          );
        }
      }}
      onMouseLeave={() => mouseCoordinate.set(Infinity)}
      className={cn(
        floatingDockDesktopVariants({ orientation, align: resolvedAlign }),
        desktopClassName,
        className,
      )}
    >
      {items.map((item) => (
        <IconContainer
          mouseCoordinate={mouseCoordinate}
          orientation={orientation}
          tooltipSide={resolvedTooltipSide}
          speed={speed}
          reduced={reduced}
          key={item.title}
          {...item}
        />
      ))}
    </motion.div>
  );
}

function IconContainer({
  mouseCoordinate,
  orientation = "horizontal",
  tooltipSide = "top",
  speed = "balanced",
  reduced,
  title,
  icon,
  href,
}: {
  mouseCoordinate: MotionValue<number>;
  orientation?: DockOrientation;
  tooltipSide?: DockTooltipSide;
  speed?: DockSpeed;
  reduced: boolean;
  title: string;
  icon: React.ReactNode;
  href: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);

  const distance = useTransform(mouseCoordinate, (val: number) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
      y: 0,
      height: 0,
    };
    return orientation === "vertical"
      ? val - bounds.y - bounds.height / 2
      : val - bounds.x - bounds.width / 2;
  });

  const widthTransform = useTransform(distance, [-150, 0, 150], [40, 72, 40]);
  const heightTransform = useTransform(distance, [-150, 0, 150], [40, 72, 40]);

  const widthTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 36, 20],
  );
  const heightTransformIcon = useTransform(
    distance,
    [-150, 0, 150],
    [20, 36, 20],
  );

  const springConfig = reduced
    ? REDUCED_SPRING_CONFIG
    : DOCK_SPEED_SPRINGS[speed];
  const width = useSpring(widthTransform, springConfig);
  const height = useSpring(heightTransform, springConfig);
  const widthIcon = useSpring(widthTransformIcon, springConfig);
  const heightIcon = useSpring(heightTransformIcon, springConfig);

  const [hovered, setHovered] = React.useState(false);

  const activeTooltip = TOOLTIP_CONFIG[tooltipSide] ?? TOOLTIP_CONFIG.top;
  const tooltipDuration = reduced ? 0 : TOOLTIP_DURATION[speed];

  return (
    <Button
      asChild
      variant="unstyled"
      size="unstyled"
      className={LINK_FOCUS_RING}
    >
      <a
        href={sanitizeHref(href)}
        aria-label={title}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
      >
        <motion.div
          ref={ref}
          style={reduced ? { width: 40, height: 40 } : { width, height }}
          className="bg-inset hover:bg-highlight border-line relative flex aspect-square items-center justify-center rounded-full border transition-colors"
        >
          <AnimatePresence>
            {hovered && (
              <motion.div
                aria-hidden="true"
                initial={
                  reduced
                    ? {
                        opacity: 1,
                        x: activeTooltip.animate.x,
                        y: activeTooltip.animate.y,
                      }
                    : activeTooltip.initial
                }
                animate={activeTooltip.animate}
                exit={
                  reduced
                    ? { opacity: 0, transition: { duration: 0 } }
                    : activeTooltip.exit
                }
                transition={{
                  duration: tooltipDuration,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className={cn(
                  "z-tooltip border-line bg-popover text-popover-foreground pointer-events-none w-fit rounded-md border px-2 py-0.5 font-sans text-xs whitespace-pre",
                  activeTooltip.className,
                )}
              >
                {title}
              </motion.div>
            )}
          </AnimatePresence>
          <motion.div
            style={
              reduced
                ? { width: 20, height: 20 }
                : { width: widthIcon, height: heightIcon }
            }
            className="text-foreground-emphasis flex items-center justify-center"
          >
            {icon}
          </motion.div>
        </motion.div>
      </a>
    </Button>
  );
}
