"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  PanelBottomClose,
  PanelLeftClose,
  PanelRightClose,
  PanelTopClose,
} from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { sanitizeHref } from "../../../_shared/safe-href";

import type { DockOrientation, DockSpeed } from "./floating-dock";

export type CollapsibleDockExpandSide = "top" | "bottom" | "left" | "right";

export interface CollapsibleDockItem {
  title: string;
  icon: React.ReactNode;
  href: string;
}

export interface CollapsibleDockProps {
  items: CollapsibleDockItem[];
  /** Axis along which expanded navigation links are arranged. @defaultValue "vertical" */
  orientation?: DockOrientation | undefined;
  /** Direction relative to the trigger button where the dock expands. Defaults to "top" for vertical stacks and "right" for horizontal rows. */
  expandSide?: CollapsibleDockExpandSide | undefined;
  /** Motion tempo preset matching FloatingDock. @defaultValue "balanced" */
  speed?: DockSpeed | undefined;
  /** Controlled expanded state. */
  open?: boolean | undefined;
  /** Initial expanded state when uncontrolled. @defaultValue false */
  defaultOpen?: boolean | undefined;
  /** Callback invoked when expanded state changes. */
  onOpenChange?: ((open: boolean) => void) | undefined;
  /** Accessible name for the trigger toggle button. @defaultValue "Toggle Navigation Dock" */
  triggerLabel?: string | undefined;
  className?: string | undefined;
  triggerClassName?: string | undefined;
}

const SPEED_TIMINGS: Record<DockSpeed, { duration: number; stagger: number }> =
  {
    fast: { duration: 0.16, stagger: 0.03 },
    balanced: { duration: 0.26, stagger: 0.05 },
    slow: { duration: 0.42, stagger: 0.08 },
  };

const EXPAND_POSITION_CLASS: Record<CollapsibleDockExpandSide, string> = {
  top: "bottom-full left-1/2 mb-2.5 -translate-x-1/2",
  bottom: "top-full left-1/2 mt-2.5 -translate-x-1/2",
  left: "right-full top-1/2 mr-2.5 -translate-y-1/2",
  right: "left-full top-1/2 ml-2.5 -translate-y-1/2",
};

const EXPAND_OFFSET: Record<
  CollapsibleDockExpandSide,
  { x: number; y: number }
> = {
  top: { x: 0, y: 10 },
  bottom: { x: 0, y: -10 },
  left: { x: 10, y: 0 },
  right: { x: -10, y: 0 },
};

const EXPAND_ICONS = {
  top: PanelBottomClose,
  bottom: PanelTopClose,
  left: PanelRightClose,
  right: PanelLeftClose,
} as const;

const FOCUS_RING =
  "rounded-full outline-none focus-visible:ring-2 focus-visible:ring-halo focus-visible:ring-offset-2";

const TOOLTIP_POSITION: Record<CollapsibleDockExpandSide, string> = {
  top: "left-full top-1/2 ml-2.5 -translate-y-1/2",
  bottom: "left-full top-1/2 ml-2.5 -translate-y-1/2",
  left: "bottom-full left-1/2 mb-2 -translate-x-1/2",
  right: "bottom-full left-1/2 mb-2 -translate-x-1/2",
};

