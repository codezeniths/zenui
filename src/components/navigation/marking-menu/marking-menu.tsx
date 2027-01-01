"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import {
  CalendarDays,
  Folder,
  House,
  Inbox,
  PenLine,
  Search,
  Settings,
  User,
} from "lucide-react";
import {
  createElement,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionTypography = motion.create(Typography);

import {
  markingMenuDiscVariants,
  markingMenuHubVariants,
  markingMenuSurfaceVariants,
  markingMenuTriggerVariants,
} from "./marking-menu.variants";
import type { MarkingMenuItem, MarkingMenuProps } from "./types";

export const DEFAULT_MARKING_ITEMS: MarkingMenuItem[] = [
  { id: "home", label: "Home", icon: House },
  { id: "inbox", label: "Inbox", icon: Inbox },
  { id: "calendar", label: "Calendar", icon: CalendarDays },
  { id: "files", label: "Files", icon: Folder },
  { id: "search", label: "Search", icon: Search },
  { id: "compose", label: "Compose", icon: PenLine },
  { id: "profile", label: "Profile", icon: User },
  { id: "settings", label: "Settings", icon: Settings },
];

const HOLD_MS = 180;
const FLICK = 36;
const DEAD_ZONE = 24;
const DISC = 112;
const RING = 78;
const HUB = 30;
const LEAN = 7;
const TRAIL_MS = 260;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

const MOVE_KEYS: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
};

type Mode = "press" | "sticky";

interface OpenMenu {
  x: number;
  y: number;
  mode: Mode;
  fromKeyboard: boolean;
}

interface Gesture {
  id: number;
  x: number;
  y: number;
  stage: "pending" | "menu" | "flick";
  timer: number;
}

const round = (n: number) => Math.round(n * 100) / 100;

function pick(dx: number, dy: number, count: number) {
  if (Math.hypot(dx, dy) < DEAD_ZONE) return -1;
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
  const step = 360 / count;
  return Math.round((((angle % 360) + 360) % 360) / step) % count;
}

function sectorPath(span: number) {
  const half = ((span / 2 - 1.5) * Math.PI) / 180;
  const inner = HUB + 5;
  const outer = DISC - 5;
  const point = (r: number, a: number) =>
    `${round(r * Math.sin(a))} ${round(-r * Math.cos(a))}`;
  return [
    `M${point(inner, -half)}`,
    `L${point(outer, -half)}`,
    `A${outer} ${outer} 0 0 1 ${point(outer, half)}`,
    `L${point(inner, half)}`,
    `A${inner} ${inner} 0 0 0 ${point(inner, -half)}`,
    "Z",
  ].join(" ");
}

function haptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(4);
  }
}

