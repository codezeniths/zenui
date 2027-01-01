"use client";

import * as React from "react";
import {
  animate,
  motion,
  motionValue,
  type MotionValue,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ChevronDown } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { sanitizeHref } from "../../../_shared/safe-href";
import { Typography } from "#components/primitives/typography";

export interface SplitNavItem {
  name: string;
  href?: string | undefined;
  icon?: React.ReactNode | undefined;
}

export interface SplitNavProps {
  /** Links keyed by their href, or an array of item objects. */
  items?: Record<string, SplitNavItem> | SplitNavItem[] | undefined;
  /** Initially active path/hash. Defaults to the first item's key. */
  defaultPath?: string | undefined;
  /** Controlled active path/hash. */
  value?: string | undefined;
  /** Controlled active change callback. */
  onValueChange?: ((path: string) => void) | undefined;
  /** Selection callback invoked alongside `onValueChange`. */
  onSelect?: ((path: string) => void) | undefined;
  /** After 80px of page scroll, fold the bar down to active link + chevron. */
  compact?: boolean | undefined;
  className?: string | undefined;
  ariaLabel?: string | undefined;
}

const DEFAULT_NAV_ITEMS: Record<string, SplitNavItem> = {
  "#home": { name: "Home" },
  "#platform": { name: "Platform" },
  "#solutions": { name: "Solutions" },
  "#resources": { name: "Resources" },
  "#pricing": { name: "Pricing" },
};

/** Gap opened on each side of the active link, in px. */
const SPLIT = 8;
/** Gap a hovered link opens around itself, in px. */
const HOVER_SPLIT = 2;
/** Movement before a press turns into a scrub, in px. */
const DRAG_SLOP = 4;
/** Seconds of release velocity added to where a flick lands. */
const PROJECTION = 0.16;
/** Pointer samples older than this (ms) do not count toward release velocity. */
const VELOCITY_WINDOW = 90;
/** Page scroll past which `compact` folds the bar, in px. */
const COMPACT_AFTER = 80;
const CHEVRON_SIZE = 36;
const CHEVRON_GAP = 4;

const SPRING = { type: "spring", bounce: 0.15, visualDuration: 0.32 } as const;

const round2 = (v: number) => Math.round(v * 100) / 100;
const clamp = (v: number, min: number, max: number) =>
  Math.min(max, Math.max(min, v));

const matchesPath = (path: string, current: string) =>
  path === current || (path !== "/" && current.startsWith(`${path}/`));

/** The longest item path that matches, so "/docs/a" beats "/docs". */
const findItemPath = (paths: string[], current: string | null) => {
  let match: string | undefined;
  for (const path of paths) {
    if (
      current &&
      matchesPath(path, current) &&
      (!match || path.length > match.length)
    ) {
      match = path;
    }
  }
  return match;
};

/** How much link `k` is "the split one" when the split sits at `focus`. */
const bump = (focus: number, k: number) => Math.max(0, 1 - Math.abs(focus - k));

/**
 * x offset of every link for a split centred on `focus`, which may be
 * fractional while scrubbing. Offsets are centred so the bar grows evenly on
 * both sides.
 */
const splitOffsets = (count: number, focus: number, hover: number | null) => {
  const cumulative = [0];
  let total = 0;
  for (let joint = 0; joint < count - 1; joint++) {
    let gap = SPLIT * Math.max(bump(focus, joint), bump(focus, joint + 1));
    const hoverJoint =
      hover !== null &&
      hover !== Math.round(focus) &&
      (joint === hover - 1 || joint === hover);
    if (hoverJoint) {
      gap = Math.max(gap, HOVER_SPLIT);
    }
    total += gap;
    cumulative.push(total);
  }
  return cumulative.map((x) => round2(x - total / 2));
};

interface BarLayout {
  centers: number[];
  widths: number[];
  rowWidth: number;
}

/**
 * Folded: the active link slides to the middle with the chevron beside it,
 * the rest tuck in behind it.
 */
