"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface MorphicNavItem {
  name: string;
  href?: string | undefined;
  icon?: React.ReactNode | undefined;
}

export interface MorphicNavProps {
  /** Links keyed by their href/path, or an array of item objects. */
  items?: Record<string, MorphicNavItem> | MorphicNavItem[] | undefined;
  /** Initially active path/hash. Defaults to the first item's key. */
  defaultPath?: string | undefined;
  /** Controlled active path/hash. */
  value?: string | undefined;
  /** Controlled active change callback. */
  onValueChange?: ((path: string) => void) | undefined;
  /** Selection callback invoked alongside `onValueChange`. */
  onSelect?: ((path: string) => void) | undefined;
  /** After 80px of page scroll, fold the bar down to an active pill indicator. */
  compact?: boolean | undefined;
  className?: string | undefined;
  ariaLabel?: string | undefined;
}

const DEFAULT_MORPHIC_ITEMS: Record<string, MorphicNavItem> = {
  "#home": { name: "Home" },
  "#platform": { name: "Platform" },
  "#solutions": { name: "Solutions" },
  "#resources": { name: "Resources" },
  "#pricing": { name: "Pricing" },
};

const COMPACT_AFTER = 80;

const KEY_MOVES: Readonly<
  Record<string, (index: number, count: number) => number>
> = {
  ArrowLeft: (i) => i - 1,
  ArrowRight: (i) => i + 1,
  Home: () => 0,
  End: (_, n) => n - 1,
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Interactive floating pill navigation widget with a spring-morphing active
 * indicator, optional scroll-triggered compact state, keyboard navigation, and
 * reduced-motion support.
 */
export function MorphicNav({
  items = DEFAULT_MORPHIC_ITEMS,
  defaultPath,
  value: controlledValue,
  onValueChange,
  onSelect,
  compact = true,
  className,
  ariaLabel = "Morphic Navigation",
}: MorphicNavProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const instanceId = React.useId();
  const pillLayoutId = `morphic-nav-active-pill-${instanceId}`;
  const buttonRefs = React.useRef<(HTMLButtonElement | null)[]>([]);

  const entries = React.useMemo(() => {
    if (Array.isArray(items)) {
      return items.map(
        (item) => [item.href ?? item.name, item] as [string, MorphicNavItem],
      );
    }
    return Object.entries(items);
  }, [items]);

  const paths = React.useMemo(() => entries.map(([path]) => path), [entries]);
  const initial = defaultPath ?? paths[0] ?? "#home";
  const [internalPath, setInternalPath] = React.useState<string>(initial);
  const activePath =
    controlledValue !== undefined ? controlledValue : internalPath;

  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  React.useEffect(() => {
    if (typeof window === "undefined" || !compact) return;

    const handleScroll = () => {
      setIsScrolled(window.scrollY > COMPACT_AFTER);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [compact]);

  const isCollapsed = compact && isScrolled && !isHovered;
  const activeItem = entries.find(([path]) => path === activePath)?.[1];

  const handleSelect = (path: string) => {
    if (controlledValue === undefined) {
      setInternalPath(path);
    }
    onValueChange?.(path);
    onSelect?.(path);
  };

  const handleNavKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (isCollapsed) return;
    const move = KEY_MOVES[event.key];
    if (!move || entries.length === 0) return;

    const currentIndex = buttonRefs.current.indexOf(
      document.activeElement as HTMLButtonElement | null,
    );
    if (currentIndex < 0) return;

    event.preventDefault();
    const nextIndex = clamp(
      move(currentIndex, entries.length),
      0,
      entries.length - 1,
    );
    buttonRefs.current[nextIndex]?.focus();
  };

  const fadeTransition = reduceMotion ? { duration: 0 } : { duration: 0.18 };
  const motionExitProps = reduceMotion
    ? {}
    : { exit: { opacity: 0, scale: 0.95 } };
  const pillTransition = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 380, damping: 30 };

  return (
    <header
      data-slot="morphic-nav"
      data-collapsed={isCollapsed ? "true" : undefined}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={cn(
        "z-header relative flex max-w-full items-center justify-center transition-all duration-300 select-none",
        reduceMotion && "transition-none",
        className,
      )}
    >
      <nav
        aria-label={ariaLabel}
        className={cn(
          "bg-popover border-line text-popover-foreground shadow-float flex max-w-full items-center gap-1 overflow-x-auto rounded-full border p-1.5",
          reduceMotion ? "transition-none" : "transition-all duration-300",
        )}
      >
        <AnimatePresence mode="wait">
          {isCollapsed ? (
            <motion.div
              key="compact-indicator"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              {...motionExitProps}
              transition={fadeTransition}
            >
              <Button
                variant="unstyled"
                size="unstyled"
                type="button"
                aria-expanded={false}
                aria-label={`Expand navigation (${activeItem?.name ?? "Menu"})`}
                onClick={() => setIsHovered(true)}
                className="text-popover-foreground focus-visible:ring-halo flex cursor-pointer items-center gap-2 rounded-full px-3 py-1 font-sans text-xs font-medium outline-none focus-visible:ring-2"
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "bg-primary size-2 rounded-full",
                    !reduceMotion && "animate-pulse",
                  )}
                />
                <Typography as="span" variant="text" color="inherit">
                  {activeItem?.name ?? "Menu"}
                </Typography>
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="expanded-links"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              {...motionExitProps}
              transition={fadeTransition}
              className="flex items-center gap-1"
            >
              {entries.map(([path, item], index) => {
                const isActive = activePath === path;

                return (
                  <Button
                    key={path}
                    ref={(el) => {
                      buttonRefs.current[index] = el;
                    }}
                    variant="unstyled"
                    size="unstyled"
                    type="button"
                    onClick={() => handleSelect(path)}
                    onKeyDown={handleNavKeyDown}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "focus-visible:ring-halo relative isolate flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-sans text-xs font-medium whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-2",
                      reduceMotion && "transition-none",
                      isActive
                        ? "text-primary-foreground font-semibold"
                        : "text-popover-foreground-muted hover:text-popover-foreground",
                    )}
                  >
                    {isActive && (
                      <motion.div
                        aria-hidden="true"
                        layoutId={pillLayoutId}
                        className="bg-primary z-base absolute inset-0 rounded-full"
                        transition={pillTransition}
                      />
                    )}
                    <div className="z-raised relative inline-flex items-center gap-1.5">
                      {item.icon && (
                        <div aria-hidden="true" className="size-3.5 shrink-0">
                          {item.icon}
                        </div>
                      )}
                      <Typography as="span" variant="text" color="inherit">
                        {item.name}
                      </Typography>
                    </div>
                  </Button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
