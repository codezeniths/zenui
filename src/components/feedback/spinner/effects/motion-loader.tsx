"use client";

import type * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useId, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export type MotionLoaderVariant =
  | "spinner"
  | "dots"
  | "bars"
  | "dot-matrix"
  | "dither"
  | "ascii"
  | "ascii-line"
  | "ascii-braille"
  | "ascii-blocks"
  | "ascii-bounce"
  | "morph"
  | "comet"
  | "scramble"
  | "metaballs"
  | "newton"
  | "helix"
  | "percent";

const EASE_IN_OUT = [0.42, 0, 0.58, 1] as const;

const ASCII_SETS: Partial<Record<MotionLoaderVariant, readonly string[]>> = {
  ascii: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  "ascii-line": ["|", "/", "-", "\\"],
  "ascii-braille": ["⣾", "⣽", "⣻", "⢿", "⡿", "⣟", "⣯", "⣷"],
  "ascii-blocks": [
    "▁",
    "▂",
    "▃",
    "▄",
    "▅",
    "▆",
    "▇",
    "█",
    "▇",
    "▆",
    "▅",
    "▄",
    "▃",
    "▂",
  ],
  "ascii-bounce": ["⠁", "⠂", "⠄", "⡀", "⢀", "⠠", "⠐", "⠈"],
};

export interface MotionLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Which of the 17 motion loader animations to render.
   * @defaultValue "spinner"
   */
  variant?: MotionLoaderVariant | undefined;
  /**
   * Base dimensional square size in pixels.
   * @defaultValue 32
   */
  size?: number | undefined;
  /**
   * Seconds per full animation cycle.
   * @defaultValue 1
   */
  speed?: number | undefined;
  /**
   * Semantic or categorical color role. Defaults to `"current"`.
   * @defaultValue "current"
   */
  color?: SpinnerEffectColor | undefined;
  /**
   * Custom target text for the `"scramble"` variant.
   * @defaultValue "LOADING"
   */
  scrambleText?: string | undefined;
  /**
   * Accessible label for screen readers.
   * @defaultValue "Loading"
   */
  label?: string | undefined;
}

interface PartProps {
  size: number;
  speed: number;
  reduce: boolean;
}

