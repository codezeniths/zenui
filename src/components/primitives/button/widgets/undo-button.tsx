"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Archive, Check, Undo2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Button } from "../button";
import type { ButtonSize } from "../button.variants";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

export interface UndoButtonProps {
  /**
   * Action trigger label.
   * @defaultValue "Archive Project"
   */
  label?: string | undefined;
  /**
   * Completed state label.
   * @defaultValue "Archived"
   */
  doneLabel?: string | undefined;
  /**
   * Window duration in milliseconds during which action can be undone.
   * @defaultValue 4000
   */
  duration?: number | undefined;
  /**
   * Color token for the draining countdown ring.
   * @defaultValue "var(--primary)"
   */
  ringColor?: string | undefined;
  /**
   * Button dimension tier.
   * @defaultValue "md"
   */
  size?: ButtonSize | undefined;
  onAction?: (() => void) | undefined;
  onCommit?: (() => void) | undefined;
  onUndo?: (() => void) | undefined;
  className?: string | undefined;
}

/**
 * Deferred action button widget providing a timed undo window with a draining
 * radial countdown ring before committing.
 */
export function UndoButton({
  label = "Archive Project",
  doneLabel = "Archived",
  duration = 4000,
  ringColor = "var(--primary)",
  size = "md",
  onAction,
  onCommit,
  onUndo,
  className,
}: UndoButtonProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<"idle" | "pending" | "done">("idle");
  const [seconds, setSeconds] = useState(Math.ceil(duration / 1000));
  const [progress, setProgress] = useState(1);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const durationRef = useRef(duration);
  const onCommitRef = useRef(onCommit);

  useEffect(() => {
    durationRef.current = duration;
  }, [duration]);

  useEffect(() => {
    onCommitRef.current = onCommit;
  }, [onCommit]);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearTimer(), []);

  useEffect(() => {
    if (phase !== "pending" || startedAtRef.current === null) return;
    const raf = requestAnimationFrame(() => {
      const startedAt = startedAtRef.current;
      if (startedAt === null) return;
      const elapsed = Date.now() - startedAt;
      const activeDuration = Math.max(1, durationRef.current);
      const remaining = Math.max(0, activeDuration - elapsed);
      setSeconds(Math.ceil(remaining / 1000));
      setProgress(remaining / activeDuration);
      if (remaining <= 0) {
        clearTimer();
        startedAtRef.current = null;
        setPhase("done");
        onCommitRef.current?.();
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [duration, phase]);

  const startAction = () => {
    clearTimer();
    const start = Date.now();
    startedAtRef.current = start;
    setPhase("pending");
    setSeconds(Math.ceil(durationRef.current / 1000));
    setProgress(1);
    onAction?.();

    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const activeDuration = Math.max(1, durationRef.current);
      const remaining = Math.max(0, activeDuration - elapsed);
      setSeconds(Math.ceil(remaining / 1000));
      setProgress(remaining / activeDuration);

      if (remaining <= 0) {
        clearTimer();
        startedAtRef.current = null;
        setPhase("done");
        onCommitRef.current?.();
      }
    }, 100);
  };

  const handleUndo = () => {
    clearTimer();
    startedAtRef.current = null;
    setPhase("idle");
    onUndo?.();
  };

  return (
    <div
      data-slot="undo-button"
      data-phase={phase}
      className={cn("inline-flex items-center justify-center", className)}
    >
      <AnimatePresence mode="wait">
        {phase === "idle" && (
          <Button
            key="idle"
            variant="outline"
            size={size}
            leftIcon={
              <Archive aria-hidden="true" className="size-4 shrink-0" />
            }
            onClick={startAction}
          >
            <Typography as="span" color="inherit" className="whitespace-nowrap">
              {label}
            </Typography>
          </Button>
        )}

        {phase === "pending" && (
          <motion.div
            key="pending"
            role="status"
            aria-live="polite"
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }
            }
            animate={{ opacity: 1, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
            transition={{ duration: reduceMotion ? 0 : 0.16 }}
            className="border-line bg-card text-card-foreground inline-flex items-center gap-3 rounded-full border px-3.5 py-1.5 font-sans text-xs font-medium select-none"
          >
            <div className="relative flex size-5 shrink-0 items-center justify-center">
              <svg
                aria-hidden="true"
                className="size-full -rotate-90"
                viewBox="0 0 24 24"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke="var(--line)"
                  strokeWidth="2.5"
                />
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  fill="none"
                  stroke={ringColor}
                  strokeWidth="2.5"
                  strokeDasharray="56.5"
                  strokeDashoffset={56.5 * (1 - progress)}
                  strokeLinecap="round"
                  className="transition-all duration-100 ease-linear motion-reduce:transition-none"
                />
              </svg>
            </div>

            <div className="text-foreground-muted inline-flex items-center gap-1 text-xs whitespace-nowrap">
              <Typography as="span" color="inherit">
                Undo in
              </Typography>
              <Typography
                as="span"
                color="base"
                className="font-mono font-semibold tabular-nums"
              >
                {seconds}s
              </Typography>
            </div>

            <Button
              variant="primary"
              size="xs"
              leftIcon={
                <Undo2 aria-hidden="true" className="size-3 shrink-0" />
              }
              onClick={handleUndo}
            >
              Undo
            </Button>
          </motion.div>
        )}

        {phase === "done" && (
          <motion.div
            key="done"
            role="status"
            initial={
              reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95 }
            }
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.16 }}
            className="border-success bg-success-subtle text-success-ink inline-flex items-center justify-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap select-none"
          >
            <Check
              aria-hidden="true"
              className="text-success size-4 shrink-0"
            />
            <Typography as="span" color="inherit">
              {doneLabel}
            </Typography>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
