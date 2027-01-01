"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type KeyboardEvent, type Ref, useId, useRef, useState } from "react";
import { Check } from "lucide-react";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

import { Textarea } from "#components/fields/textarea";
import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

export interface HelpfulRatingFeedback {
  rating: number;
  reasons: string[];
  note: string;
}

export interface HelpfulRatingProps {
  question?: string | undefined;
  subtext?: string | undefined;
  successTitle?: string | undefined;
  successSubtext?: string | undefined;
  lowReasons?: string[] | undefined;
  highReasons?: string[] | undefined;
  onSubmit?: ((feedback: HelpfulRatingFeedback) => void) | undefined;
  onReset?: (() => void) | undefined;
  className?: string | undefined;
  ref?: Ref<HTMLDivElement> | undefined;
}

interface Level {
  label: string;
  color: string;
  foreground: string;
  /** How far the mouth bends: below 0 frowns, above 0 smiles. */
  mouth: number;
  /** Brows tilt up in the middle when sad; 0 hides them. */
  brow: number;
  /** Eye height; small when the face is grinning. */
  eye: number;
}

const LEVELS: readonly Level[] = [
  {
    label: "Awful",
    color: "var(--destructive)",
    foreground: "var(--destructive-foreground)",
    mouth: -13,
    brow: 6,
    eye: 6,
  },
  {
    label: "Meh",
    color: "var(--orange)",
    foreground: "var(--orange-foreground)",
    mouth: -6,
    brow: 3,
    eye: 6,
  },
  {
    label: "Okay",
    color: "var(--amber)",
    foreground: "var(--amber-foreground)",
    mouth: 0,
    brow: 0,
    eye: 6,
  },
  {
    label: "Good",
    color: "var(--teal)",
    foreground: "var(--teal-foreground)",
    mouth: 9,
    brow: 0,
    eye: 5.5,
  },
  {
    label: "Love it",
    color: "var(--success)",
    foreground: "var(--success-foreground)",
    mouth: 17,
    brow: 0,
    eye: 3,
  },
] as const;

const DEFAULT_LEVEL: Level = {
  label: "Okay",
  color: "var(--indigo)",
  foreground: "var(--indigo-foreground)",
  mouth: 0,
  brow: 0,
  eye: 6,
};

const SUCCESS_LEVEL: Level = {
  label: "Love it",
  color: "var(--success)",
  foreground: "var(--success-foreground)",
  mouth: 17,
  brow: 0,
  eye: 3,
};

const DEFAULT_LOW_REASONS = [
  "Hard to follow",
  "Missing an example",
  "Out of date",
  "Code didn't work",
];

const DEFAULT_HIGH_REASONS = ["Clear steps", "Good examples", "Found it fast"];

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const FACE = { type: "spring", stiffness: 400, damping: 30 } as const;
const SLIDE = { type: "spring", stiffness: 500, damping: 38 } as const;
const INSTANT = { duration: 0 } as const;
const MIDDLE = 2;

const mouthPath = (bend: number) => `M33 64 Q50 ${64 + bend} 67 64`;
const browPath = (side: -1 | 1, tilt: number) => {
  const outer = side === -1 ? 26 : 74;
  const inner = side === -1 ? 42 : 58;
  return `M${outer} ${30 + tilt * 0.4} L${inner} ${30 - tilt}`;
};