export function CollapsibleDock({
  items = [],
  orientation = "vertical",
  expandSide,
  speed = "balanced",
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  triggerLabel = "Toggle Navigation Dock",
  className,
  triggerClassName,
}: CollapsibleDockProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen);
  const [hoveredTitle, setHoveredTitle] = React.useState<string | null>(null);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const rootRef = React.useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion() ?? false;
  const listId = React.useId();

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  const setOpen = React.useCallback(
    (next: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(next);
      }
      onOpenChange?.(next);
    },
    [isControlled, onOpenChange],
  );

  const resolvedExpandSide: CollapsibleDockExpandSide =
    expandSide ?? (orientation === "horizontal" ? "right" : "top");

  const PanelIcon = EXPAND_ICONS[resolvedExpandSide];
  const offset = EXPAND_OFFSET[resolvedExpandSide];
  const timing = SPEED_TIMINGS[speed];

  const isRow = orientation === "horizontal";
  const reverseEnterOrder =
    resolvedExpandSide === "top" || resolvedExpandSide === "left";

  const tooltipClass =
    TOOLTIP_POSITION[isRow ? "right" : "top"] ?? TOOLTIP_POSITION.top;

  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      const root = rootRef.current;
      if (
        root &&
        (root.contains(document.activeElement) ||
          document.activeElement === document.body)
      ) {
        event.preventDefault();
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, setOpen]);

  return (
    <div
      ref={rootRef}
      data-slot="collapsible-dock"
      data-orientation={orientation}
      data-expand-side={resolvedExpandSide}
      data-speed={speed}
      data-open={open ? "true" : "false"}
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            id={listId}
            aria-label="Collapsible dock navigation"
            className={cn(
              "z-popover absolute flex gap-2",
              isRow ? "flex-row" : "flex-col",
              EXPAND_POSITION_CLASS[resolvedExpandSide],
            )}
          >
            {items.map((item, idx) => {
              const enterIndex = reverseEnterOrder
                ? items.length - 1 - idx
                : idx;
              const exitIndex = reverseEnterOrder
                ? idx
                : items.length - 1 - idx;
              const isTooltipVisible = hoveredTitle === item.title;

              return (
                <motion.div
                  key={item.title}
                  initial={
                    reduced
                      ? { opacity: 1, x: 0, y: 0 }
                      : { opacity: 0, x: offset.x, y: offset.y, scale: 0.92 }
                  }
                  animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                  exit={
                    reduced
                      ? { opacity: 0, transition: { duration: 0 } }
                      : {
                          opacity: 0,
                          x: offset.x,
                          y: offset.y,
                          scale: 0.92,
                          transition: {
                            duration: timing.duration * 0.8,
                            delay: exitIndex * timing.stagger,
                            ease: [0.23, 1, 0.32, 1],
                          },
                        }
                  }
                  transition={
                    reduced
                      ? { duration: 0 }
                      : {
                          duration: timing.duration,
                          delay: enterIndex * timing.stagger,
                          ease: [0.23, 1, 0.32, 1],
                        }
                  }
                  className="relative"
                >
                  <Button
                    asChild
                    variant="unstyled"
                    size="unstyled"
                    className={FOCUS_RING}
                  >
                    <a
                      href={sanitizeHref(item.href)}
                      aria-label={item.title}
                      onMouseEnter={() => setHoveredTitle(item.title)}
                      onMouseLeave={() => setHoveredTitle(null)}
                      onFocus={() => setHoveredTitle(item.title)}
                      onBlur={() => setHoveredTitle(null)}
                      className="bg-popover border-line text-popover-foreground hover:bg-highlight shadow-float flex size-10 items-center justify-center rounded-full border transition-colors"
                    >
                      <div className="flex size-4 items-center justify-center">
                        {item.icon}
                      </div>
                    </a>
                  </Button>

                  <AnimatePresence>
                    {isTooltipVisible && (
                      <motion.span
                        aria-hidden="true"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: reduced ? 0 : 0.12 }}
                        className={cn(
                          "z-tooltip border-line bg-popover text-popover-foreground pointer-events-none absolute w-fit rounded-md border px-2 py-0.5 font-sans text-xs whitespace-pre",
                          tooltipClass,
                        )}
                      >
                        {item.title}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        ref={triggerRef}
        type="button"
        variant="unstyled"
        size="unstyled"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={triggerLabel}
        className={cn(
          "bg-popover border-line text-popover-foreground-muted hover:text-popover-foreground hover:bg-highlight shadow-float flex size-11 cursor-pointer items-center justify-center rounded-full border transition-colors",
          FOCUS_RING,
          triggerClassName,
        )}
      >
        <PanelIcon aria-hidden="true" className="size-5" />
      </Button>
    </div>
  );
}
