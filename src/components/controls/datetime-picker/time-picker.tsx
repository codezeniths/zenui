"use client";

import {
  animate,
  type AnimationPlaybackControls,
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  type KeyboardEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Clock } from "lucide-react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  CompactPickerContent,
  CompactPickerItem,
  CompactPickerSelect,
  CompactPickerTrigger,
  CompactPickerValue,
} from "./date-picker-select";
import type { TimePickerProps, WheelTimePickerProps } from "./types";
import { timePickerVariants } from "./time-picker.variants";

/**
 * Compact select-based time picker supporting 12-hour and 24-hour formats.
 */
export function TimePicker({
  ref,
  value,
  defaultValue = "12:00 PM",
  onChange,
  format = "12",
  minuteStep = 5,
  disabled = false,
  isError = false,
  size = "md",
  variant = "default",
  className,
}: TimePickerProps) {
  const [internalTime, setInternalTime] = useState(defaultValue);
  const currentTime = value !== undefined ? value : internalTime;

  const parseTime = (str: string) => {
    const parts = str.trim().split(/[:\s]+/);
    let hour = parts[0] || "12";
    let minute = parts[1] || "00";
    let period = parts[2] ? parts[2].toUpperCase() : "PM";
    if (format === "12") {
      hour = String(
        Math.min(12, Math.max(1, parseInt(hour, 10) || 12)),
      ).padStart(2, "0");
    } else {
      hour = String(
        Math.min(23, Math.max(0, parseInt(hour, 10) || 0)),
      ).padStart(2, "0");
      period = "";
    }
    minute = String(
      Math.min(59, Math.max(0, parseInt(minute, 10) || 0)),
    ).padStart(2, "0");
    return { hour, minute, period };
  };

  const { hour, minute, period } = parseTime(currentTime);

  const updateTime = (newHour: string, newMin: string, newPeriod?: string) => {
    const formatted =
      format === "12"
        ? `${newHour}:${newMin} ${newPeriod || period}`
        : `${newHour}:${newMin}`;
    if (value === undefined) {
      setInternalTime(formatted);
    }
    onChange?.(formatted);
  };

  const hoursCount = format === "12" ? 12 : 24;
  const hourOptions = Array.from({ length: hoursCount }, (_, i) => {
    const val = format === "12" ? i + 1 : i;
    return String(val).padStart(2, "0");
  });

  const minuteOptions = Array.from(
    { length: Math.ceil(60 / minuteStep) },
    (_, i) => String(i * minuteStep).padStart(2, "0"),
  );

  return (
    <div
      ref={ref}
      data-slot="time-picker"
      className={cn(
        timePickerVariants({ size, variant }),
        isError && "border-destructive text-destructive-ink",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      <Clock
        aria-hidden="true"
        className="text-foreground-muted ml-1.5 size-3.5 shrink-0 select-none"
      />

      <CompactPickerSelect
        value={hour}
        onValueChange={(h) => updateTime(h, minute, period)}
        disabled={disabled}
      >
        <CompactPickerTrigger
          aria-label="Hours"
          className="zen-time-picker-unit hover:bg-section h-7 justify-center border-0 bg-transparent px-1 text-center font-mono text-xs"
        >
          <CompactPickerValue>{hour}</CompactPickerValue>
        </CompactPickerTrigger>
        <CompactPickerContent
          position="popper"
          className="zen-time-picker-unit-content max-h-56 p-1"
        >
          {hourOptions.map((h) => (
            <CompactPickerItem key={h} value={h} centered>
              {h}
            </CompactPickerItem>
          ))}
        </CompactPickerContent>
      </CompactPickerSelect>

      <Typography
        as="span"
        className="text-foreground-subtle font-mono text-xs select-none"
      >
        :
      </Typography>

      <CompactPickerSelect
        value={minute}
        onValueChange={(m) => updateTime(hour, m, period)}
        disabled={disabled}
      >
        <CompactPickerTrigger
          aria-label="Minutes"
          className="zen-time-picker-unit hover:bg-section h-7 justify-center border-0 bg-transparent px-1 text-center font-mono text-xs"
        >
          <CompactPickerValue>{minute}</CompactPickerValue>
        </CompactPickerTrigger>
        <CompactPickerContent
          position="popper"
          className="zen-time-picker-unit-content max-h-56 p-1"
        >
          {minuteOptions.map((m) => (
            <CompactPickerItem key={m} value={m} centered>
              {m}
            </CompactPickerItem>
          ))}
        </CompactPickerContent>
      </CompactPickerSelect>

      {format === "12" && (
        <CompactPickerSelect
          value={period}
          onValueChange={(p) => updateTime(hour, minute, p)}
          disabled={disabled}
        >
          <CompactPickerTrigger
            aria-label="Period"
            className="zen-time-picker-period hover:bg-section ml-0.5 h-7 justify-center border-0 bg-transparent px-1 text-center font-mono text-xs"
          >
            <CompactPickerValue>{period}</CompactPickerValue>
          </CompactPickerTrigger>
          <CompactPickerContent
            position="popper"
            className="zen-time-picker-period-content p-1"
          >
            <CompactPickerItem value="AM" centered>
              AM
            </CompactPickerItem>
            <CompactPickerItem value="PM" centered>
              PM
            </CompactPickerItem>
          </CompactPickerContent>
        </CompactPickerSelect>
      )}
    </div>
  );
}

const ITEM_HEIGHT = 36;
const ITEM_ANGLE = 20;
const RADIUS =
  Math.round(
    (ITEM_HEIGHT / 2 / Math.tan((ITEM_ANGLE / 2) * (Math.PI / 180))) * 100,
  ) / 100;
const WINDOW = Math.ceil(90 / ITEM_ANGLE);
const VIEW_HEIGHT = Math.round(RADIUS * 2) + ITEM_HEIGHT / 2;
const MAX_OVERSCROLL = 1.2;
const VELOCITY_WINDOW_MS = 80;
const TAP_SLOP = 4;
const COAST = 0.32;

const mod = (n: number, m: number) => ((n % m) + m) % m;

function damp(distance: number, max: number) {
  return max * (1 - Math.exp(-distance / max));
}

function hapticTick() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    navigator.vibrate(1);
  }
}