function CircularPart({ size, speed, reduce }: PartProps) {
  const stroke = Math.max(2, size * 0.09);
  const r = (size - stroke) / 2;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden="true"
      className="pointer-events-none"
      animate={reduce ? { rotate: 0 } : { rotate: 360 }}
      transition={
        reduce
          ? { duration: 0 }
          : { duration: speed, ease: "linear", repeat: Infinity }
      }
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="currentColor"
        strokeOpacity={0.2}
        strokeWidth={stroke}
      />
      <path
        d={`M ${size / 2} ${size / 2 - r} A ${r} ${r} 0 0 1 ${size / 2 + r} ${size / 2}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
      />
    </motion.svg>
  );
}

function DotsPart({ size, speed, reduce }: PartProps) {
  const dot = size * 0.24;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex items-center"
      style={{ gap: size * 0.14 }}
    >
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="rounded-full bg-current"
          style={{ width: dot, height: dot }}
          animate={
            reduce
              ? { y: 0, opacity: 0.45 + i * 0.25 }
              : { y: [0, -size * 0.3, 0], opacity: [0.5, 1, 0.5] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: speed,
                  ease: EASE_IN_OUT,
                  repeat: Infinity,
                  delay: i * speed * 0.16,
                }
          }
        />
      ))}
    </div>
  );
}

function BarsPart({ size, speed, reduce }: PartProps) {
  const bar = size * 0.16;
  const staticScales = [0.45, 0.85, 0.65, 1];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none flex items-center"
      style={{ gap: size * 0.1, height: size }}
    >
      {[0, 1, 2, 3].map((i) => (
        <motion.div
          key={i}
          className="rounded-full bg-current"
          style={{ width: bar, height: size, transformOrigin: "bottom center" }}
          animate={
            reduce
              ? { scaleY: staticScales[i] ?? 0.7 }
              : { scaleY: [0.3, 1, 0.3] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: speed,
                  ease: EASE_IN_OUT,
                  repeat: Infinity,
                  delay: i * speed * 0.12,
                }
          }
        />
      ))}
    </div>
  );
}

function DotMatrixPart({ size, speed, reduce }: PartProps) {
  const n = 3;
  const gap = size * 0.14;
  const dot = (size - gap * (n - 1)) / n;
  const cells = Array.from({ length: n * n }, (_, idx) => idx);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none grid"
      style={{
        gap,
        gridTemplateColumns: `repeat(${n}, ${dot}px)`,
      }}
    >
      {cells.map((idx) => {
        const x = idx % n;
        const y = Math.floor(idx / n);
        const ratio = (x + y) / (2 * (n - 1));
        const delay = ratio * speed;
        return (
          <motion.div
            key={idx}
            className="rounded-full bg-current"
            style={{ width: dot, height: dot }}
            animate={
              reduce
                ? { opacity: 0.25 + ratio * 0.75, scale: 1 }
                : { opacity: [0.2, 1, 0.2], scale: [0.7, 1, 0.7] }
            }
            transition={
              reduce
                ? { duration: 0 }
                : {
                    duration: speed,
                    ease: EASE_IN_OUT,
                    repeat: Infinity,
                    delay,
                  }
            }
          />
        );
      })}
    </div>
  );
}

const BAYER_4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5] as const;

function DitherPart({ size, speed, reduce }: PartProps) {
  const n = 4;
  const gap = Math.max(1, size * 0.05);
  const cell = (size - gap * (n - 1)) / n;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none grid"
      style={{ gap, gridTemplateColumns: `repeat(${n}, ${cell}px)` }}
    >
      {BAYER_4.map((order, idx) => (
        <motion.div
          key={idx}
          className="bg-current"
          style={{ width: cell, height: cell }}
          animate={
            reduce
              ? { opacity: 0.15 + (order / BAYER_4.length) * 0.85 }
              : { opacity: [0.1, 1, 0.1] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : {
                  duration: speed,
                  ease: EASE_IN_OUT,
                  repeat: Infinity,
                  delay: (order / BAYER_4.length) * speed,
                }
          }
        />
      ))}
    </div>
  );
}

function AsciiPart({
  frames,
  size,
  speed,
  reduce,
}: PartProps & { frames: readonly string[] }) {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (reduce || !frames.length) return;
    const step = (speed / frames.length) * 1000;
    const id = setInterval(
      () => setFrame((f) => (f + 1) % frames.length),
      step,
    );
    return () => clearInterval(id);
  }, [frames.length, speed, reduce]);

  return (
    <Typography
      as="span"
      aria-hidden="true"
      className="inline-block font-mono leading-none tabular-nums select-none"
      style={{ fontSize: size, lineHeight: 1 }}
    >
      {frames[reduce ? 0 : frame % frames.length]}
    </Typography>
  );
}

const MORPH_POINTS = 24;

function ngonRadius(ang: number, n: number, phase = 0) {
  const seg = (2 * Math.PI) / n;
  const a = ang - phase;
  const local = (((a % seg) + seg) % seg) - seg / 2;
  return Math.cos(Math.PI / n) / Math.cos(local);
}

function morphPath(radiusAt: (ang: number) => number) {
  const parts: string[] = [];
  for (let i = 0; i < MORPH_POINTS; i++) {
    const ang = (i / MORPH_POINTS) * 2 * Math.PI - Math.PI / 2;
    const r = Math.min(1.05, radiusAt(ang));
    const x = (50 + Math.cos(ang) * 46 * r).toFixed(2);
    const y = (50 + Math.sin(ang) * 46 * r).toFixed(2);
    parts.push(`${i === 0 ? "M" : "L"}${x} ${y}`);
  }
  return `${parts.join(" ")} Z`;
}

const MORPH_PATHS = [
  morphPath(() => 1),
  morphPath((a) => ngonRadius(a, 4, Math.PI / 4)),
  morphPath((a) => ngonRadius(a, 3)),
  morphPath((a) => ngonRadius(a, 6)),
  morphPath((a) => ngonRadius(a, 4)),
];

const MORPH_SEQ: string[] = [
  ...MORPH_PATHS.flatMap((p) => [p, p]),
  MORPH_PATHS[0] ?? "",
];
const MORPH_ROT = [0, 0, 72, 72, 144, 144, 216, 216, 288, 288, 360];
const MORPH_SCALE = [1, 1, 0.88, 0.88, 1, 1, 0.88, 0.88, 1, 1, 1];

function MorphPart({ size, speed, reduce }: PartProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="pointer-events-none"
    >
      <motion.path
        fill="currentColor"
        d={MORPH_PATHS[0]}
        className="zen-spinner-morph-path"
        animate={
          reduce
            ? { opacity: 1 }
            : { d: MORPH_SEQ, rotate: MORPH_ROT, scale: MORPH_SCALE }
        }
        transition={
          reduce
            ? { duration: 0 }
            : { duration: speed * 5, ease: EASE_IN_OUT, repeat: Infinity }
        }
      />
    </svg>
  );
}

const COMET_TRAIL = [0, 1, 2, 3, 4, 5] as const;

function CometPart({ size, speed, reduce }: PartProps) {
  const head = size * 0.2;
  const r = size / 2 - head / 2;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative inline-block"
      style={{ width: size, height: size }}
    >
      <motion.div
        className="absolute inset-0"
        animate={reduce ? { rotate: 0 } : { rotate: 360 }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: speed, ease: "linear", repeat: Infinity }
        }
      >
        {COMET_TRAIL.map((i) => {
          const scale = 1 - i * 0.13;
          const sz = head * scale;
          return (
            <div
              key={i}
              className="absolute top-1/2 left-1/2 rounded-full bg-current"
              style={{
                width: sz,
                height: sz,
                marginLeft: -sz / 2,
                marginTop: -sz / 2,
                opacity: 1 - i * 0.16,
                transform: `rotate(${-i * 15}deg) translateY(${-r}px)`,
              }}
            />
          );
        })}
      </motion.div>
    </div>
  );
}

const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/*#@";

function ScramblePart({
  size,
  speed,
  reduce,
  text: target = "LOADING",
}: PartProps & { text?: string | undefined }) {
  const [text, setText] = useState(target);

  useEffect(() => {
    if (reduce || !target.length) return;
    let tick = 0;
    const total = target.length + 4;
    const id = setInterval(
      () => {
        const reveal = tick % total;
        let s = "";
        for (let i = 0; i < target.length; i++) {
          s +=
            i < reveal
              ? target[i]
              : SCRAMBLE_GLYPHS[
                  Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)
                ];
        }
        setText(s);
        tick++;
      },
      (speed / target.length) * 1000 * 0.55,
    );
    return () => clearInterval(id);
  }, [speed, reduce, target]);

  return (
    <Typography
      as="span"
      aria-hidden="true"
      className="inline-block font-mono font-medium tracking-widest tabular-nums select-none"
      style={{ fontSize: size * 0.42 }}
    >
      {reduce ? target : text}
    </Typography>
  );
}

function MetaballsPart({ size, speed, reduce }: PartProps) {
  const rawId = useId();
  const id = `meta-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="pointer-events-none"
    >
      <defs>
        <filter id={id}>
          <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="b" />
          <feColorMatrix
            in="b"
            values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
          />
        </filter>
      </defs>
      <g filter={`url(#${id})`} fill="currentColor">
        <motion.circle
          cy="50"
          r="15"
          animate={reduce ? { cx: 38 } : { cx: [30, 70, 30] }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: speed * 1.6, ease: EASE_IN_OUT, repeat: Infinity }
          }
          cx={reduce ? 38 : 50}
        />
        <motion.circle
          cy="50"
          r="15"
          animate={reduce ? { cx: 62 } : { cx: [70, 30, 70] }}
          transition={
            reduce
              ? { duration: 0 }
              : { duration: speed * 1.6, ease: EASE_IN_OUT, repeat: Infinity }
          }
          cx={reduce ? 62 : 50}
        />
      </g>
    </svg>
  );
}