function Face({
  level,
  look,
  sent,
  reduced,
}: {
  level: Level;
  look: number;
  sent: boolean;
  reduced: boolean;
}) {
  const faceTransition = reduced ? INSTANT : FACE;
  return (
    <motion.div
      animate={sent && !reduced ? { y: [0, -8, 0] } : { y: 0 }}
      className="size-20"
      transition={
        reduced
          ? INSTANT
          : sent
            ? { duration: 0.45, times: [0, 0.4, 1], ease: EASE_OUT }
            : FACE
      }
    >
      <motion.svg
        animate={{ rotate: reduced ? 0 : look * 3 }}
        aria-hidden="true"
        className="size-20"
        initial={false}
        transition={faceTransition}
        viewBox="0 0 100 100"
      >
        <circle
          cx={50}
          cy={50}
          r={47}
          style={{
            fill: level.color,
            transition: reduced ? "none" : "fill 200ms ease-out",
          }}
        />
        <motion.g
          animate={{ x: reduced ? 0 : look * 2.5 }}
          initial={false}
          transition={faceTransition}
        >
          {([-1, 1] as const).map((side) => (
            <motion.path
              animate={{
                d: browPath(side, level.brow),
                opacity: level.brow ? 1 : 0,
              }}
              fill="none"
              initial={false}
              key={`brow${side}`}
              stroke={level.foreground}
              strokeLinecap="round"
              strokeWidth={4}
              transition={faceTransition}
            />
          ))}
          {[36, 64].map((cx) => (
            <motion.ellipse
              animate={{ ry: level.eye }}
              cx={cx}
              cy={44}
              fill={level.foreground}
              initial={false}
              key={cx}
              rx={5}
              transition={faceTransition}
            />
          ))}
          <motion.path
            animate={{ d: mouthPath(level.mouth) }}
            fill="none"
            initial={false}
            stroke={level.foreground}
            strokeLinecap="round"
            strokeWidth={5}
            transition={faceTransition}
          />
        </motion.g>
      </motion.svg>
    </motion.div>
  );
}

function MiniFace({ bend }: { bend: number }) {
  return (
    <svg
      aria-hidden="true"
      className="relative size-6"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle cx={8.5} cy={9} fill="currentColor" r={1.8} />
      <circle cx={15.5} cy={9} fill="currentColor" r={1.8} />
      <path
        d={`M7 15 Q12 ${15 + bend * 0.35} 17 15`}
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth={2.4}
      />
    </svg>
  );
}

const CHIP = {
  hidden: { opacity: 0, y: 4, filter: "blur(2px)" },
  shown: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.22, ease: EASE_OUT },
  },
};

const MotionButton = motion.create(Button);

function Chip({
  reason,
  on,
  onClick,
  reduced,
}: {
  reason: string;
  on: boolean;
  onClick: () => void;
  reduced: boolean;
}) {
  return (
    <MotionButton
      type="button"
      variant="unstyled"
      size="unstyled"
      aria-pressed={on}
      className={cn(
        "focus-visible:outline-halo flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-sans text-xs font-medium outline-hidden transition-colors duration-150 focus-visible:outline-2",
        on
          ? "border-primary bg-primary text-primary-foreground hover:bg-primary-emphasis hover:text-primary-foreground"
          : "border-line bg-inset text-foreground hover:bg-highlight hover:border-control",
      )}
      layout={!reduced}
      onClick={onClick}
      style={{ borderRadius: 999 }}
      transition={
        reduced
          ? INSTANT
          : { layout: { type: "spring", stiffness: 500, damping: 40 } }
      }
      {...(reduced ? {} : { variants: CHIP })}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {on && (
          <motion.div
            animate={{ opacity: 1, scale: 1 }}
            className="-ml-0.5 flex"
            exit={
              reduced
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.6, transition: { duration: 0.1 } }
            }
            initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.6 }}
            transition={reduced ? INSTANT : { duration: 0.18, ease: EASE_OUT }}
          >
            <Check aria-hidden="true" className="size-3.5" />
          </motion.div>
        )}
      </AnimatePresence>
      <Typography as="span" variant="caption" color="inherit">
        {reason}
      </Typography>
    </MotionButton>
  );
}

/**
 * Interactive 5-level expressive rating widget with reason chips, optional
 * feedback note, submission confirmation, and reset flow.
 */
