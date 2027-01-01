"use client";

import {
  AnimatePresence,
  LayoutGroup,
  motion,
  MotionConfig,
  type Transition,
  useReducedMotion,
} from "motion/react";
import {
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import { Kbd, Typography } from "#components/primitives/typography";
import { Button } from "../button";
import { cn } from "#lib/cn";
import { Label } from "#components/fields/label";
import { Textarea } from "#components/fields/textarea";

const MotionButton = motion.create(Button);
const MotionTypography = motion.create(Typography);

export interface MorphPopoverProps {
  /** The button's label, which slides up to become the panel's title. */
  label?: string | undefined;
  icon?: ReactNode | undefined;
  placeholder?: string | undefined;
  /** Shown in the small pill after sending. */
  sentLabel?: string | undefined;
  /** Called with the text. A promise keeps the panel in its sending state. */
  onSubmit?: ((value: string) => void | Promise<void>) | undefined;
  /** Which edge the panel grows from. */
  align?: "start" | "end" | undefined;
  /** Panel width in px. */
  width?: number | undefined;
  className?: string | undefined;
}

type Phase = "idle" | "open" | "sending" | "sent";

const MORPH: Transition = { type: "spring", duration: 0.42, bounce: 0.14 };
const FADE: Transition = { duration: 0.2, ease: [0.23, 1, 0.32, 1] };
const SENT_FOR = 1600;
const BUTTON_HEIGHT = 36;
const APPLE_PLATFORM = /Mac|iPhone|iPad/;
const EMPTY_SUBSCRIBE = () => () => {};
const getShortcutSnapshot = () =>
  typeof navigator !== "undefined" && APPLE_PLATFORM.test(navigator.platform)
    ? "⌘"
    : "Ctrl";
const getServerShortcutSnapshot = () => "Ctrl";

function ChatIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path
        d="M2.75 4.25a1.5 1.5 0 0 1 1.5-1.5h7.5a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H7l-2.75 2.5v-2.5a1.5 1.5 0 0 1-1.5-1.5v-5Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>
  );
}