const NEWTON_BALLS = [0, 1, 2, 3, 4] as const;

function NewtonPart({ size, speed, reduce }: PartProps) {
  const d = size * 0.2;
  const out = d * 1.1;
  const moves: Record<number, { x: number[]; times: number[] }> = {
    0: { x: [0, -out, 0, 0], times: [0, 0.28, 0.5, 1] },
    4: { x: [0, 0, out, 0], times: [0, 0.5, 0.78, 1] },
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none inline-flex shrink-0 items-center justify-center"
      style={{ height: d }}
    >
      {NEWTON_BALLS.map((i) => {
        const move = moves[i];
        return (
          <motion.div
            key={i}
            className="shrink-0 rounded-full bg-current"
            style={{ width: d, height: d }}
            animate={move && !reduce ? { x: move.x } : { x: 0 }}
            transition={
              move && !reduce
                ? {
                    duration: speed * 1.5,
                    ease: EASE_IN_OUT,
                    repeat: Infinity,
                    times: move.times,
                  }
                : { duration: 0 }
            }
          />
        );
      })}
    </div>
  );
}

function HelixPart({ size, speed, reduce }: PartProps) {
  const rows = 7;
  const dot = size * 0.14;
  const amp = size * 0.32;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative inline-block"
      style={{ width: size, height: size }}
    >
      {Array.from({ length: rows }, (_, r) => {
        const top = (r / (rows - 1)) * (size - dot);
        const phase = Math.sin((r / (rows - 1)) * Math.PI * 2) * amp;
        const delay = (r / rows) * speed;
        return (
          <div key={`row-${top}`}>
            <motion.div
              className="absolute rounded-full bg-current"
              style={{ width: dot, height: dot, left: size / 2 - dot / 2, top }}
              animate={
                reduce
                  ? { x: phase, scale: 1, opacity: 0.9 }
                  : {
                      x: [amp, -amp, amp],
                      scale: [1, 0.5, 1],
                      opacity: [1, 0.45, 1],
                    }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: speed,
                      ease: EASE_IN_OUT,
                      repeat: Infinity,
                      delay,
                    }
              }
            />
            <motion.div
              className="absolute rounded-full bg-current"
              style={{ width: dot, height: dot, left: size / 2 - dot / 2, top }}
              animate={
                reduce
                  ? { x: -phase, scale: 0.8, opacity: 0.55 }
                  : {
                      x: [-amp, amp, -amp],
                      scale: [0.5, 1, 0.5],
                      opacity: [0.45, 1, 0.45],
                    }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      duration: speed,
                      ease: EASE_IN_OUT,
                      repeat: Infinity,
                      delay,
                    }
              }
            />
          </div>
        );
      })}
    </div>
  );
}