export function MarkingMenu({
  items = DEFAULT_MARKING_ITEMS,
  onSelect,
  children,
  className,
  defaultItemIndex = 0,
}: MarkingMenuProps) {
  const list = items.slice(0, 8);
  const count = list.length;
  const step = 360 / (count || 1);
  const menuId = useId();

  const surfaceRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const aimRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const gestureRef = useRef<Gesture | null>(null);
  const trailPoints = useRef<{ x: number; y: number; t: number }[]>([]);
  const trailFrame = useRef(0);
  const drawTrailRef = useRef<() => void>(() => {});

  const [open, setOpen] = useState<OpenMenu | null>(null);
  const [selected, setSelected] = useState(-1);
  const [current, setCurrent] = useState(list[defaultItemIndex] ?? list[0]);
  const [flash, setFlash] = useState<{
    item: MarkingMenuItem;
    x: number;
    y: number;
    key: number;
  } | null>(null);

  const reduceMotion = useReducedMotion() ?? false;
  const openRef = useRef(open);
  const selectedRef = useRef(selected);
  useEffect(() => {
    openRef.current = open;
    selectedRef.current = selected;
  }, [open, selected]);

  const wedge = useMotionValue(0);

  useEffect(() => {
    if (selected < 0) return;
    const from = wedge.get();
    const to = selected * step;
    const delta = ((((to - from) % 360) + 540) % 360) - 180;
    if (reduceMotion) {
      wedge.jump(from + delta);
      return;
    }
    const controls = animate(wedge, from + delta, {
      type: "spring",
      stiffness: 520,
      damping: 36,
    });
    return () => controls.stop();
  }, [selected, step, wedge, reduceMotion]);

  const local = useCallback((event: { clientX: number; clientY: number }) => {
    const rect = surfaceRef.current?.getBoundingClientRect();
    return {
      x: event.clientX - (rect?.left ?? 0),
      y: event.clientY - (rect?.top ?? 0),
    };
  }, []);

  const place = useCallback((x: number, y: number) => {
    const rect = surfaceRef.current?.getBoundingClientRect();
    const w = rect?.width ?? 0;
    const h = rect?.height ?? 0;
    const pad = DISC + 8;
    return {
      x: w > pad * 2 ? Math.min(Math.max(x, pad), w - pad) : w / 2,
      y: h > pad * 2 ? Math.min(Math.max(y, pad), h - pad) : h / 2,
    };
  }, []);

  const select = useCallback((index: number) => {
    if (index !== selectedRef.current) {
      selectedRef.current = index;
      setSelected(index);
      if (index >= 0) haptic();
    }
  }, []);

  const aim = useCallback(
    (x: number, y: number) => {
      const menu = openRef.current;
      if (!menu) return;
      const dx = x - menu.x;
      const dy = y - menu.y;
      const tick = aimRef.current;
      if (tick) {
        const away = Math.hypot(dx, dy) >= DEAD_ZONE;
        tick.style.opacity = away ? "1" : "0";
        tick.style.transform = `rotate(${Math.atan2(dy, dx) + Math.PI / 2}rad)`;
      }
      select(pick(dx, dy, count));
    },
    [count, select],
  );

  const close = useCallback(() => {
    const menu = openRef.current;
    openRef.current = null;
    setOpen(null);
    select(-1);
    if (menu?.fromKeyboard) {
      triggerRef.current?.focus();
    }
  }, [select]);

  const commit = useCallback(
    (index: number, at?: { x: number; y: number }) => {
      const item = list[index];
      if (item) {
        setCurrent(item);
        item.onSelect?.();
        onSelect?.(item);
        if (at) {
          setFlash({ item, ...at, key: performance.now() });
        }
      }
      close();
    },
    [list, onSelect, close],
  );

  const show = useCallback(
    (x: number, y: number, mode: Mode, fromKeyboard = false) => {
      const at = place(x, y);
      const menu = { ...at, mode, fromKeyboard };
      openRef.current = menu;
      setOpen(menu);
      select(fromKeyboard ? 0 : -1);
    },
    [place, select],
  );

  const drawTrail = useCallback(() => {
    trailFrame.current = 0;
    const now = performance.now();
    const points = trailPoints.current;
    while (points.length > 0 && points[0] && now - points[0].t > TRAIL_MS) {
      points.shift();
    }
    const path = trailRef.current;
    if (path) {
      path.setAttribute(
        "d",
        points
          .map((p, i) => `${i === 0 ? "M" : "L"}${round(p.x)} ${round(p.y)}`)
          .join(""),
      );
    }
    if (points.length > 0) {
      trailFrame.current = requestAnimationFrame(() => drawTrailRef.current());
    }
  }, []);

  useEffect(() => {
    drawTrailRef.current = drawTrail;
  }, [drawTrail]);

  const addTrail = useCallback(
    (x: number, y: number) => {
      if (reduceMotion) return;
      trailPoints.current.push({ x, y, t: performance.now() });
      if (!trailFrame.current) {
        trailFrame.current = requestAnimationFrame(() =>
          drawTrailRef.current(),
        );
      }
    },
    [reduceMotion],
  );

  useEffect(
    () => () => {
      cancelAnimationFrame(trailFrame.current);
      window.clearTimeout(gestureRef.current?.timer);
    },
    [],
  );

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || gestureRef.current) return;
    if ((event.target as HTMLElement).closest("[data-marking-trigger]")) return;
    const p = local(event);
    const menu = openRef.current;
    if (menu?.mode === "sticky") {
      aim(p.x, p.y);
      commit(selectedRef.current);
      return;
    }
    event.preventDefault();
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId);
    } catch {
      // Ignore unsupported capture errors.
    }
    const gesture: Gesture = {
      id: event.pointerId,
      x: p.x,
      y: p.y,
      stage: "pending",
      timer: window.setTimeout(() => {
        if (gestureRef.current === gesture && gesture.stage === "pending") {
          gesture.stage = "menu";
          show(gesture.x, gesture.y, "press");
        }
      }, HOLD_MS),
    };
    gestureRef.current = gesture;
    addTrail(p.x, p.y);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture) {
      if (openRef.current?.mode === "sticky") {
        const p = local(event);
        aim(p.x, p.y);
      }
      return;
    }
    if (event.pointerId !== gesture.id) return;
    const p = local(event);
    addTrail(p.x, p.y);
    if (
      gesture.stage === "pending" &&
      Math.hypot(p.x - gesture.x, p.y - gesture.y) > FLICK
    ) {
      window.clearTimeout(gesture.timer);
      gesture.stage = "flick";
    }
    if (gesture.stage === "menu") aim(p.x, p.y);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (!gesture || event.pointerId !== gesture.id) return;
    gestureRef.current = null;
    window.clearTimeout(gesture.timer);
    const p = local(event);
    if (gesture.stage === "menu") {
      aim(p.x, p.y);
      commit(selectedRef.current);
    } else if (gesture.stage === "flick") {
      commit(pick(p.x - gesture.x, p.y - gesture.y, count), p);
    }
  };

  const onPointerCancel = (event: PointerEvent<HTMLDivElement>) => {
    const gesture = gestureRef.current;
    if (gesture && event.pointerId === gesture.id) {
      window.clearTimeout(gesture.timer);
      gestureRef.current = null;
      close();
    }
  };

  const onContextMenu = (event: MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    const gesture = gestureRef.current;
    if (gesture) {
      window.clearTimeout(gesture.timer);
      gestureRef.current = null;
    }
    const p = local(event);
    show(p.x, p.y, "sticky");
  };

  const openFromKeyboard = () => {
    const rect = surfaceRef.current?.getBoundingClientRect();
    show((rect?.width ?? 0) / 2, (rect?.height ?? 0) / 2, "sticky", true);
  };

  useEffect(() => {
    if (open?.fromKeyboard) {
      menuRef.current?.focus();
    }
  }, [open]);

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = selectedRef.current;
    const move = MOVE_KEYS[event.key];
    const digit = Number.parseInt(event.key, 10);
    if (move) {
      event.preventDefault();
      let from = index;
      if (index < 0) from = move > 0 ? -1 : 1;
      select((from + move + count) % count);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      commit(index);
    } else if (event.key === "Escape" || event.key === "Tab") {
      close();
    } else if (digit >= 1 && digit <= count) {
      event.preventDefault();
      commit(digit - 1);
    }
  };

  const CurrentIcon = current?.icon ?? House;
  const active = selected >= 0 ? list[selected] : undefined;

  return (
    <div
      data-slot="marking-menu"
      className={cn(
        markingMenuSurfaceVariants({ open: Boolean(open) }),
        className,
      )}
      onContextMenu={onContextMenu}
      onPointerCancel={onPointerCancel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      ref={surfaceRef}
    >
      {children ?? (
        <div className="pointer-events-none absolute inset-0 flex flex-col p-6">
          <div className="flex items-center gap-3">
            <div className="border-line bg-primary-subtle text-primary-ink flex size-9 items-center justify-center rounded-xl border">
              {createElement(CurrentIcon, {
                className: "size-4",
                strokeWidth: 1.75,
                "aria-hidden": true,
              })}
            </div>
            <AnimatePresence initial={false} mode="popLayout">
              <MotionTypography
                as="span"
                variant="unstyled"
                animate={{ opacity: 1, filter: "blur(0px)" }}
                className="text-card-foreground text-sm font-medium"
                exit={{ opacity: 0, filter: "blur(2px)" }}
                initial={{ opacity: 0, filter: "blur(2px)" }}
                key={current?.id}
                transition={{ duration: 0.18, ease: EASE_OUT }}
              >
                {current?.label}
              </MotionTypography>
            </AnimatePresence>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
            <Typography
              variant="label"
              className="text-card-foreground font-medium"
            >
              Press and hold anywhere, or flick
            </Typography>
            <Typography
              variant="caption"
              className="text-card-foreground-muted"
            >
              Right click opens sticky radial menu • Arrow keys or digits 1–8
              select slices
            </Typography>
          </div>
        </div>
      )}

      <svg
        aria-hidden="true"
        className="text-primary pointer-events-none absolute inset-0 size-full opacity-70"
      >
        <path
          fill="none"
          ref={trailRef}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
        />
      </svg>

      <Button
        type="button"
        variant="unstyled"
        size="unstyled"
        data-slot="marking-menu-trigger"
        data-marking-trigger=""
        aria-controls={open ? menuId : undefined}
        aria-expanded={Boolean(open)}
        aria-haspopup="menu"
        className={cn(markingMenuTriggerVariants())}
        onClick={openFromKeyboard}
        ref={triggerRef}
      >
        Menu
      </Button>

      <AnimatePresence>
        {open ? (
          <motion.div
            data-slot="marking-menu-disc"
            animate={{ opacity: 1, scale: 1 }}
            aria-activedescendant={
              active ? `${menuId}-${active.id}` : undefined
            }
            aria-label="Navigation Wheel"
            className="z-dropdown absolute outline-none"
            exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.12 } }}
            id={menuId}
            initial={{ opacity: 0, scale: 0.94 }}
            key="menu"
            onKeyDown={onMenuKeyDown}
            ref={menuRef}
            role="menu"
            style={{
              left: open.x - DISC,
              top: open.y - DISC,
              width: DISC * 2,
              height: DISC * 2,
            }}
            tabIndex={-1}
            transition={{ duration: 0.16, ease: EASE_OUT }}
          >
            <div className={cn(markingMenuDiscVariants())} />

            <motion.div
              animate={{ opacity: selected >= 0 ? 1 : 0 }}
              aria-hidden="true"
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              style={{ rotate: wedge }}
              transition={{ duration: 0.12 }}
            >
              <svg
                aria-hidden="true"
                className="overflow-visible"
                height={DISC * 2}
                viewBox={`${-DISC} ${-DISC} ${DISC * 2} ${DISC * 2}`}
                width={DISC * 2}
              >
                <path
                  className="fill-primary opacity-20"
                  d={sectorPath(step)}
                />
              </svg>
            </motion.div>

            {list.map((item, index) => {
              const angle = ((index * step - 90) * Math.PI) / 180;
              const cos = Math.cos(angle);
              const sin = Math.sin(angle);
              const isSelected = index === selected;
              return (
                <motion.div
                  key={item.id}
                  id={`${menuId}-${item.id}`}
                  role="menuitem"
                  aria-label={item.label}
                  animate={{
                    opacity: 1,
                    x: round(cos * (RING + (isSelected ? LEAN : 0))),
                    y: round(sin * (RING + (isSelected ? LEAN : 0))),
                  }}
                  initial={{
                    opacity: 0,
                    x: round(cos * RING * 0.55),
                    y: round(sin * RING * 0.55),
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 600,
                    damping: 34,
                    delay: open.mode === "press" ? index * 0.015 : 0,
                  }}
                  className={cn(
                    "absolute top-1/2 left-1/2 -mt-5 -ml-5 flex size-10 items-center justify-center rounded-full transition-all duration-150 ease-out select-none",
                    isSelected
                      ? "text-primary scale-110"
                      : "text-popover-foreground-muted hover:text-popover-foreground",
                  )}
                >
                  {createElement(item.icon, {
                    className: "size-4.5",
                    strokeWidth: 1.75,
                    "aria-hidden": true,
                  })}
                </motion.div>
              );
            })}

            <div
              data-slot="marking-menu-hub"
              className={cn(markingMenuHubVariants())}
              style={{
                width: HUB * 2,
                height: HUB * 2,
                marginLeft: -HUB,
                marginTop: -HUB,
              }}
            >
              <div
                className="absolute inset-0 opacity-0 transition-opacity duration-100"
                ref={aimRef}
              >
                <div className="bg-primary absolute top-0.75 left-1/2 size-1.5 -translate-x-1/2 rounded-full" />
              </div>
              <AnimatePresence initial={false} mode="popLayout">
                <MotionTypography
                  as="span"
                  variant="unstyled"
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  className="text-card-foreground font-sans text-xs font-medium"
                  exit={{ opacity: 0, filter: "blur(2px)" }}
                  initial={{ opacity: 0, filter: "blur(2px)" }}
                  key={active?.id ?? "none"}
                  transition={{ duration: 0.12, ease: EASE_OUT }}
                >
                  {active?.label ?? ""}
                </MotionTypography>
              </AnimatePresence>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {flash ? (
          <motion.div
            data-slot="marking-menu-flash"
            animate={{ opacity: [0, 1, 1, 0], y: [4, 0, 0, -4] }}
            className="border-line bg-popover text-popover-foreground z-tooltip pointer-events-none absolute flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
            key={flash.key}
            onAnimationComplete={() => setFlash(null)}
            style={{ left: flash.x + 12, top: flash.y - 32 }}
            transition={{ duration: 0.9, times: [0, 0.15, 0.7, 1] }}
          >
            {createElement(flash.item.icon, {
              className: "size-3.5 text-primary",
              strokeWidth: 1.75,
              "aria-hidden": true,
            })}
            <Typography<"span"> as="span">{flash.item.label}</Typography>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