interface WheelColumnDef {
  id: string;
  label: string;
  options: { value: string; label: string }[];
  loop?: boolean;
}

/**
 * 3D drum wheel time picker with pointer drag, wheel scroll, and keyboard controls.
 */
export function WheelTimePicker({
  ref,
  value: valueProp,
  defaultValue = { hour: "12", minute: "00", period: "PM" },
  onChange,
  format = "12",
  className,
}: WheelTimePickerProps) {
  const [internalVal, setInternalVal] = useState(defaultValue);
  const activeVal = valueProp ?? internalVal;

  const latestVal = useRef(activeVal);
  useEffect(() => {
    latestVal.current = activeVal;
  }, [activeVal]);

  const hoursCount = format === "12" ? 12 : 24;
  const hourOptions = Array.from({ length: hoursCount }, (_, i) => {
    const val = format === "12" ? i + 1 : i;
    const str = String(val).padStart(2, "0");
    return { value: str, label: str };
  });

  const minuteOptions = Array.from({ length: 12 }, (_, i) => {
    const str = String(i * 5).padStart(2, "0");
    return { value: str, label: str };
  });

  const columns: WheelColumnDef[] = [
    { id: "hour", label: "Hours", loop: true, options: hourOptions },
    { id: "minute", label: "Minutes", loop: true, options: minuteOptions },
    ...(format === "12"
      ? [
          {
            id: "period",
            label: "AM or PM",
            loop: false,
            options: [
              { value: "AM", label: "AM" },
              { value: "PM", label: "PM" },
            ],
          },
        ]
      : []),
  ];

  const handleSelect = (columnId: string, itemVal: string) => {
    const current = latestVal.current;
    if (current[columnId as keyof typeof current] === itemVal) {
      return;
    }
    const next = { ...current, [columnId]: itemVal };
    latestVal.current = next;
    if (valueProp === undefined) {
      setInternalVal(next);
    }
    onChange?.(next);
  };

  return (
    <div
      ref={ref}
      data-slot="wheel-time-picker"
      role="group"
      aria-label="Time picker"
      className={cn(
        "border-line bg-section text-section-foreground relative flex items-center justify-center gap-1 rounded-2xl border p-3 select-none",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="border-line bg-card pointer-events-none absolute inset-x-2 rounded-lg border-y"
        style={{
          top: "50%",
          height: ITEM_HEIGHT,
          transform: "translateY(-50%)",
        }}
      />
      <div
        aria-hidden="true"
        className="bg-control pointer-events-none absolute top-1/2 left-1 h-px w-1.5 -translate-y-1/2"
      />
      <div
        aria-hidden="true"
        className="bg-control pointer-events-none absolute top-1/2 right-1 h-px w-1.5 -translate-y-1/2"
      />

      {columns.map((col) => (
        <WheelDrumColumn
          key={col.id}
          column={col}
          value={
            col.id === "hour"
              ? activeVal.hour
              : col.id === "minute"
                ? activeVal.minute
                : (activeVal.period ?? "AM")
          }
          onSelect={(val) => handleSelect(col.id, val)}
        />
      ))}
    </div>
  );
}

function WheelDrumColumn({
  column,
  value,
  onSelect,
}: {
  column: WheelColumnDef;
  value: string;
  onSelect: (val: string) => void;
}) {
  const { options, loop = false } = column;
  const count = options.length;
  const reduceMotion = useReducedMotion();

  const selectedIndex = Math.max(
    options.findIndex((option) => {
      if (option.value.toLowerCase() === value.toLowerCase()) {
        return true;
      }
      const numOpt = Number(option.value);
      const numVal = Number(value);
      return (
        !Number.isNaN(numOpt) && !Number.isNaN(numVal) && numOpt === numVal
      );
    }),
    0,
  );

  const position = useMotionValue(selectedIndex);
  const [center, setCenter] = useState(selectedIndex);
  const animation = useRef<AnimationPlaybackControls | null>(null);
  const pointerType = useRef("mouse");
  const drag = useRef<{
    id: number;
    startY: number;
    startPosition: number;
    moved: boolean;
    samples: { t: number; v: number }[];
  } | null>(null);
  const columnRef = useRef<HTMLDivElement>(null);

  const drum = useTransform(
    position,
    (p) => `translateZ(${-RADIUS}px) rotateX(${p * ITEM_ANGLE}deg)`,
  );

  const optionAt = (index: number) =>
    options[mod(index, count)] ?? { value: "", label: "" };

  useMotionValueEvent(position, "change", (p) => {
    const rounded = Math.round(p);
    if (rounded !== center) {
      setCenter(rounded);
      if (pointerType.current === "touch") {
        hapticTick();
      }
    }
  });

  useEffect(() => {
    if (drag.current || animation.current) {
      return;
    }
    const current = mod(Math.round(position.get()), count);
    if (current === selectedIndex) {
      return;
    }
    let delta = selectedIndex - current;
    if (loop && Math.abs(delta) > count / 2) {
      delta -= Math.sign(delta) * count;
    }
    position.set(Math.round(position.get()) + delta);
  }, [selectedIndex, count, loop, position]);

  useEffect(() => () => animation.current?.stop(), []);

  const settle = useCallback(() => {
    animation.current = null;
    const rounded = Math.round(position.get());
    const opt = options[mod(rounded, count)];
    if (opt) {
      onSelect(opt.value);
    }
  }, [position, options, count, onSelect]);

  const clampIndex = useCallback(
    (index: number) => (loop ? index : Math.min(Math.max(index, 0), count - 1)),
    [loop, count],
  );

  const goTo = useCallback(
    (target: number) => {
      animation.current?.stop();
      animation.current = null;
      if (reduceMotion) {
        position.set(target);
        settle();
        return;
      }
      animation.current = animate(position, target, {
        type: "spring",
        duration: 0.4,
        bounce: 0.15,
        restDelta: 0.001,
        onComplete: settle,
      });
    },
    [position, reduceMotion, settle],
  );

  const withOverscroll = useCallback(
    (raw: number) => {
      if (loop) return raw;
      if (raw < 0) return -damp(-raw, MAX_OVERSCROLL);
      if (raw > count - 1)
        return count - 1 + damp(raw - (count - 1), MAX_OVERSCROLL);
      return raw;
    },
    [loop, count],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (drag.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    animation.current?.stop();
    animation.current = null;
    pointerType.current = event.pointerType;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      id: event.pointerId,
      startY: event.clientY,
      startPosition: position.get(),
      moved: false,
      samples: [{ t: event.timeStamp, v: position.get() }],
    };
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    const dy = event.clientY - current.startY;
    if (!current.moved && Math.abs(dy) < TAP_SLOP) return;
    current.moved = true;
    const raw = current.startPosition - dy / ITEM_HEIGHT;
    position.set(withOverscroll(raw));
    current.samples.push({ t: event.timeStamp, v: raw });
    while (
      current.samples.length > 2 &&
      current.samples[0] &&
      event.timeStamp - current.samples[0].t > VELOCITY_WINDOW_MS
    ) {
      current.samples.shift();
    }
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const current = drag.current;
    if (!current || current.id !== event.pointerId) return;
    drag.current = null;

    if (!current.moved && event.type !== "pointerup") {
      goTo(clampIndex(Math.round(position.get())));
      return;
    }
    if (!current.moved) {
      const rect = event.currentTarget.getBoundingClientRect();
      const offsetY = event.clientY - (rect.top + rect.height / 2);
      const ratio = Math.max(-1, Math.min(1, offsetY / RADIUS));
      const rows = Math.round((Math.asin(ratio) * 180) / Math.PI / ITEM_ANGLE);
      goTo(clampIndex(Math.round(position.get()) + rows));
      return;
    }

    const first = current.samples[0]!;
    const last = current.samples.at(-1) ?? first;
    const elapsed = (last.t - first.t) / 1000;
    const paused = event.timeStamp - last.t > VELOCITY_WINDOW_MS;
    const velocity = elapsed > 0 && !paused ? (last.v - first.v) / elapsed : 0;
    const p = position.get();
    const outOfBounds = !loop && (p < 0 || p > count - 1);

    if (reduceMotion || outOfBounds || Math.abs(velocity) < 2) {
      goTo(clampIndex(Math.round(p)));
      return;
    }

    animation.current?.stop();
    const target = clampIndex(Math.round(p + velocity * COAST));
    animation.current = animate(position, target, {
      type: "spring",
      velocity,
      stiffness: 140,
      damping: 24,
      restDelta: 0.005,
      onComplete: settle,
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = Math.round(position.get());
    const moves: Record<string, number> = {
      ArrowUp: 1,
      ArrowDown: -1,
      PageUp: 5,
      PageDown: -5,
    };
    let target: number;
    if (event.key === "Home") {
      target = index - mod(index, count);
    } else if (event.key === "End") {
      target = index - mod(index, count) + count - 1;
    } else if (event.key in moves) {
      target = clampIndex(index + moves[event.key]!);
    } else {
      return;
    }
    event.preventDefault();
    animation.current?.stop();
    pointerType.current = "keyboard";
    position.set(target);
    settle();
  };

  const wheel = useRef({ loop, count, goTo, clampIndex });
  useEffect(() => {
    wheel.current = { loop, count, goTo, clampIndex };
  }, [loop, count, goTo, clampIndex]);

  useEffect(() => {
    const node = columnRef.current;
    if (!node) return;
    let timer: number | undefined;
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      const latest = wheel.current;
      animation.current?.stop();
      animation.current = null;
      pointerType.current = "mouse";
      const raw = position.get() + (event.deltaY / ITEM_HEIGHT) * 0.4;
      position.set(
        latest.loop
          ? raw
          : Math.min(Math.max(raw, -0.4), latest.count - 1 + 0.4),
      );
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        const settled = wheel.current;
        settled.goTo(settled.clampIndex(Math.round(position.get())));
      }, 120);
    };
    node.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      node.removeEventListener("wheel", onWheel);
      window.clearTimeout(timer);
    };
  }, [position]);

  const rows: number[] = [];
  for (let i = center - WINDOW; i <= center + WINDOW; i++) {
    if (loop || (i >= 0 && i < count)) {
      rows.push(i);
    }
  }

  return (
    <div
      ref={columnRef}
      role="spinbutton"
      aria-label={column.label}
      aria-valuemin={0}
      aria-valuemax={count - 1}
      aria-valuenow={selectedIndex}
      aria-valuetext={options[selectedIndex]?.label}
      tabIndex={0}
      className="focus-visible:ring-halo relative w-14 cursor-grab touch-none rounded-lg outline-none focus-visible:ring-2 active:cursor-grabbing"
      style={{ height: VIEW_HEIGHT }}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onLostPointerCapture={handlePointerUp}
    >
      <div className="absolute inset-0 overflow-hidden">
        <DrumPerspective
          drum={drum}
          rows={rows}
          center={center}
          optionAt={optionAt}
          rowClassName="font-mono text-sm text-foreground-subtle"
        />
        <DrumPerspective
          clip
          drum={drum}
          rows={rows}
          center={center}
          optionAt={optionAt}
          rowClassName="font-mono text-sm font-semibold text-card-foreground"
        />
      </div>
    </div>
  );
}