function PercentPart({ size, speed, reduce }: PartProps) {
  const [p, setP] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const dur = speed * 1000;
    const start = { t: 0 };
    const tickMs = 40;
    const id = setInterval(() => {
      start.t += tickMs;
      const next = Math.min(100, Math.round((start.t / dur) * 100));
      setP(next);
      if (next >= 100) start.t = 0;
    }, tickMs);
    return () => clearInterval(id);
  }, [speed, reduce]);

  const value = reduce ? 50 : p;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none inline-flex flex-col items-center select-none"
      style={{ gap: size * 0.14, width: size * 1.4 }}
    >
      <Typography
        as="span"
        className="font-mono font-medium tabular-nums"
        style={{ fontSize: size * 0.42, lineHeight: 1 }}
      >
        {value}%
      </Typography>
      <div
        className="bg-inset w-full overflow-hidden rounded-full"
        style={{ height: Math.max(3, size * 0.1) }}
      >
        <div
          className="block h-full rounded-full bg-current transition-all"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/**
 * Procedural motion-driven loading indicators.
 *
 * Supports 17 specialized visual modes spanning polygon morphing, orbital comet
 * trails, liquid metaball coalescence, terminal ASCII sets, text scramble, and
 * kinetic physics simulations.
 */
export function MotionLoader({
  variant = "spinner",
  size = 32,
  speed = 1,
  color = "current",
  scrambleText = "LOADING",
  label = "Loading",
  className,
  style,
  ref,
  ...props
}: MotionLoaderProps) {
  const reduce = useReducedMotion() ?? false;
  const partProps: PartProps = { size, speed, reduce };
  const resolvedColor = resolveSpinnerColorVar(color, "current");
  const asciiFrames = ASCII_SETS[variant];

  return (
    <div
      ref={ref}
      role="status"
      aria-label={label}
      data-slot="spinner"
      data-effect="motion-loader"
      data-variant={variant}
      className={cn(
        "inline-flex shrink-0 items-center justify-center",
        className,
      )}
      style={{ color: resolvedColor, ...style }}
      {...props}
    >
      {variant === "spinner" && <CircularPart {...partProps} />}
      {variant === "dots" && <DotsPart {...partProps} />}
      {variant === "bars" && <BarsPart {...partProps} />}
      {variant === "dot-matrix" && <DotMatrixPart {...partProps} />}
      {variant === "dither" && <DitherPart {...partProps} />}
      {asciiFrames && <AsciiPart frames={asciiFrames} {...partProps} />}
      {variant === "morph" && <MorphPart {...partProps} />}
      {variant === "comet" && <CometPart {...partProps} />}
      {variant === "scramble" && (
        <ScramblePart text={scrambleText} {...partProps} />
      )}
      {variant === "metaballs" && <MetaballsPart {...partProps} />}
      {variant === "newton" && <NewtonPart {...partProps} />}
      {variant === "helix" && <HelixPart {...partProps} />}
      {variant === "percent" && <PercentPart {...partProps} />}
      <Typography as="span" className="sr-only">
        {label}
      </Typography>
    </div>
  );
}
