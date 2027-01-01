"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Plus } from "lucide-react";
import {
  type KeyboardEvent as ReactKeyboardEvent,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../button";
import { cn } from "#lib/cn";
import { Input } from "#components/fields/input";
import { Typography } from "#components/primitives/typography";

const MotionButton = motion.create(Button);
const MotionTypography = motion.create(Typography);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const STRIP_FOR = 4000;

export interface SaveCollection {
  id: string;
  name: string;
  count: number;
  swatch: string;
}

export interface SaveButtonProps {
  collections?: SaveCollection[] | undefined;
  defaultCollection?: string | undefined;
  defaultSaved?: boolean | undefined;
  label?: string | undefined;
  savedLabel?: string | undefined;
  onSave?: ((collectionId: string) => void) | undefined;
  onMove?: ((collectionId: string) => void) | undefined;
  onRemove?: (() => void) | undefined;
  className?: string | undefined;
}

const DEFAULT_COLLECTIONS: SaveCollection[] = [
  { id: "favorites", name: "Favorites", count: 18, swatch: "bg-primary" },
  { id: "projects", name: "Services", count: 42, swatch: "bg-secondary" },
  { id: "reading", name: "Reading List", count: 7, swatch: "bg-emerald" },
  { id: "archive", name: "Architecture", count: 9, swatch: "bg-violet" },
];

const SWATCHES = [
  "bg-rose",
  "bg-amber",
  "bg-teal",
  "bg-violet",
  "bg-secondary",
  "bg-emerald",
];

type View = "closed" | "saved" | "picking" | "removed";

const findPanel = (root: HTMLElement | null) =>
  root?.querySelector("[data-save-panel]") ?? null;

const focusInPanel = (root: HTMLElement | null) =>
  Boolean(findPanel(root)?.contains(document.activeElement));

const returnFocus = (root: HTMLElement | null, button: HTMLElement | null) => {
  if (focusInPanel(root)) {
    button?.focus();
  }
};

function Ribbon({
  saved,
  reduceMotion,
}: {
  saved: boolean;
  reduceMotion: boolean;
}) {
  const clip = useId();
  let ribbonTransition: object = { duration: 0.18, ease: EASE_OUT };
  if (reduceMotion) {
    ribbonTransition = { duration: 0 };
  } else if (saved) {
    ribbonTransition = { type: "spring", stiffness: 520, damping: 24 };
  }
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0 overflow-visible"
      fill="none"
      viewBox="0 0 16 16"
    >
      <defs>
        <clipPath id={clip}>
          <path d="M3.5 2.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v11.2l-4.5-3-4.5 3z" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <motion.rect
          animate={{ y: saved ? 0 : -16 }}
          className="fill-current"
          height="16"
          initial={false}
          transition={ribbonTransition}
          width="16"
          x="0"
          y="0"
        />
      </g>
      <path
        className="stroke-current"
        d="M3.5 2.5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v11.2l-4.5-3-4.5 3z"
        strokeLinejoin="round"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Bookmark toggle widget with animated ribbon ink and an inline collection
 * picker popover supporting creation of new collections.
 */
export function SaveButton({
  collections: initialCollections = DEFAULT_COLLECTIONS,
  defaultCollection,
  defaultSaved = false,
  label = "Save",
  savedLabel = "Saved",
  onSave,
  onMove,
  onRemove,
  className,
}: SaveButtonProps) {
  const [collections, setCollections] = useState(initialCollections);
  const [savedTo, setSavedTo] = useState<string | null>(
    defaultSaved
      ? (defaultCollection ?? initialCollections[0]?.id ?? null)
      : null,
  );
  const [lastUsed, setLastUsed] = useState(
    defaultCollection ?? initialCollections[0]?.id ?? "",
  );
  const [view, setView] = useState<View>("closed");
  const [draft, setDraft] = useState("");
  const [moved, setMoved] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hoverRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const contentRef = useRef<HTMLDivElement>(null);
  const isOpen = view !== "closed";
  const [contentHeight, setContentHeight] = useState<number>();

  useLayoutEffect(() => {
    const content = contentRef.current;
    if (!(isOpen && content)) {
      setContentHeight(undefined);
      return;
    }
    setContentHeight(content.offsetHeight);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() =>
      setContentHeight(content.offsetHeight),
    );
    observer.observe(content);
    return () => observer.disconnect();
  }, [isOpen]);

  const saved = savedTo !== null;
  const current = collections.find((c) => c.id === savedTo);

  const clearScheduled = () => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const schedule = (ms = STRIP_FOR) => {
    clearScheduled();
    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (!(hoverRef.current || focusInPanel(rootRef.current))) {
        setView((v) => (v === "picking" ? v : "closed"));
      }
    }, ms);
  };

  useEffect(() => () => clearScheduled(), []);

  useEffect(() => {
    if (view === "closed") return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setView("closed");
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        returnFocus(rootRef.current, buttonRef.current);
        setView("closed");
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [view]);

  useEffect(() => {
    if (view === "picking") {
      findPanel(rootRef.current)
        ?.querySelector<HTMLButtonElement>('[aria-current="true"]')
        ?.focus();
    }
  }, [view]);

  const toggle = () => {
    if (saved) {
      setSavedTo(null);
      setView("removed");
      onRemove?.();
      schedule(1600);
      return;
    }
    setSavedTo(lastUsed);
    setMoved(false);
    setView("saved");
    onSave?.(lastUsed);
    schedule();
  };

  const moveTo = (id: string) => {
    returnFocus(rootRef.current, buttonRef.current);
    setSavedTo(id);
    setLastUsed(id);
    setMoved(id !== savedTo);
    setView("saved");
    if (id !== savedTo) {
      onMove?.(id);
    }
    schedule();
  };

  const create = () => {
    const name = draft.trim();
    if (!name) return;
    const id = `${name.toLowerCase().replace(/\s+/g, "-")}-${collections.length}`;
    const swatch =
      SWATCHES[collections.length % SWATCHES.length] ?? "bg-primary";
    setCollections((list) => [...list, { id, name, count: 0, swatch }]);
    setDraft("");
    moveTo(id);
  };

  const countFor = (collection: SaveCollection) =>
    collection.count + (savedTo === collection.id ? 1 : 0);

  const swap = reduceMotion
    ? { duration: 0 }
    : { duration: 0.2, ease: EASE_OUT };

  return (
    <div
      data-slot="save-button"
      data-saved={saved ? "true" : undefined}
      className={cn(
        "relative inline-flex flex-col items-center font-sans select-none",
        className,
      )}
      onPointerEnter={() => {
        hoverRef.current = true;
      }}
      onPointerLeave={() => {
        hoverRef.current = false;
        if (view === "saved" || view === "removed") {
          schedule(1800);
        }
      }}
      ref={rootRef}
    >
      <div className="relative inline-flex items-center">
        <Button
          type="button"
          variant="unstyled"
          size="unstyled"
          aria-pressed={saved}
          className={cn(
            "focus-visible:ring-halo inline-flex h-9 cursor-pointer items-center gap-2 rounded-full border pr-4 pl-3.5 text-xs font-medium transition-colors duration-150 ease-out outline-none focus-visible:ring-2",
            saved
              ? "border-primary bg-primary text-primary-foreground hover:bg-primary-emphasis"
              : "border-line bg-card text-card-foreground hover:bg-highlight",
          )}
          onClick={toggle}
          ref={buttonRef}
        >
          <Ribbon reduceMotion={reduceMotion} saved={saved} />
          <div className="relative inline-flex overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <MotionTypography
                as="span"
                variant="unstyled"
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: saved ? -14 : 14, opacity: 0 }}
                initial={
                  reduceMotion
                    ? { y: 0, opacity: 1 }
                    : { y: saved ? 14 : -14, opacity: 0 }
                }
                key={saved ? "saved" : "save"}
                transition={swap}
              >
                {saved ? savedLabel : label}
              </MotionTypography>
            </AnimatePresence>
          </div>
        </Button>

        <AnimatePresence>
          {view !== "closed" && (
            <motion.div
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="z-popover border-line bg-popover text-popover-foreground absolute top-full left-1/2 mt-2 w-72 origin-top -translate-x-1/2 overflow-hidden rounded-xl border"
              data-save-panel
              exit={{
                opacity: 0,
                y: -4,
                scale: 0.98,
                transition: { duration: reduceMotion ? 0 : 0.12 },
              }}
              initial={
                reduceMotion
                  ? { opacity: 1, y: 0, scale: 1 }
                  : { opacity: 0, y: -6, scale: 0.97 }
              }
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.2, ease: EASE_OUT }
              }
            >
              <motion.div
                animate={{ height: contentHeight ?? "auto" }}
                initial={false}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : { duration: 0.26, ease: EASE_OUT }
                }
              >
                <div ref={contentRef}>
                  {view === "picking" ? (
                    <Picker
                      collections={collections}
                      countFor={countFor}
                      create={create}
                      draft={draft}
                      moveTo={moveTo}
                      savedTo={savedTo}
                      setDraft={setDraft}
                    />
                  ) : (
                    <div
                      aria-live="polite"
                      className="flex h-11 items-center gap-2.5 pr-2 pl-3 text-xs"
                    >
                      {view === "removed" || !current ? (
                        <Typography as="span" color="muted">
                          Removed from saved
                        </Typography>
                      ) : (
                        <>
                          <div
                            aria-hidden="true"
                            className={cn(
                              "size-4 shrink-0 rounded-sm",
                              current.swatch,
                            )}
                          />
                          <div className="text-foreground-muted flex min-w-0 flex-1 items-center gap-1 truncate">
                            <Typography as="span" color="inherit">
                              {moved ? "Moved to" : "Saved to"}
                            </Typography>
                            <div className="relative inline-flex">
                              <AnimatePresence initial={false} mode="popLayout">
                                <MotionTypography
                                  as="span"
                                  variant="unstyled"
                                  animate={{ y: 0, opacity: 1 }}
                                  className="text-foreground font-medium"
                                  exit={{ y: -10, opacity: 0 }}
                                  initial={
                                    reduceMotion
                                      ? { y: 0, opacity: 1 }
                                      : { y: 10, opacity: 0 }
                                  }
                                  key={current.id}
                                  transition={swap}
                                >
                                  {current.name}
                                </MotionTypography>
                              </AnimatePresence>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="unstyled"
                            size="unstyled"
                            className="text-foreground hover:bg-highlight h-7 shrink-0 cursor-pointer rounded-full px-2.5 text-xs font-medium transition-colors"
                            onClick={() => {
                              clearScheduled();
                              setView("picking");
                            }}
                          >
                            Change
                          </Button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none w-full shrink-0"
        initial={false}
        animate={{
          height: isOpen && contentHeight ? contentHeight + 12 : 0,
        }}
        transition={
          reduceMotion ? { duration: 0 } : { duration: 0.26, ease: EASE_OUT }
        }
      />
    </div>
  );
}

function Picker({
  collections,
  savedTo,
  countFor,
  moveTo,
  draft,
  setDraft,
  create,
}: {
  collections: SaveCollection[];
  savedTo: string | null;
  countFor: (collection: SaveCollection) => number;
  moveTo: (id: string) => void;
  draft: string;
  setDraft: (value: string) => void;
  create: () => void;
}) {
  const handleInputKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      create();
    }
  };

  return (
    <div className="p-1.5 font-sans">
      <Typography
        variant="fineprint"
        color="subtle"
        className="px-2 pt-1.5 pb-1"
      >
        Save to
      </Typography>
      <ul className="max-h-52 overflow-y-auto">
        {collections.map((collection) => {
          const active = collection.id === savedTo;
          return (
            <li key={collection.id}>
              <Button
                type="button"
                variant="unstyled"
                size="unstyled"
                aria-current={active ? "true" : undefined}
                className="hover:bg-highlight focus-visible:bg-highlight flex h-10 w-full cursor-pointer items-center justify-start gap-2.5 rounded-lg px-2 text-left text-xs transition-colors outline-none"
                onClick={() => moveTo(collection.id)}
              >
                <div
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 rounded-sm",
                    collection.swatch,
                  )}
                />
                <div className="min-w-0 flex-1">
                  <Typography
                    as="span"
                    color="base"
                    className="block truncate font-medium"
                  >
                    {collection.name}
                  </Typography>
                  <Typography
                    as="span"
                    color="subtle"
                    className="text-fineprint block tabular-nums"
                  >
                    {countFor(collection)} saved
                  </Typography>
                </div>
                {active && (
                  <Check
                    aria-hidden="true"
                    className="text-primary size-3.5 shrink-0"
                    strokeWidth={2.5}
                  />
                )}
              </Button>
            </li>
          );
        })}
      </ul>
      <div className="border-line mt-1 flex h-10 items-center gap-2 rounded-lg border-t px-2 pt-1">
        <div
          aria-hidden="true"
          className="border-line text-foreground-muted flex size-5 shrink-0 items-center justify-center rounded-sm border border-dashed"
        >
          <Plus aria-hidden="true" className="size-3" />
        </div>
        <Input
          aria-label="New collection"
          variant="flush"
          className="text-foreground placeholder:text-foreground-subtle h-auto min-w-0 flex-1 border-0 bg-transparent p-0 text-xs outline-none"
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleInputKeyDown}
          placeholder="New collection"
          value={draft}
        />
        <AnimatePresence initial={false}>
          {draft.trim() && (
            <MotionButton
              type="button"
              variant="unstyled"
              size="unstyled"
              onClick={create}
              animate={{ opacity: 1, x: 0 }}
              className="bg-primary text-fineprint text-primary-foreground inline-flex h-6 shrink-0 cursor-pointer items-center justify-center rounded-full px-2 font-medium"
              exit={{ opacity: 0, x: 4 }}
              initial={{ opacity: 0, x: 4 }}
              transition={{ duration: 0.14, ease: EASE_OUT }}
            >
              Create
            </MotionButton>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
