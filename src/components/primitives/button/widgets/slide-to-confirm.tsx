"use client";

import {
  animate,
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowRight, Check } from "lucide-react";
import {
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { Button } from "../button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const MotionButton = motion.create(Button);
const MotionTypography = motion.create(Typography);

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;
const HEIGHT = 52;
const INSET = 4;
const THUMB = HEIGHT - INSET * 2;
const COMMIT_AT = 0.9;
const FLICK_SPEED = 900;
const FLICK_FROM = 0.45;
const OVERDRAG = 8;
const TAP_SLOP = 4;

type Phase = "idle" | "dragging" | "confirming" | "done";

export interface SlideToConfirmProps {
  /** What sliding does, e.g. "Slide to confirm order". */
  label?: string | undefined;
  /** Read out while `onConfirm` runs. */
  confirmingLabel?: string | undefined;
  /** Shown once complete, e.g. "Confirmed". */
  doneLabel?: string | undefined;
  /**
   * Async action executed on commit. A rejected promise returns the thumb
   * back to the start.
   */
  onConfirm?: (() => unknown) | undefined;
  /** Milliseconds before resetting after completion. Pass `null` to stay done. */
  resetAfter?: number | null | undefined;
  disabled?: boolean | undefined;
  className?: string | undefined;
}

function band(raw: number, max: number) {
  if (raw > max) {
    return max + OVERDRAG * (1 - Math.exp(-(raw - max) / 40));
  }
  if (raw < 0) {
    return -OVERDRAG * (1 - Math.exp(raw / 40));
  }
  return raw;
}

/**
 * Drag-to-commit confirmation track with velocity flick detection, async
 * pending feedback, and keyboard confirmation support.
 */
export function SlideToConfirm({
  label = "Slide to confirm action",
  confirmingLabel = "Confirming",
  doneLabel = "Confirmed",
  onConfirm,
  resetAfter = 2600,
  disabled = false,
  className,
}: SlideToConfirmProps) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [armed, setArmed] = useState(false);
  const reduceMotion = useReducedMotion() ?? false;

  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ pointer: 0, from: 0, moved: false });
  const runRef = useRef(0);
  const phaseRef = useRef<Phase>("idle");
  const timersRef = useRef<Set<ReturnType<typeof setTimeout>>>(new Set());
  const confirmRef = useRef(onConfirm);
  const resetAfterRef = useRef(resetAfter);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    confirmRef.current = onConfirm;
  }, [onConfirm]);

  useEffect(() => {
    resetAfterRef.current = resetAfter;
  }, [resetAfter]);

  const wait = useCallback(
    (ms: number) =>
      new Promise<void>((resolve) => {
        const timer = setTimeout(() => {
          timersRef.current.delete(timer);
          resolve();
        }, ms);
        timersRef.current.add(timer);
      }),
    [],
  );

  const x = useMotionValue(0);
  const width = useMotionValue(0);
  const cover = useMotionValue(0);

  const max = () => Math.max(0, width.get() - THUMB - INSET * 2);

  const fillClip = useTransform(
    [x, width, cover],
    ([value = 0, total = 0, covered = 0]: number[]) =>
      `inset(0px ${(1 - covered) * Math.max(0, total - value - INSET - THUMB / 2)}px 0px 0px round ${HEIGHT}px)`,
  );

  const fillOpacity = useTransform(x, (value) => Math.min(1, value / 20));
  const labelOpacity = useTransform(
    [x, width],
    ([value = 0, total = 0]: number[]) => {
      const progress = value / Math.max(1, total - THUMB - INSET * 2);
      return Math.max(0, 1 - progress * 0.55);
    },
  );

  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    width.set(track.offsetWidth);
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      const before = width.get();
      width.set(track.offsetWidth);
      if (before > 0 && x.get() >= before - THUMB - INSET * 2) {
        x.set(track.offsetWidth - THUMB - INSET * 2);
      }
    });
    observer.observe(track);
    return () => observer.disconnect();
  }, [width, x]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      runRef.current += 1;
      for (const timer of timers) {
        clearTimeout(timer);
      }
      timers.clear();
    };
  }, []);

  const spring = (velocity = 0) =>
    reduceMotion
      ? { duration: 0, ease: EASE_OUT }
      : { type: "spring" as const, stiffness: 520, damping: 42, velocity };

  const settleBack = (velocity = 0) => {
    setArmed(false);
    setPhase("idle");
    animate(cover, 0, { duration: reduceMotion ? 0 : 0.3, ease: EASE_OUT });
    animate(x, 0, spring(velocity));
  };

  const rewind = () => {
    setArmed(false);
    setPhase("idle");
    const duration = reduceMotion ? 0 : 0.6;
    animate(cover, 0, { duration: duration * 0.6, ease: EASE_OUT });
    animate(x, 0, { duration, ease: EASE_IN_OUT });
  };

  const commit = async (velocity: number, glide = false) => {
    const run = ++runRef.current;
    const alive = () => runRef.current === run;
    setPhase("confirming");
    setArmed(true);

    const landing = animate(
      x,
      max(),
      glide && !reduceMotion
        ? { duration: 0.42, ease: EASE_IN_OUT }
        : spring(velocity),
    );
    const flooding = animate(cover, 1, {
      duration: reduceMotion ? 0 : 0.36,
      ease: EASE_OUT,
    });

    try {
      const actionPromise = confirmRef.current
        ? Promise.resolve(confirmRef.current())
        : wait(1200);
      await Promise.all([actionPromise, wait(800), landing, flooding]);
    } catch {
      if (alive()) {
        settleBack();
      }
      return;
    }
    if (!alive()) return;
    setPhase("done");
    const delay = resetAfterRef.current;
    if (delay === null) return;
    await wait(delay);
    if (alive()) {
      rewind();
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled || phase !== "idle" || event.button !== 0) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    x.stop();
    dragRef.current = { pointer: event.clientX, from: x.get(), moved: false };
    setPhase("dragging");
  };

  const onPointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (disabled || phase !== "dragging") return;
    const drag = dragRef.current;
    const delta = event.clientX - drag.pointer;
    if (Math.abs(delta) > TAP_SLOP) {
      drag.moved = true;
    }
    const raw = drag.from + delta;
    x.set(band(raw, max()));
    const isArmed = raw >= max() * COMMIT_AT;
    if (isArmed !== armed) {
      setArmed(isArmed);
    }
  };

  useEffect(() => {
    if (!disabled || phaseRef.current !== "dragging") return;
    const raf = requestAnimationFrame(() => {
      if (phaseRef.current === "dragging") {
        setArmed(false);
        setPhase("idle");
        animate(cover, 0, { duration: reduceMotion ? 0 : 0.3, ease: EASE_OUT });
        animate(
          x,
          0,
          reduceMotion
            ? { duration: 0, ease: EASE_OUT }
            : { type: "spring" as const, stiffness: 520, damping: 42 },
        );
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [cover, disabled, reduceMotion, x]);

  const onPointerUp = () => {
    if (phase !== "dragging") return;
    if (!dragRef.current.moved) {
      setPhase("idle");
      return;
    }
    const velocity = x.getVelocity();
    const progress = x.get() / Math.max(1, max());
    const flicked = velocity > FLICK_SPEED && progress > FLICK_FROM;
    if (progress >= COMMIT_AT || flicked) {
      void commit(velocity);
    } else {
      settleBack(velocity);
    }
  };

  const onClick = async (event: MouseEvent<HTMLButtonElement>) => {
    if (disabled || phase !== "idle") return;
    if (event.detail === 0) {
      void commit(0, true);
      return;
    }
    if (dragRef.current.moved || reduceMotion) return;
    await animate(x, 28, { duration: 0.18, ease: EASE_OUT });
    if (phaseRef.current === "idle") {
      animate(x, 0, spring());
    }
  };

  const done = phase === "done";
  const busy = phase === "confirming";
  let stage = "slide";
  let stageLabel = label;
  if (busy) {
    stage = "busy";
    stageLabel = `${confirmingLabel}…`;
  } else if (done) {
    stage = "done";
    stageLabel = doneLabel;
  }

  return (
    <div
      data-slot="slide-to-confirm"
      data-phase={phase}
      className={cn(
        "relative w-full max-w-sm font-sans select-none",
        className,
      )}
    >
      <motion.div
        className={cn(
          "border-line bg-inset relative overflow-hidden rounded-full border",
          disabled && "pointer-events-none opacity-50",
        )}
        ref={trackRef}
        style={{ height: HEIGHT }}
      >
        <motion.span
          aria-hidden="true"
          className="text-foreground-muted absolute inset-0 flex items-center justify-center pl-6 text-xs font-medium whitespace-nowrap"
          style={{ opacity: labelOpacity }}
        >
          {label}
        </motion.span>

        <motion.div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 transition-colors duration-300 ease-out motion-reduce:transition-none",
            done ? "bg-success" : "bg-primary",
          )}
          style={{ clipPath: fillClip, opacity: fillOpacity }}
        >
          <AnimatePresence initial={false} mode="popLayout">
            <MotionTypography
              as="span"
              variant="unstyled"
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              className={cn(
                "absolute inset-0 flex items-center justify-center gap-2 text-xs font-medium whitespace-nowrap",
                done ? "text-success-foreground" : "text-primary-foreground",
                phase === "idle" || phase === "dragging" ? "pl-6" : "pr-6",
              )}
              exit={{ opacity: 0, y: -8, filter: "blur(2px)" }}
              initial={
                reduceMotion
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 8, filter: "blur(2px)" }
              }
              key={stage}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.26, ease: EASE_OUT }
              }
            >
              {stageLabel}
            </MotionTypography>
          </AnimatePresence>
        </motion.div>

        <MotionButton
          type="button"
          variant="unstyled"
          size="unstyled"
          aria-disabled={disabled || phase !== "idle"}
          aria-label={`${label}. Press Enter to confirm.`}
          className={cn(
            "border-line bg-card text-card-foreground focus-visible:ring-halo absolute flex touch-none items-center justify-center rounded-full border p-0 transition-none outline-none focus-visible:ring-2",
            phase === "idle" && !disabled && "cursor-grab",
            phase === "dragging" && "cursor-grabbing",
          )}
          onClick={(event) => {
            void onClick(event);
          }}
          onPointerCancel={onPointerUp}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          style={{
            x,
            left: INSET - 1,
            top: INSET - 1,
            width: THUMB,
            height: THUMB,
          }}
        >
          <div className="relative size-4">
            <ArrowRight
              aria-hidden="true"
              className={cn(
                "absolute inset-0 size-4 transition-all duration-200 ease-out motion-reduce:transition-none",
                armed && !busy && !done && "translate-x-0.5",
                (busy || done) && "translate-x-1.5 opacity-0",
              )}
            />
            <Check
              aria-hidden="true"
              className={cn(
                "text-success absolute inset-0 size-4 transition-all duration-200 ease-out motion-reduce:transition-none",
                done ? "scale-100 opacity-100" : "scale-50 opacity-0",
              )}
              strokeWidth={2.5}
            />
            <svg
              aria-hidden="true"
              className={cn(
                "absolute -inset-0.5 size-5 transition-opacity duration-200 motion-reduce:animate-none",
                busy ? "animate-spin opacity-100 delay-100" : "opacity-0",
              )}
              style={{ animationDuration: "700ms" }}
              viewBox="0 0 24 24"
            >
              <circle
                className="stroke-line"
                cx="12"
                cy="12"
                fill="none"
                r="9"
                strokeWidth="2.5"
              />
              <circle
                className="stroke-primary"
                cx="12"
                cy="12"
                fill="none"
                r="9"
                strokeDasharray="14 43"
                strokeLinecap="round"
                strokeWidth="2.5"
              />
            </svg>
          </div>
        </MotionButton>
      </motion.div>

      <Typography as="span" aria-live="polite" className="sr-only">
        {busy ? `${confirmingLabel}…` : done ? doneLabel : ""}
      </Typography>
    </div>
  );
}