function DrumPerspective({
  drum,
  rows,
  center,
  optionAt,
  rowClassName,
  clip = false,
}: {
  drum: MotionValue<string>;
  rows: number[];
  center: number;
  optionAt: (index: number) => { value: string; label: string };
  rowClassName: string;
  clip?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        perspective: 1000,
        clipPath: clip
          ? `inset(calc(50% - ${ITEM_HEIGHT / 2}px) 0 calc(50% - ${ITEM_HEIGHT / 2}px) 0)`
          : undefined,
      }}
    >
      <motion.div
        className="absolute inset-x-0 top-1/2"
        style={{ transform: drum, transformStyle: "preserve-3d" }}
      >
        {rows.map((index) => {
          const distance = Math.abs(index - center);
          const opacity = clip ? 1 : Math.max(0.18, 1 - distance * 0.22);

          return (
            <div
              key={index}
              className={cn(
                "absolute inset-x-0 flex items-center justify-center tabular-nums [backface-visibility:hidden]",
                rowClassName,
              )}
              style={{
                top: -ITEM_HEIGHT / 2,
                height: ITEM_HEIGHT,
                opacity,
                transform: `rotateX(${-index * ITEM_ANGLE}deg) translateZ(${RADIUS}px)`,
              }}
            >
              {optionAt(index).label}
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
