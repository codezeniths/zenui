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
import { PanelBottomClose, PanelLeftClose } from "lucide-react";
import { cva } from "class-variance-authority";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

export type DockOrientation = "horizontal" | "vertical";
export type DockTooltipSide = "top" | "bottom" | "left" | "right";
export type DockAlignment = "start" | "center" | "end";

export interface FloatingDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface FloatingDockProps {
  items: FloatingDockItem[];
  /** Orientation of the dock: horizontal (bottom/top) or vertical (sidebar). @defaultValue "horizontal" */
  orientation?: DockOrientation | undefined;
  /** Side where tooltips emerge. Defaults to "top" for horizontal and "right" for vertical. */
  tooltipSide?: DockTooltipSide | undefined;
  /** Alignment of icons along the cross-axis. Defaults to "end" for horizontal and "center" for vertical. */
  align?: DockAlignment | undefined;
  desktopClassName?: string | undefined;
  mobileClassName?: string | undefined;
  className?: string | undefined;
}

export const floatingDockDesktopVariants = cva(
  "hidden gap-3 rounded-2xl bg-popover text-popover-foreground border border-line select-none md:flex transition-all duration-200",
  {
    variants: {
      orientation: {
        horizontal: "mx-auto h-16 flex-row px-4",
        vertical: "my-auto w-16 flex-col py-4",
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
    className: "absolute -top-8 left-1/2 -translate-x-1/2",
    initial: { opacity: 0, y: 10, x: "-50%" },
    animate: { opacity: 1, y: 0, x: "-50%" },
    exit: { opacity: 0, y: 2, x: "-50%" },
  },
  bottom: {
    className: "absolute -bottom-8 left-1/2 -translate-x-1/2",
    initial: { opacity: 0, y: -10, x: "-50%" },
    animate: { opacity: 1, y: 0, x: "-50%" },
    exit: { opacity: 0, y: -2, x: "-50%" },
  },
  right: {
    className: "absolute left-full top-1/2 ml-3 -translate-y-1/2",
    initial: { opacity: 0, x: -10, y: "-50%" },
    animate: { opacity: 1, x: 0, y: "-50%" },
    exit: { opacity: 0, x: -2, y: "-50%" },
  },
  left: {
    className: "absolute right-full top-1/2 mr-3 -translate-y-1/2",
    initial: { opacity: 0, x: 10, y: "-50%" },
    animate: { opacity: 1, x: 0, y: "-50%" },
    exit: { opacity: 0, x: 2, y: "-50%" },
  },
};

const SPRING_CONFIG = {
  mass: 0.1,
  stiffness: 150,
  damping: 12,
};

const REDUCED_SPRING_CONFIG = {
  duration: 0,
};

const LINK_FOCUS_RING =
  "rounded-full outline-none focus-visible:ring-2 focus-visible:ring-halo focus-visible:ring-offset-2";

export function FloatingDock({
  items = [],
  orientation = "horizontal",
  tooltipSide,
  align,
  desktopClassName,
  mobileClassName,
  className,
}: FloatingDockProps) {
  return (
    <div
      data-slot="floating-dock"
      data-orientation={orientation}
      className={cn("inline-block", className)}
    >
      <FloatingDockDesktop
        items={items}
        orientation={orientation}
        tooltipSide={tooltipSide}
        align={align}
        className={desktopClassName}
      />
      <FloatingDockMobile
        items={items}
        orientation={orientation}
        className={mobileClassName}
      />
    </div>
  );
}

function FloatingDockDesktop({
  items,
  orientation = "horizontal",
  tooltipSide,
  align,
  className,
}: {
  items: FloatingDockItem[];
  orientation?: DockOrientation;
  tooltipSide?: DockTooltipSide | undefined;
  align?: DockAlignment | undefined;
  className?: string | undefined;
}) {
  const mouseCoordinate = useMotionValue(Infinity);
  const reduced = useReducedMotion() ?? false;
  const resolvedAlign =
    align ?? (orientation === "vertical" ? "center" : "end");
  const resolvedTooltipSide =
    tooltipSide ?? (orientation === "vertical" ? "right" : "top");

  return (
    <motion.div
      data-slot="floating-dock-desktop"
      data-orientation={orientation}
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
        className,
      )}
    >
      {items.map((item) => (
        <IconContainer
          mouseCoordinate={mouseCoordinate}
          orientation={orientation}
          tooltipSide={resolvedTooltipSide}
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
  reduced,
  title,
  icon,
  href,
}: {
  mouseCoordinate: MotionValue<number>;
  orientation?: DockOrientation;
  tooltipSide?: DockTooltipSide;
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

  const springConfig = reduced ? REDUCED_SPRING_CONFIG : SPRING_CONFIG;
  const width = useSpring(widthTransform, springConfig);
  const height = useSpring(heightTransform, springConfig);
  const widthIcon = useSpring(widthTransformIcon, springConfig);
  const heightIcon = useSpring(heightTransformIcon, springConfig);

  const [hovered, setHovered] = React.useState(false);

  const activeTooltip = TOOLTIP_CONFIG[tooltipSide] ?? TOOLTIP_CONFIG.top;

  return (
    <Button
      asChild
      variant="unstyled"
      size="unstyled"
      className={LINK_FOCUS_RING}
    >
      <a
        href={href}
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
                {...(reduced ? { transition: { duration: 0 } } : {})}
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

function FloatingDockMobile({
  items,
  orientation = "horizontal",
  className,
}: {
  items: FloatingDockItem[];
  orientation?: DockOrientation;
  className?: string | undefined;
}) {
  const [open, setOpen] = React.useState(false);
  const reduced = useReducedMotion() ?? false;
  const navLayoutId = React.useId();

  const isVertical = orientation === "vertical";
  const PanelIcon = isVertical ? PanelLeftClose : PanelBottomClose;

  return (
    <div
      data-slot="floating-dock-mobile"
      data-orientation={orientation}
      className={cn("relative block md:hidden", className)}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            layoutId={navLayoutId}
            className={cn(
              "absolute flex gap-2",
              isVertical
                ? "top-0 left-full ml-2 flex-col"
                : "inset-x-0 bottom-full mb-2 flex-col",
            )}
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={
                  reduced
                    ? { opacity: 1, x: 0, y: 0 }
                    : {
                        opacity: 0,
                        y: isVertical ? 0 : 10,
                        x: isVertical ? -10 : 0,
                      }
                }
                animate={{ opacity: 1, y: 0, x: 0 }}
                exit={
                  reduced
                    ? { opacity: 0, transition: { duration: 0 } }
                    : {
                        opacity: 0,
                        y: isVertical ? 0 : 10,
                        x: isVertical ? -10 : 0,
                        transition: { delay: idx * 0.05 },
                      }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : { delay: (items.length - 1 - idx) * 0.05 }
                }
              >
                <Button
                  asChild
                  variant="unstyled"
                  size="unstyled"
                  className={LINK_FOCUS_RING}
                >
                  <a
                    href={item.href}
                    aria-label={item.title}
                    className="bg-dialog border-line text-dialog-foreground hover:bg-highlight flex size-10 items-center justify-center rounded-full border transition-colors"
                  >
                    <div className="flex size-4 items-center justify-center">
                      {item.icon}
                    </div>
                  </a>
                </Button>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        type="button"
        variant="unstyled"
        size="unstyled"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Toggle Navigation Dock"
        className="bg-dialog border-line text-dialog-foreground-muted hover:text-dialog-foreground focus-visible:ring-halo flex size-10 cursor-pointer items-center justify-center rounded-full border transition-colors outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        <PanelIcon aria-hidden="true" className="size-5" />
      </Button>
    </div>
  );
}