function InlineSpinner() {
  return (
    <svg
      aria-hidden="true"
      className="size-3.5 shrink-0 animate-spin motion-reduce:animate-none"
      fill="none"
      viewBox="0 0 16 16"
    >
      <circle
        cx="8"
        cy="8"
        r="6"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2"
      />
      <path
        d="M14 8a6 6 0 0 0-6-6"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}

/**
 * Trigger button widget that morphs seamlessly into an inline feedback form
 * popover and confirmation pill.
 */
export function MorphPopover({
  label = "Feedback",
  icon = <ChatIcon />,
  placeholder = "What would make this better?",
  sentLabel = "Thanks!",
  onSubmit,
  align = "start",
  width = 340,
  className,
}: MorphPopoverProps) {
  const id = useId();
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<Phase>("idle");
  const [value, setValue] = useState("");
  const shortcut = useSyncExternalStore(
    EMPTY_SUBSCRIBE,
    getShortcutSnapshot,
    getServerShortcutSnapshot,
  );
  const [size, setSize] = useState<{ idle: number; sent: number } | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const idleSizer = useRef<HTMLDivElement>(null);
  const sentSizer = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);
  const mountedRef = useRef(true);
  const expanded = phase === "open" || phase === "sending";

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  useLayoutEffect(() => {
    const measure = () =>
      setSize({
        idle: idleSizer.current?.offsetWidth ?? 120,
        sent: sentSizer.current?.offsetWidth ?? 100,
      });
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    if (idleSizer.current) observer.observe(idleSizer.current);
    if (sentSizer.current) observer.observe(sentSizer.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (phase === "open") {
      textareaRef.current?.focus({ preventScroll: true });
      wasOpen.current = true;
    } else if (phase === "idle" && wasOpen.current) {
      wasOpen.current = false;
      rootRef.current
        ?.querySelector<HTMLButtonElement>("button[aria-haspopup]")
        ?.focus({ preventScroll: true });
    }
  }, [phase]);

  useEffect(() => {
    if (phase !== "sent") return;
    const timer = window.setTimeout(() => setPhase("idle"), SENT_FOR);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "open") return;
    const close = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setPhase("idle");
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [phase]);

  const submit = useCallback(async () => {
    const text = value.trim();
    if (!text || phase !== "open") return;
    setPhase("sending");
    try {
      await onSubmit?.(text);
      if (!mountedRef.current) return;
      setValue("");
      setPhase("sent");
    } catch {
      if (!mountedRef.current) return;
      setPhase("open");
    }
  }, [onSubmit, phase, value]);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === "Escape" && phase === "open") {
        event.stopPropagation();
        setPhase("idle");
      }
      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        void submit();
      }
    },
    [phase, submit],
  );

  let target: { width: number | string; height: number | string };
  if (expanded) {
    target = { width, height: "auto" };
  } else if (phase === "sent") {
    target = { width: size?.sent ?? "auto", height: BUTTON_HEIGHT };
  } else {
    target = { width: size?.idle ?? "auto", height: BUTTON_HEIGHT };
  }

  const morphTransition: Transition = reduceMotion ? { duration: 0 } : MORPH;
  const fadeTransition: Transition = reduceMotion ? { duration: 0 } : FADE;

  return (
    <MotionConfig reducedMotion="user">
      <LayoutGroup id={id}>
        <div
          data-slot="morph-popover"
          data-phase={phase}
          className={cn(
            "relative inline-block align-top font-sans select-none",
            className,
          )}
          ref={rootRef}
          style={{ height: BUTTON_HEIGHT }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none invisible absolute flex items-center gap-2 px-3.5 text-xs font-medium whitespace-nowrap"
            ref={idleSizer}
          >
            <div className="size-4" />
            {label}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none invisible absolute flex items-center gap-2 px-3.5 text-xs font-medium whitespace-nowrap"
            ref={sentSizer}
          >
            <div className="size-4" />
            {sentLabel}
          </div>

          <div
            aria-hidden="true"
            className="invisible block"
            style={{ width: size?.idle ?? 120 }}
          />

          <motion.div
            animate={{
              ...target,
              borderRadius: expanded ? 16 : BUTTON_HEIGHT / 2,
            }}
            className={cn(
              "z-popover border-line bg-popover text-popover-foreground absolute top-0 overflow-hidden border",
              align === "start" ? "left-0" : "right-0",
              phase === "idle" && "focus-within:ring-halo focus-within:ring-2",
            )}
            initial={false}
            onKeyDown={handleKeyDown}
            transition={morphTransition}
          >
            <AnimatePresence initial={false} mode="popLayout">
              {phase === "idle" ? (
                <MotionButton
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  animate={{ opacity: 1 }}
                  aria-expanded={false}
                  aria-haspopup="dialog"
                  className="hover:bg-highlight active:bg-highlight flex cursor-pointer items-center gap-2 border-0 px-3.5 text-xs font-medium whitespace-nowrap shadow-none transition-colors duration-150 outline-none"
                  style={{ height: BUTTON_HEIGHT - 2 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  initial={{ opacity: 0 }}
                  key="idle"
                  onClick={() => setPhase("open")}
                  transition={fadeTransition}
                >
                  <motion.div className="text-foreground-muted" layoutId="icon">
                    {icon}
                  </motion.div>
                  <MotionTypography
                    as="span"
                    variant="unstyled"
                    layoutId="label"
                  >
                    {label}
                  </MotionTypography>
                </MotionButton>
              ) : null}

              {expanded ? (
                <motion.div
                  animate={{ opacity: 1 }}
                  aria-label={label}
                  className="flex flex-col"
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  initial={{ opacity: 0 }}
                  key="open"
                  role="dialog"
                  style={{ width: width - 2 }}
                  transition={fadeTransition}
                >
                  <div className="flex items-center gap-2 px-3.5 pt-2.5 text-xs font-medium">
                    <motion.div
                      className="text-foreground-muted"
                      layoutId="icon"
                    >
                      {icon}
                    </motion.div>
                    <MotionTypography
                      as="span"
                      variant="unstyled"
                      layoutId="label"
                    >
                      {label}
                    </MotionTypography>
                  </div>
                  <motion.div
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    className="flex flex-col"
                    initial={
                      reduceMotion
                        ? { opacity: 1, y: 0, filter: "blur(0px)" }
                        : { opacity: 0, y: 4, filter: "blur(4px)" }
                    }
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { ...fadeTransition, delay: 0.08 }
                    }
                  >
                    <Label className="sr-only" htmlFor={`${id}-text`}>
                      {placeholder}
                    </Label>
                    <Textarea
                      variant="unstyled"
                      resize="none"
                      className="text-popover-foreground placeholder:text-popover-foreground-muted h-24 w-full resize-none border-0 bg-transparent px-3.5 pt-2 text-xs leading-relaxed shadow-none outline-none focus-visible:border-0 focus-visible:ring-0 disabled:opacity-60"
                      disabled={phase === "sending"}
                      id={`${id}-text`}
                      onChange={(event) => setValue(event.target.value)}
                      placeholder={placeholder}
                      ref={textareaRef}
                      value={value}
                    />
                    <div className="border-line bg-inset flex items-center justify-between gap-3 border-t px-3 py-2">
                      <div className="text-fineprint text-foreground-subtle flex items-center gap-1">
                        <Kbd className="border-line bg-card text-fineprint text-card-foreground-muted rounded border px-1 font-mono">
                          {shortcut}
                        </Kbd>
                        <Kbd className="border-line bg-card text-fineprint text-card-foreground-muted rounded border px-1 font-mono">
                          ↵
                        </Kbd>
                        <Typography as="span" color="inherit" className="ml-1">
                          to send
                        </Typography>
                      </div>
                      <Button
                        type="button"
                        variant="unstyled"
                        size="unstyled"
                        onClick={() => {
                          void submit();
                        }}
                        className="bg-primary text-primary-foreground hover:bg-primary-emphasis disabled:bg-primary disabled:text-primary-foreground flex h-7 cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:border-0 disabled:opacity-50 disabled:shadow-none"
                        disabled={!value.trim() || phase === "sending"}
                      >
                        {phase === "sending" ? <InlineSpinner /> : null}
                        {phase === "sending" ? "Sending" : "Send"}
                      </Button>
                    </div>
                  </motion.div>
                </motion.div>
              ) : null}

              {phase === "sent" ? (
                <motion.div
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  className="text-success-ink flex items-center gap-2 px-3.5 text-xs font-medium whitespace-nowrap"
                  style={{ height: BUTTON_HEIGHT - 2 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  initial={
                    reduceMotion
                      ? { opacity: 1, filter: "blur(0px)" }
                      : { opacity: 0, filter: "blur(4px)" }
                  }
                  key="sent"
                  role="status"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { ...fadeTransition, delay: 0.1 }
                  }
                >
                  <svg
                    aria-hidden="true"
                    className="text-success size-4"
                    fill="none"
                    viewBox="0 0 16 16"
                  >
                    <circle
                      cx="8"
                      cy="8"
                      fill="currentColor"
                      opacity="0.15"
                      r="8"
                    />
                    <motion.path
                      animate={{ pathLength: 1 }}
                      d="M4.75 8.25 7 10.5l4.25-4.75"
                      initial={
                        reduceMotion ? { pathLength: 1 } : { pathLength: 0 }
                      }
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.75"
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.3,
                              ease: [0.23, 1, 0.32, 1],
                              delay: 0.2,
                            }
                      }
                    />
                  </svg>
                  {sentLabel}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </motion.div>
        </div>
      </LayoutGroup>
    </MotionConfig>
  );
}