export function HelpfulRating({
  question = "Was this page helpful?",
  subtext,
  successTitle = "Thanks, that helps",
  successSubtext = "We read every note.",
  lowReasons = DEFAULT_LOW_REASONS,
  highReasons = DEFAULT_HIGH_REASONS,
  onSubmit,
  onReset,
  className,
  ref,
}: HelpfulRatingProps) {
  const uid = useId();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [rating, setRating] = useState<number | null>(null);
  const [preview, setPreview] = useState<number | null>(null);
  const [reasons, setReasons] = useState<string[]>([]);
  const [note, setNote] = useState("");
  const [sent, setSent] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const shown = preview ?? rating ?? MIDDLE;
  const targetLevel = LEVELS[shown] ?? DEFAULT_LEVEL;
  // Once sent, the face smiles a thank-you in the color of the chosen answer.
  const level: Level = sent
    ? {
        ...SUCCESS_LEVEL,
        color: targetLevel.color,
        foreground: targetLevel.foreground,
      }
    : targetLevel;
  const low = rating !== null && rating < MIDDLE;
  const choices = low ? lowReasons : highReasons;

  const pick = (index: number) => {
    if (rating !== null && index < MIDDLE !== rating < MIDDLE) {
      setReasons([]);
    }
    setRating(index);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const step = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[event.key];

    if (step) {
      event.preventDefault();
      const next = (i + step + LEVELS.length) % LEVELS.length;
      buttons.current[next]?.focus();
      pick(next);
    }
  };

  const toggle = (reason: string) =>
    setReasons((all) =>
      all.includes(reason) ? all.filter((r) => r !== reason) : [...all, reason],
    );

  const reset = () => {
    setRating(null);
    setPreview(null);
    setReasons([]);
    setNote("");
    setSent(false);
    onReset?.();
  };

  const focusable = rating ?? MIDDLE;

  return (
    <div
      ref={ref}
      data-slot="helpful-rating"
      data-submitted={sent}
      className={cn(
        "border-line bg-card text-card-foreground w-full max-w-sm overflow-hidden rounded-2xl border p-5",
        className,
      )}
    >
      <div className="flex flex-col items-center text-center">
        <Face
          level={level}
          look={shown - MIDDLE}
          sent={sent}
          reduced={shouldReduceMotion}
        />

        <div className="relative mt-3 h-6 w-full">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -6, filter: "blur(2px)" }
              }
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, filter: "blur(2px)" }
              }
              key={sent ? "sent" : "ask"}
              transition={
                shouldReduceMotion
                  ? INSTANT
                  : { duration: 0.22, ease: EASE_OUT }
              }
            >
              <Typography
                variant="h5"
                className="text-foreground-emphasis font-semibold tracking-tight"
              >
                {sent ? successTitle : question}
              </Typography>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="relative mt-1 h-5 w-full">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
              initial={
                shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }
              }
              key={sent ? "sent" : level.label}
              transition={
                shouldReduceMotion
                  ? INSTANT
                  : { duration: 0.15, ease: EASE_OUT }
              }
            >
              <Typography
                variant="subtext"
                className="text-foreground-muted text-xs"
              >
                {sent ? successSubtext : (subtext ?? level.label)}
              </Typography>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {!sent && (
          <motion.div
            animate={{ height: "auto", opacity: 1 }}
            className="overflow-hidden"
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : {
                    height: 0,
                    opacity: 0,
                    transition: {
                      height: { duration: 0.3, ease: EASE_OUT },
                      opacity: { duration: 0.15 },
                    },
                  }
            }
            initial={
              shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
            }
            transition={
              shouldReduceMotion ? INSTANT : { duration: 0.3, ease: EASE_OUT }
            }
          >
            <Grid
              cols="none"
              gap="none"
              aria-label={question}
              className="mt-4 grid-cols-5 gap-1.5"
              onPointerLeave={() => setPreview(null)}
              role="radiogroup"
            >
              {LEVELS.map((l, i) => {
                const selected = rating === i;
                return (
                  <Button
                    type="button"
                    role="radio"
                    variant="unstyled"
                    size="unstyled"
                    aria-checked={selected}
                    aria-label={l.label}
                    style={selected ? { color: l.foreground } : undefined}
                    className={cn(
                      "bg-inset focus-visible:outline-halo relative flex h-10 cursor-pointer items-center justify-center rounded-xl outline-hidden transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2",
                      selected
                        ? "hover:bg-transparent"
                        : "text-foreground-muted hover:bg-highlight hover:text-foreground active:bg-inset",
                    )}
                    key={l.label}
                    onBlur={() => setPreview(null)}
                    onClick={() => pick(i)}
                    onFocus={() => setPreview(i)}
                    onKeyDown={(event) => onKeyDown(event, i)}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        setPreview(i);
                      }
                    }}
                    ref={(el) => {
                      buttons.current[i] = el;
                    }}
                    tabIndex={i === focusable ? 0 : -1}
                  >
                    {selected && (
                      <motion.div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-xl"
                        {...(shouldReduceMotion
                          ? {}
                          : { layoutId: `${uid}-picked` })}
                        style={{
                          backgroundColor: l.color,
                          transition: shouldReduceMotion
                            ? "none"
                            : "background-color 200ms ease-out",
                        }}
                        transition={shouldReduceMotion ? INSTANT : SLIDE}
                      />
                    )}
                    <MiniFace bend={l.mouth} />
                  </Button>
                );
              })}
            </Grid>

            <AnimatePresence initial={false}>
              {rating !== null && (
                <motion.div
                  animate={{ height: "auto", opacity: 1 }}
                  className="overflow-hidden"
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={
                    shouldReduceMotion
                      ? INSTANT
                      : {
                          height: { duration: 0.3, ease: EASE_OUT },
                          opacity: { duration: 0.2, delay: 0.05 },
                        }
                  }
                >
                  <div className="relative h-9">
                    <AnimatePresence initial={false} mode="popLayout">
                      <motion.div
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: -4 }
                        }
                        initial={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 4 }
                        }
                        key={low ? "low" : "high"}
                        transition={
                          shouldReduceMotion
                            ? INSTANT
                            : { duration: 0.18, ease: EASE_OUT }
                        }
                      >
                        <Typography
                          variant="subtext"
                          className="text-foreground-muted pt-4 text-xs font-medium"
                        >
                          {low ? "What went wrong?" : "What helped most?"}
                        </Typography>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <motion.div
                    animate="shown"
                    className="mt-2 flex min-h-18 flex-wrap content-start gap-1.5"
                    initial={shouldReduceMotion ? false : "hidden"}
                    key={low ? "low" : "high"}
                    transition={
                      shouldReduceMotion ? INSTANT : { staggerChildren: 0.035 }
                    }
                  >
                    {choices.map((reason) => (
                      <Chip
                        key={reason}
                        on={reasons.includes(reason)}
                        onClick={() => toggle(reason)}
                        reason={reason}
                        reduced={shouldReduceMotion}
                      />
                    ))}
                  </motion.div>

                  <Textarea
                    aria-label="Anything else?"
                    className="bg-field border-line text-field-foreground placeholder:text-field-foreground-muted focus-visible:outline-halo mt-2 block h-20 w-full resize-none rounded-xl border px-3 py-2 text-sm outline-hidden transition-colors focus-visible:outline-2"
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Anything else? (optional)"
                    value={note}
                  />

                  <Button
                    type="button"
                    variant="unstyled"
                    size="unstyled"
                    className="bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis focus-visible:outline-halo mt-3 inline-flex h-10 w-full cursor-pointer items-center justify-center rounded-xl text-sm font-medium outline-hidden transition-colors duration-150 focus-visible:outline-2"
                    onClick={() => {
                      setPreview(null);
                      setSent(true);
                      onSubmit?.({
                        rating: (rating ?? MIDDLE) + 1,
                        reasons,
                        note,
                      });
                    }}
                  >
                    Send feedback
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence initial={false}>
        {sent && (
          <MotionButton
            type="button"
            variant="unstyled"
            size="unstyled"
            animate={{ opacity: 1 }}
            className="text-foreground-muted hover:text-foreground mx-auto mt-3 block cursor-pointer text-xs font-medium underline-offset-4 outline-hidden hover:underline focus-visible:underline"
            exit={
              shouldReduceMotion
                ? { opacity: 0 }
                : { opacity: 0, transition: { duration: 0.1 } }
            }
            initial={{ opacity: 0 }}
            onClick={reset}
            transition={
              shouldReduceMotion ? INSTANT : { duration: 0.2, delay: 0.3 }
            }
          >
            Change my answer
          </MotionButton>
        )}
      </AnimatePresence>
    </div>
  );
}
