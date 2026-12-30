"use client";

import {
  type KeyboardEvent,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { Scissors } from "lucide-react";
import { useReducedMotion } from "motion/react";

import { Button } from "../button";
import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

const HEIGHT = 58;
const DEFAULT_BODY_WIDTH = 240;
const DEFAULT_STUB_WIDTH = 72;
const TEAR_ANGLE = 32;
const HOLES = 6;
const FIBRES = [1.5, 0.4, 2.0, 0.8, 1.7, 0.2, 2.2, 1.0, 0.5, 1.8];

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function tornEdge(tip: number, width: number, side: 1 | -1) {
  const points: string[] = [];
  const edge = side === 1 ? width : 0;
  const far = side === 1 ? 0 : width;
  points.push(`${far}px 0px`);
  const rows = Math.ceil((tip / HEIGHT) * FIBRES.length);
  for (let k = 0; k <= rows; k++) {
    const y = Math.min((k / FIBRES.length) * HEIGHT, tip);
    const fibre = FIBRES[k % FIBRES.length] ?? 1;
    const x = edge - side * fibre;
    points.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }
  points.push(`${edge}px ${tip.toFixed(1)}px`, `${edge}px ${HEIGHT}px`);
  points.push(`${far}px ${HEIGHT}px`);
  return `polygon(${points.join(",")})`;
}

export interface TearButtonProps {
  /**
   * Main label on the ticket body.
   * @defaultValue "SUMMER PASS • 20% OFF"
   */
  label?: string | undefined;
  /**
   * Label on the perforated tear stub.
   * @defaultValue "TEAR"
   */
  stubLabel?: string | undefined;
  /**
   * Code revealed after the stub is torn off.
   * @defaultValue "SAVE20-DEMO"
   */
  couponCode?: string | undefined;
  /**
   * Ticket body width in pixels.
   * @defaultValue 240
   */
  bodyWidth?: number | undefined;
  /**
   * Tear stub width in pixels.
   * @defaultValue 72
   */
  stubWidth?: number | undefined;
  /**
   * Background color token of the ticket.
   * @defaultValue "var(--card)"
   */
  background?: string | undefined;
  /**
   * Text color token override.
   * @defaultValue "var(--foreground-emphasis)"
   */
  textColor?: string | undefined;
  /** Callback fired once the ticket stub is torn off completely. */
  onTear?: (() => void) | undefined;
  className?: string | undefined;
}

/**
 * Interactive ticket stub widget supporting drag-to-tear gesture and keyboard
 * activation to reveal a hidden code.
 */
export function TearButton({
  label = "SUMMER PASS • 20% OFF",
  stubLabel = "TEAR",
  couponCode = "SAVE20-DEMO",
  bodyWidth = DEFAULT_BODY_WIDTH,
  stubWidth = DEFAULT_STUB_WIDTH,
  background = "var(--card)",
  textColor = "var(--foreground-emphasis)",
  onTear,
  className,
}: TearButtonProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const [phase, setPhase] = useState<"idle" | "tearing" | "torn">("idle");
  const [pullProgress, setPullProgress] = useState(0);
  const dragStartYRef = useRef(0);
  const isDraggingRef = useRef(false);

  useEffect(() => {
    return () => {
      isDraggingRef.current = false;
    };
  }, []);

  const isTorn = phase === "torn";

  const completeTear = () => {
    isDraggingRef.current = false;
    setPullProgress(1);
    setPhase("torn");
    onTear?.();
  };

  const handlePointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (isTorn) return;
    isDraggingRef.current = true;
    dragStartYRef.current = e.clientY;
    setPhase("tearing");
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!isDraggingRef.current || isTorn) return;
    const dy = Math.max(0, e.clientY - dragStartYRef.current);
    const progress = clamp(dy / 100, 0, 1);
    setPullProgress(progress);

    if (progress >= 1) {
      completeTear();
    }
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current || isTorn) return;
    isDraggingRef.current = false;
    if (pullProgress < 1) {
      setPullProgress(0);
      setPhase("idle");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (isTorn) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      completeTear();
    }
  };

  const tip = pullProgress * HEIGHT;
  const bodyMask = phase === "idle" ? undefined : tornEdge(tip, bodyWidth, 1);
  const stubMask = phase === "idle" ? undefined : tornEdge(tip, stubWidth, -1);
  const angle = reduceMotion ? 0 : pullProgress * TEAR_ANGLE;

  return (
    <div
      data-slot="tear-button"
      data-phase={phase}
      className={cn("relative inline-flex items-center select-none", className)}
      style={{
        width: bodyWidth + stubWidth,
        height: HEIGHT,
        color: textColor,
      }}
    >
      <div
        style={{
          width: bodyWidth,
          height: HEIGHT,
          backgroundColor: background,
          clipPath: bodyMask,
        }}
        className="border-line absolute inset-y-0 left-0 flex items-center justify-center rounded-l-xs border-y border-l px-4 font-sans text-sm font-semibold transition-colors"
      >
        {isTorn ? (
          <Typography
            as="span"
            color="primary-ink"
            className="truncate text-center font-mono text-xs font-bold tracking-wider"
          >
            CODE: {couponCode}
          </Typography>
        ) : (
          <Typography
            as="span"
            color="inherit"
            className="truncate text-center"
          >
            {label}
          </Typography>
        )}
      </div>

      {!isTorn && (
        <Button
          type="button"
          variant="unstyled"
          size="unstyled"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          style={{
            left: bodyWidth,
            width: stubWidth,
            height: HEIGHT,
            backgroundColor: background,
            clipPath: stubMask,
            transformOrigin: "bottom left",
            transform: `rotate(${angle}deg)`,
          }}
          className={cn(
            "border-line text-foreground-muted hover:text-foreground absolute inset-y-0 flex cursor-grab touch-none flex-col items-center justify-center gap-1 rounded-r-xs border-y border-r p-0 transition-colors active:cursor-grabbing",
            phase === "tearing" && "border-primary",
          )}
          aria-label={`${stubLabel} stub`}
        >
          <div
            aria-hidden="true"
            className="absolute inset-y-1.5 left-0 flex -translate-x-1/2 flex-col justify-between"
          >
            {Array.from({ length: HOLES }).map((_, i) => (
              <div key={i} className="bg-line size-1 rounded-full" />
            ))}
          </div>

          <Scissors
            aria-hidden="true"
            className="text-primary size-3.5 rotate-90"
          />
          <Typography
            as="span"
            color="inherit"
            className="text-fineprint font-mono font-bold tracking-wider uppercase"
          >
            {stubLabel}
          </Typography>
        </Button>
      )}
    </div>
  );
}