const foldedOffsets = (layout: BarLayout, active: number) => {
  const { centers, widths, rowWidth } = layout;
  const activeWidth = widths[active] ?? 0;
  const groupWidth = activeWidth + CHEVRON_GAP + CHEVRON_SIZE;
  const activeCenter = rowWidth / 2 - groupWidth / 2 + activeWidth / 2;
  const xs = centers.map((center) => round2(activeCenter - center));
  const chevron = round2(
    activeCenter + activeWidth / 2 + CHEVRON_GAP + CHEVRON_SIZE / 2,
  );
  return { xs, chevron };
};

/** Fractional link index under a row-local x, from the links' centres. */
const indexAt = (centers: number[], x: number) => {
  const last = centers.length - 1;
  if (last <= 0 || x <= (centers[0] ?? 0)) {
    return 0;
  }
  for (let k = 0; k < last; k++) {
    const a = centers[k] ?? 0;
    const b = centers[k + 1] ?? a;
    if (x < b) {
      return k + (x - a) / Math.max(1, b - a);
    }
  }
  return last;
};

interface DragState {
  pointerId: number;
  startX: number;
  rowLeft: number;
  scrubbing: boolean;
  focus: number;
  samples: { x: number; t: number }[];
}

const releaseVelocity = (samples: DragState["samples"], now: number) => {
  const recent = samples.filter((s) => now - s.t <= VELOCITY_WINDOW);
  const first = recent[0];
  const last = recent.at(-1);
  if (!(first && last) || last.t === first.t) {
    return 0;
  }
  return ((last.x - first.x) / (last.t - first.t)) * 1000;
};

/** A square patch that hides a rounded corner while the neighbour touches. */
const capScale = (gap: number, fold: number) =>
  `scaleX(${round2(clamp(1 - gap / 1.5, 0, 1) * (1 - clamp(fold * 4, 0, 1)))})`;

/** Where each key sends keyboard focus, from index `i` of `n` links. */
const KEY_MOVES: Readonly<Record<string, (i: number, n: number) => number>> = {
  ArrowLeft: (i) => i - 1,
  ArrowRight: (i) => i + 1,
  Home: () => 0,
  End: (_, n) => n - 1,
};

const SURFACE = "bg-popover";
const FOCUS_RING =
  "outline-none focus-visible:ring-2 focus-visible:ring-halo focus-visible:ring-inset";

/** In-page fragment scroll handler with pushState history tracking. */
const followHash = (
  event: React.MouseEvent<HTMLAnchorElement>,
  href: string,
  reduceMotion: boolean,
) => {
  if (
    event.defaultPrevented ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }
  event.preventDefault();
  if (typeof document === "undefined") return;
  let id: string;
  try {
    id = decodeURIComponent(href.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  if (typeof window !== "undefined" && window.location.hash !== href) {
    window.history.pushState(null, "", href);
  }
};

interface SegmentProps {
  href: string;
  name: string;
  icon?: React.ReactNode | undefined;
  x: MotionValue<number>;
  prevX?: MotionValue<number> | undefined;
  nextX?: MotionValue<number> | undefined;
  fold: MotionValue<number>;
  pinned: boolean;
  hidden: boolean;
  highlighted: boolean;
  current: boolean;
  reduceMotion: boolean;
  linkRef: (el: HTMLAnchorElement | null) => void;
  onSelect: () => void;
  onFocus: (event: React.FocusEvent<HTMLAnchorElement>) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLAnchorElement>) => void;
  onHover: (
    event: React.PointerEvent<HTMLDivElement>,
    entering: boolean,
  ) => void;
}

function Segment({
  href,
  name,
  icon,
  x,
  prevX,
  nextX,
  fold,
  pinned,
  hidden,
  highlighted,
  current,
  reduceMotion,
  linkRef,
  onSelect,
  onFocus,
  onKeyDown,
  onHover,
}: SegmentProps) {
  const transform = useTransform(() => `translate3d(${x.get()}px,0,0)`);
  const opacity = useTransform(() =>
    pinned ? 1 : round2(clamp(1 - fold.get() * 1.8, 0, 1)),
  );
  const leftCap = useTransform(() =>
    prevX ? capScale(x.get() - prevX.get(), fold.get()) : "scaleX(0)",
  );
  const rightCap = useTransform(() =>
    nextX ? capScale(nextX.get() - x.get(), fold.get()) : "scaleX(0)",
  );

  const isHash = href.startsWith("#");

  return (
    <motion.div
      className={cn(
        "relative shrink-0",
        pinned ? "z-sticky" : "z-decor",
        hidden && "pointer-events-none",
      )}
      onPointerEnter={(event) => onHover(event, true)}
      onPointerLeave={(event) => onHover(event, false)}
      style={{ transform, opacity }}
    >
      <Typography asChild variant="unstyled">
        <a
          aria-current={current ? "page" : undefined}
          className={cn(
            "group/seg relative flex h-9 items-center gap-2 rounded-xl px-4 font-sans text-xs font-medium whitespace-nowrap no-underline transition-colors duration-150 select-none",
            reduceMotion && "transition-none",
            SURFACE,
            FOCUS_RING,
            highlighted
              ? "text-popover-foreground font-semibold"
              : "text-popover-foreground-muted hover:text-popover-foreground",
          )}
          draggable={false}
          href={sanitizeHref(href)}
          tabIndex={hidden ? -1 : 0}
          onClick={(event: React.MouseEvent<HTMLAnchorElement>) => {
            onSelect();
            if (isHash) {
              followHash(event, href, reduceMotion);
            }
          }}
          onDragStart={(event: React.MouseEvent) => event.preventDefault()}
          onFocus={onFocus}
          onKeyDown={onKeyDown}
          ref={linkRef}
        >
          {prevX ? (
            <motion.div
              aria-hidden="true"
              className={cn(
                "absolute inset-y-0 -left-px w-3 origin-left",
                SURFACE,
              )}
              style={{ transform: leftCap }}
            />
          ) : null}
          {nextX ? (
            <motion.div
              aria-hidden="true"
              className={cn(
                "absolute inset-y-0 -right-px w-3 origin-right",
                SURFACE,
              )}
              style={{ transform: rightCap }}
            />
          ) : null}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-1 rounded-lg transition-colors duration-150",
              reduceMotion && "transition-none",
              highlighted
                ? "bg-primary-subtle"
                : "group-hover/seg:bg-highlight bg-transparent",
            )}
          />
          {icon && (
            <div
              aria-hidden="true"
              className="text-primary z-raised relative size-3.5 shrink-0"
            >
              {icon}
            </div>
          )}
          <Typography
            as="span"
            variant="text"
            color="inherit"
            className="z-raised relative"
          >
            {name}
          </Typography>
          <div
            aria-hidden="true"
            className={cn(
              "bg-primary z-raised absolute bottom-1.5 left-1/2 h-0.5 w-3 -translate-x-1/2 rounded-full transition-transform duration-200 ease-out motion-reduce:transition-none",
              reduceMotion && "transition-none",
              highlighted ? "scale-x-100" : "scale-x-0",
            )}
          />
        </a>
      </Typography>
    </motion.div>
  );
}

/** True once the page has scrolled past `COMPACT_AFTER`, when enabled. */
function useScrolledPast(enabled: boolean) {
  const [past, setPast] = React.useState(false);

  React.useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      setPast(window.scrollY > COMPACT_AFTER);
    };
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return enabled && past;
}

/** Opened by the chevron; folds again after another `COMPACT_AFTER` of scroll. */
function useUserOpen(scrolledPast: boolean) {
  const [openedAt, setOpenedAt] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (openedAt === null || typeof window === "undefined") {
      return;
    }
    const onScroll = () => {
      if (Math.abs(window.scrollY - openedAt) > COMPACT_AFTER) {
        setOpenedAt(null);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openedAt]);

  const isOpen = scrolledPast && openedAt !== null;
  const open = React.useCallback(() => {
    setOpenedAt(typeof window !== "undefined" ? window.scrollY : 0);
  }, []);

  return [isOpen, open] as const;
}

/**
 * Interactive split-segment navigation bar supporting pointer scrubbing,
 * hover micro-splitting, keyboard navigation, optional scroll-triggered compact
 * folding, and reduced-motion behavior.
 */
export function SplitNav({
  items = DEFAULT_NAV_ITEMS,
  defaultPath,
  value: controlledValue,
  onValueChange,
  onSelect,
  compact = false,
  className,
  ariaLabel = "Split Navigation",
}: SplitNavProps) {
  const entries = React.useMemo(() => {
    if (Array.isArray(items)) {
      return items.map(
        (item) => [item.href ?? item.name, item] as [string, SplitNavItem],
      );
    }
    return Object.entries(items);
  }, [items]);

  const paths = React.useMemo(() => entries.map(([path]) => path), [entries]);
  const count = entries.length;

  const initialPath = defaultPath ?? paths[0] ?? "/";
  const [internalPath, setInternalPath] = React.useState<string>(initialPath);
  const activePath =
    controlledValue !== undefined ? controlledValue : internalPath;

  const activeIndex = paths.indexOf(
    findItemPath(paths, activePath) ?? activePath,
  );
  const [previewIndex, setPreviewIndex] = React.useState<number | null>(null);
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null);
  const [keyboardInside, setKeyboardInside] = React.useState(false);
  const [scrubbing, setScrubbing] = React.useState(false);

  const scrolledPast = useScrolledPast(compact);
  const [userOpen, openBar] = useUserOpen(scrolledPast);
  const folded =
    compact &&
    scrolledPast &&
    !userOpen &&
    !keyboardInside &&
    !scrubbing &&
    activeIndex >= 0;

  const highlightIndex = previewIndex ?? activeIndex;
  const reduceMotion = useReducedMotion() ?? false;

  const xs = React.useMemo(
    () => splitOffsets(count, 0, null).map((x) => motionValue(x)),
    [count],
  );
  const fold = useMotionValue(0);
  const chevronX = useMotionValue(0);
  const chevronTransform = useTransform(
    () => `translate3d(${chevronX.get()}px,0,0)`,
  );

  const rowRef = React.useRef<HTMLDivElement>(null);
  const linkRefs = React.useRef<(HTMLAnchorElement | null)[]>([]);
  const layoutRef = React.useRef<BarLayout | null>(null);
  const dragRef = React.useRef<DragState | null>(null);
  const instantRef = React.useRef(true);
  const suppressClickRef = React.useRef(false);
  const suppressTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );

  React.useEffect(() => {
    return () => {
      if (suppressTimerRef.current !== null) {
        clearTimeout(suppressTimerRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    const row = rowRef.current;
    if (!row) {
      return;
    }
    const measure = () => {
      const boxes = linkRefs.current
        .slice(0, count)
        .map((el) => el?.parentElement);
      layoutRef.current = {
        centers: boxes.map((box) =>
          box ? box.offsetLeft + box.offsetWidth / 2 : 0,
        ),
        widths: boxes.map((box) => box?.offsetWidth ?? 0),
        rowWidth: row.offsetWidth,
      };
    };
    measure();
    if (typeof ResizeObserver !== "undefined") {
      const observer = new ResizeObserver(measure);
      observer.observe(row);
      return () => observer.disconnect();
    }
    return undefined;
  }, [count]);

  const animControlsRef = React.useRef<Array<{ stop: () => void }>>([]);

  React.useEffect(() => {
    return () => {
      for (const ctrl of animControlsRef.current) {
        ctrl.stop();
      }
      animControlsRef.current = [];
    };
  }, []);

  const applyTargets = React.useCallback(
    (
      instant: boolean,
      options?: {
        focusOverride?: number;
        hoverOverride?: number | null;
      },
    ) => {
      for (const ctrl of animControlsRef.current) {
        ctrl.stop();
      }
      animControlsRef.current = [];

      const jump = instant || reduceMotion;
      const to = (val: MotionValue<number>, target: number) => {
        if (jump) {
          val.jump(target);
        } else {
          animControlsRef.current.push(animate(val, target, SPRING));
        }
      };

      const layout = layoutRef.current;
      let targets: number[];
      let chevron: number;

      if (folded && layout) {
        const result = foldedOffsets(layout, activeIndex);
        targets = result.xs;
        chevron = result.chevron;
      } else {
        const focus = options?.focusOverride ?? highlightIndex;
        const hover =
          options?.hoverOverride !== undefined
            ? options.hoverOverride
            : hoverIndex;
        targets = splitOffsets(count, focus, hover);
        const anchor = Math.max(0, activeIndex);
        chevron = (layout?.centers[anchor] ?? 0) + (targets[anchor] ?? 0);
      }

      for (const [i, val] of xs.entries()) {
        to(val, targets[i] ?? 0);
      }
      to(chevronX, round2(chevron - CHEVRON_SIZE / 2));
      to(fold, folded ? 1 : 0);
    },
    [
      activeIndex,
      chevronX,
      count,
      fold,
      folded,
      highlightIndex,
      hoverIndex,
      reduceMotion,
      xs,
    ],
  );

  React.useEffect(() => {
    applyTargets(instantRef.current);
    instantRef.current = false;
  }, [applyTargets]);

  const selectIndex = (index: number) => {
    const path = paths[index];
    if (path !== undefined) {
      if (controlledValue === undefined) {
        setInternalPath(path);
      }
      onValueChange?.(path);
      onSelect?.(path);
    }
  };

  const toFocus = (clientX: number, drag: DragState) =>
    clamp(
      indexAt(layoutRef.current?.centers ?? [], clientX - drag.rowLeft),
      0,
      count - 1,
    );

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (event.button !== 0 || folded || target.closest("[data-chevron]")) {
      return;
    }
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      rowLeft: event.currentTarget.getBoundingClientRect().left,
      scrubbing: false,
      focus: highlightIndex,
      samples: [{ x: event.clientX, t: event.timeStamp }],
    };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    if (!drag.scrubbing) {
      if (Math.abs(event.clientX - drag.startX) < DRAG_SLOP) {
        return;
      }
      drag.scrubbing = true;
      try {
        event.currentTarget.setPointerCapture?.(event.pointerId);
      } catch {
        // Ignore unsupported capture errors.
      }
      setScrubbing(true);
      setHoverIndex(null);
    }
    drag.samples.push({ x: event.clientX, t: event.timeStamp });
    if (drag.samples.length > 12) {
      drag.samples.shift();
    }
    drag.focus = toFocus(event.clientX, drag);
    setPreviewIndex(Math.round(drag.focus));
    applyTargets(false, { focusOverride: drag.focus, hoverOverride: null });
  };

  const endDrag = (
    event: React.PointerEvent<HTMLDivElement>,
    commit: boolean,
  ) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) {
      return;
    }
    dragRef.current = null;
    if (!drag.scrubbing) {
      return;
    }
    setScrubbing(false);
    setPreviewIndex(null);
    if (!commit) {
      applyTargets(false);
      return;
    }
    const velocity = releaseVelocity(drag.samples, event.timeStamp);
    const index = Math.round(
      toFocus(event.clientX + velocity * PROJECTION, drag),
    );
    suppressClickRef.current = true;
    if (suppressTimerRef.current !== null) {
      clearTimeout(suppressTimerRef.current);
    }
    suppressTimerRef.current = setTimeout(() => {
      suppressClickRef.current = false;
      suppressTimerRef.current = null;
    }, 0);
    selectIndex(index);
    const link = linkRefs.current[index];
    const href = link?.getAttribute("href");
    if (href && href.startsWith("#")) {
      let id = "";
      try {
        id = decodeURIComponent(href.slice(1));
      } catch {
        id = "";
      }
      const target = id ? document.getElementById(id) : null;
      if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
      if (typeof window !== "undefined" && window.location.hash !== href) {
        window.history.pushState(null, "", href);
      }
    }
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current && event.isTrusted) {
      suppressClickRef.current = false;
      event.preventDefault();
      event.stopPropagation();
    }
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLAnchorElement>) => {
    const move = KEY_MOVES[event.key];
    const from = linkRefs.current.indexOf(
      document.activeElement as HTMLAnchorElement | null,
    );
    if (!move || from < 0) {
      return;
    }
    event.preventDefault();
    const next = clamp(move(from, count), 0, count - 1);
    instantRef.current = true;
    setPreviewIndex(next);
    linkRefs.current[next]?.focus();
  };

  const onLinkFocus = (
    index: number,
    event: React.FocusEvent<HTMLAnchorElement>,
  ) => {
    if (event.currentTarget.matches(":focus-visible")) {
      instantRef.current = true;
      setKeyboardInside(true);
      setPreviewIndex(index);
    }
  };

  const onRowBlur = (event: React.FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      instantRef.current = true;
      setKeyboardInside(false);
      setPreviewIndex(null);
    }
  };

  const onHover = (
    index: number,
    event: React.PointerEvent<HTMLDivElement>,
    entering: boolean,
  ) => {
    if (event.pointerType !== "mouse" || dragRef.current?.scrubbing) {
      return;
    }
    setHoverIndex((current) => {
      if (entering) {
        return index;
      }
      return current === index ? null : current;
    });
  };

  const openFolded = () => {
    openBar();
    linkRefs.current[activeIndex]?.focus({ preventScroll: true });
  };

  return (
    <nav
      data-slot="split-nav"
      data-folded={folded ? "true" : undefined}
      aria-label={ariaLabel}
      className={cn(
        "flex max-w-full justify-center px-4 py-2 select-none",
        className,
      )}
    >
      <div className="border-line bg-inset shadow-float inline-flex max-w-full items-center overflow-x-auto rounded-2xl border px-4 py-1.5">
        <div
          className="relative flex touch-pan-y items-center select-none"
          onBlur={onRowBlur}
          onClickCapture={onClickCapture}
          onPointerCancel={(event) => endDrag(event, false)}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={(event) => endDrag(event, true)}
          ref={rowRef}
        >
          {entries.map(([path, item], index) => (
            <Segment
              current={index === activeIndex}
              fold={fold}
              hidden={folded && index !== activeIndex}
              highlighted={index === highlightIndex}
              href={item.href ?? path}
              icon={item.icon}
              key={`${count}-${path}`}
              linkRef={(el) => {
                linkRefs.current[index] = el;
              }}
              name={item.name}
              nextX={xs[index + 1]}
              onFocus={(event) => onLinkFocus(index, event)}
              onHover={(event, entering) => onHover(index, event, entering)}
              onKeyDown={onKeyDown}
              onSelect={() => selectIndex(index)}
              pinned={index === activeIndex}
              prevX={xs[index - 1]}
              reduceMotion={reduceMotion}
              x={xs[index] ?? fold}
            />
          ))}
          {compact ? (
            <motion.div
              className={cn(
                "absolute top-0 left-0",
                folded ? "z-header" : "z-base pointer-events-none",
              )}
              style={{ transform: chevronTransform, opacity: fold }}
            >
              <Button
                variant="unstyled"
                size="unstyled"
                aria-expanded={!folded}
                aria-hidden={!folded}
                aria-label="Show all links"
                className={cn(
                  "text-popover-foreground-muted hover:text-popover-foreground flex size-9 cursor-pointer items-center justify-center rounded-xl transition-colors duration-150",
                  reduceMotion && "transition-none",
                  SURFACE,
                  FOCUS_RING,
                )}
                data-chevron=""
                onClick={openFolded}
                tabIndex={folded ? 0 : -1}
                type="button"
              >
                <ChevronDown aria-hidden="true" className="size-4" />
              </Button>
            </motion.div>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
