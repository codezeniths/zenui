"use client";

import type * as React from "react";
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  CheckCircle2,
  Compass,
  Diamond,
  Flame,
  Flower2,
  Hexagon,
  Info,
  Layers,
  Orbit,
  Radio,
  Shield,
  Sparkles,
  Sun,
  Trash2,
  Waves,
  Zap,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  resolveSpinnerAccentVar,
  resolveSpinnerColorVar,
  type SpinnerEffectColor,
} from "./_shared/spinner-colors";

export const PULSE_ARC_ROLES = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "destructive",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
  "neutral",
] as const;

export type PulseArcRole = (typeof PULSE_ARC_ROLES)[number];
export type PulseArcMode = "inline" | "overlay";
export type PulseArcCoreShape = "circle" | "diamond" | "ring";
export type PulseArcRingStyle = "solid" | "dashed" | "dotted";

export type PulseArcIcon =
  | "activity"
  | "alert"
  | "alert-triangle"
  | "check"
  | "compass"
  | "diamond"
  | "flame"
  | "flower"
  | "hexagon"
  | "info"
  | "layers"
  | "orbit"
  | "radio"
  | "shield"
  | "sparkles"
  | "sun"
  | "trash"
  | "waves"
  | "zap";

interface PulseArcPreset {
  coreShape: PulseArcCoreShape;
  defaultHeading: string;
  defaultIcon: PulseArcIcon;
  defaultLabel: string;
  defaultSpeed: number;
  defaultSteps: readonly string[];
  innerRatio: number;
  outerStyle: PulseArcRingStyle;
  pulseRatio: number;
  showOrbitDot: boolean;
}

const PULSE_ARC_PRESETS: Record<PulseArcRole, PulseArcPreset> = {
  primary: {
    coreShape: "circle",
    defaultHeading: "Synchronizing workspace",
    defaultIcon: "sparkles",
    defaultLabel: "Primary operation in progress",
    defaultSpeed: 1.2,
    defaultSteps: [
      "Loading core configuration...",
      "Synchronizing tokens...",
      "Hydrating workspace state...",
    ],
    innerRatio: 0.67,
    outerStyle: "solid",
    pulseRatio: 0.72,
    showOrbitDot: false,
  },
  secondary: {
    coreShape: "ring",
    defaultHeading: "Preparing supporting layers",
    defaultIcon: "layers",
    defaultLabel: "Secondary operation in progress",
    defaultSpeed: 1.45,
    defaultSteps: [
      "Stacking base surfaces...",
      "Aligning structural guides...",
      "Caching component tree...",
    ],
    innerRatio: 0.72,
    outerStyle: "dashed",
    pulseRatio: 0.85,
    showOrbitDot: false,
  },
  success: {
    coreShape: "circle",
    defaultHeading: "Finalizing confirmation",
    defaultIcon: "check",
    defaultLabel: "Success operation in progress",
    defaultSpeed: 1.15,
    defaultSteps: [
      "Verifying checksums...",
      "Committing verified release...",
      "Updating health status...",
    ],
    innerRatio: 0.66,
    outerStyle: "solid",
    pulseRatio: 0.68,
    showOrbitDot: true,
  },
  warning: {
    coreShape: "diamond",
    defaultHeading: "Caution check in progress",
    defaultIcon: "alert-triangle",
    defaultLabel: "Warning operation in progress",
    defaultSpeed: 0.95,
    defaultSteps: [
      "Inspecting elevated thresholds...",
      "Validating fallback routes...",
      "Confirming safe rollout...",
    ],
    innerRatio: 0.62,
    outerStyle: "dashed",
    pulseRatio: 0.56,
    showOrbitDot: true,
  },
  info: {
    coreShape: "ring",
    defaultHeading: "Refreshing telemetry",
    defaultIcon: "info",
    defaultLabel: "Information sync in progress",
    defaultSpeed: 1.35,
    defaultSteps: [
      "Polling status endpoints...",
      "Streaming cluster metadata...",
      "Updating activity feed...",
    ],
    innerRatio: 0.75,
    outerStyle: "dotted",
    pulseRatio: 0.8,
    showOrbitDot: false,
  },
  destructive: {
    coreShape: "diamond",
    defaultHeading: "Purge sequence in progress",
    defaultIcon: "flame",
    defaultLabel: "Destructive operation in progress",
    defaultSpeed: 0.85,
    defaultSteps: [
      "Revoking active sessions...",
      "Removing relational records...",
      "Clearing replicated storage blobs...",
      "Invalidating edge cache partitions...",
      "Finalizing cryptographic erasure...",
    ],
    innerRatio: 0.6,
    outerStyle: "dashed",
    pulseRatio: 0.58,
    showOrbitDot: true,
  },
  rose: {
    coreShape: "circle",
    defaultHeading: "Curating collection",
    defaultIcon: "flower",
    defaultLabel: "Rose operation in progress",
    defaultSpeed: 1.25,
    defaultSteps: [
      "Scoring featured items...",
      "Updating pinned feed...",
      "Syncing presentation...",
    ],
    innerRatio: 0.7,
    outerStyle: "dotted",
    pulseRatio: 0.7,
    showOrbitDot: true,
  },
  orange: {
    coreShape: "diamond",
    defaultHeading: "Running build pipeline",
    defaultIcon: "zap",
    defaultLabel: "Orange operation in progress",
    defaultSpeed: 1.0,
    defaultSteps: [
      "Compiling runtime modules...",
      "Optimizing bundle chunks...",
      "Uploading artifacts...",
    ],
    innerRatio: 0.64,
    outerStyle: "solid",
    pulseRatio: 0.62,
    showOrbitDot: false,
  },
  amber: {
    coreShape: "diamond",
    defaultHeading: "Warming execution queue",
    defaultIcon: "sun",
    defaultLabel: "Amber operation in progress",
    defaultSpeed: 1.08,
    defaultSteps: [
      "Checking pending jobs...",
      "Balancing worker slots...",
      "Dispatching batch...",
    ],
    innerRatio: 0.65,
    outerStyle: "dashed",
    pulseRatio: 0.66,
    showOrbitDot: true,
  },
  gold: {
    coreShape: "ring",
    defaultHeading: "Upgrading workspace tier",
    defaultIcon: "orbit",
    defaultLabel: "Gold operation in progress",
    defaultSpeed: 1.3,
    defaultSteps: [
      "Applying quota rules...",
      "Unlocking priority lanes...",
      "Confirming entitlements...",
    ],
    innerRatio: 0.72,
    outerStyle: "solid",
    pulseRatio: 0.76,
    showOrbitDot: true,
  },
  olive: {
    coreShape: "diamond",
    defaultHeading: "Compacting archive",
    defaultIcon: "diamond",
    defaultLabel: "Olive operation in progress",
    defaultSpeed: 1.5,
    defaultSteps: [
      "Scanning cold partitions...",
      "Merging snapshot blocks...",
      "Reclaiming storage...",
    ],
    innerRatio: 0.74,
    outerStyle: "dotted",
    pulseRatio: 0.86,
    showOrbitDot: false,
  },
  emerald: {
    coreShape: "circle",
    defaultHeading: "Verifying integrity",
    defaultIcon: "shield",
    defaultLabel: "Emerald operation in progress",
    defaultSpeed: 1.18,
    defaultSteps: [
      "Running smoke checks...",
      "Validating signatures...",
      "Marking nodes healthy...",
    ],
    innerRatio: 0.68,
    outerStyle: "solid",
    pulseRatio: 0.7,
    showOrbitDot: true,
  },
  teal: {
    coreShape: "ring",
    defaultHeading: "Streaming live state",
    defaultIcon: "waves",
    defaultLabel: "Teal operation in progress",
    defaultSpeed: 1.28,
    defaultSteps: [
      "Opening socket channel...",
      "Negotiating compression...",
      "Syncing event cursor...",
    ],
    innerRatio: 0.7,
    outerStyle: "dotted",
    pulseRatio: 0.74,
    showOrbitDot: false,
  },
  cyan: {
    coreShape: "circle",
    defaultHeading: "Warming edge cache",
    defaultIcon: "radio",
    defaultLabel: "Cyan operation in progress",
    defaultSpeed: 1.12,
    defaultSteps: [
      "Indexing POP nodes...",
      "Replicating hot keys...",
      "Confirming hit ratio...",
    ],
    innerRatio: 0.66,
    outerStyle: "dashed",
    pulseRatio: 0.64,
    showOrbitDot: true,
  },
  indigo: {
    coreShape: "diamond",
    defaultHeading: "Processing analytics",
    defaultIcon: "hexagon",
    defaultLabel: "Indigo operation in progress",
    defaultSpeed: 1.32,
    defaultSteps: [
      "Aggregating metrics...",
      "Computing rollups...",
      "Writing summary tables...",
    ],
    innerRatio: 0.71,
    outerStyle: "solid",
    pulseRatio: 0.78,
    showOrbitDot: false,
  },
  violet: {
    coreShape: "ring",
    defaultHeading: "Generating embeddings",
    defaultIcon: "compass",
    defaultLabel: "Violet operation in progress",
    defaultSpeed: 1.22,
    defaultSteps: [
      "Tokenizing documents...",
      "Encoding dense vectors...",
      "Updating HNSW index...",
    ],
    innerRatio: 0.68,
    outerStyle: "dashed",
    pulseRatio: 0.72,
    showOrbitDot: true,
  },
  fuchsia: {
    coreShape: "diamond",
    defaultHeading: "Rendering export",
    defaultIcon: "activity",
    defaultLabel: "Fuchsia operation in progress",
    defaultSpeed: 1.05,
    defaultSteps: [
      "Encoding media frames...",
      "Bundling assets...",
      "Packaging export...",
    ],
    innerRatio: 0.63,
    outerStyle: "dotted",
    pulseRatio: 0.62,
    showOrbitDot: true,
  },
  neutral: {
    coreShape: "circle",
    defaultHeading: "Processing request",
    defaultIcon: "activity",
    defaultLabel: "Operation in progress",
    defaultSpeed: 1.4,
    defaultSteps: [
      "Preparing context...",
      "Executing task...",
      "Wrapping up...",
    ],
    innerRatio: 0.72,
    outerStyle: "solid",
    pulseRatio: 0.82,
    showOrbitDot: false,
  },
};

const ICON_MAP: Record<
  PulseArcIcon,
  React.ComponentType<React.SVGProps<SVGSVGElement>>
> = {
  activity: Activity,
  alert: AlertOctagon,
  "alert-triangle": AlertTriangle,
  check: CheckCircle2,
  compass: Compass,
  diamond: Diamond,
  flame: Flame,
  flower: Flower2,
  hexagon: Hexagon,
  info: Info,
  layers: Layers,
  orbit: Orbit,
  radio: Radio,
  shield: Shield,
  sparkles: Sparkles,
  sun: Sun,
  trash: Trash2,
  waves: Waves,
  zap: Zap,
};

export interface PulseArcSpinnerProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color"
> {
  /**
   * Semantic or categorical role selecting color tokens and subtle arc/core choreography.
   * @defaultValue "primary"
   */
  color?: PulseArcRole | undefined;
  /**
   * Optional secondary counter-rotating arc color role override.
   */
  accentColor?: SpinnerEffectColor | undefined;
  /**
   * Rendering layout mode: compact `"inline"` or expanded `"overlay"` with center icon and cycling steps.
   * @defaultValue "inline"
   */
  mode?: PulseArcMode | undefined;
  /**
   * Optional center icon override for overlay mode.
   */
  icon?: PulseArcIcon | undefined;
  /**
   * Diameter in pixels for inline mode.
   * @defaultValue 20
   */
  size?: number | undefined;
  /**
   * Optional rotation speed override in seconds.
   */
  speed?: number | undefined;
  /**
   * Optional status headline displayed in overlay mode.
   */
  heading?: string | undefined;
  /**
   * Optional cycling step messages displayed in overlay mode.
   */
  steps?: readonly string[] | undefined;
  /**
   * Step rotation interval in milliseconds.
   * @defaultValue 1400
   */
  stepInterval?: number | undefined;
  /**
   * Whether to show cycling step messages in overlay mode.
   * @defaultValue true
   */
  showSteps?: boolean | undefined;
  /**
   * Accessible status label.
   */
  label?: string | undefined;
}

/**
 * Unified counter-rotating dual-arc pulse spinner supporting all 17 canonical
 * color roles plus neutral. Each role carries a distinct subtle variation
 * across outer ring style (`solid | dashed | dotted`), core geometry
 * (`circle | diamond | ring`), orbiting beacon, tempo, and overlay icon.
 */
export function PulseArcSpinner({
  color = "primary",
  accentColor,
  mode = "inline",
  icon,
  size = 20,
  speed,
  heading,
  steps,
  stepInterval = 1400,
  showSteps = true,
  label,
  className,
  style,
  ref,
  ...props
}: PulseArcSpinnerProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const preset = PULSE_ARC_PRESETS[color] ?? PULSE_ARC_PRESETS.primary;
  const activeSteps = steps ?? preset.defaultSteps;
  const resolvedLabel = label ?? preset.defaultLabel;
  const resolvedHeading = heading ?? preset.defaultHeading;
  const resolvedSpeed = speed ?? preset.defaultSpeed;
  const innerDuration = resolvedSpeed * preset.innerRatio;
  const coreDuration = resolvedSpeed * preset.pulseRatio;

  const resolvedColor = resolveSpinnerColorVar(color, "primary");
  const resolvedAccent = accentColor
    ? resolveSpinnerColorVar(accentColor, "primary")
    : resolveSpinnerAccentVar(color, "primary");

  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (
      reduceMotion ||
      mode !== "overlay" ||
      !showSteps ||
      activeSteps.length < 2
    ) {
      return;
    }
    const safeInterval = Math.max(100, stepInterval);
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setStepIndex((prev) => (prev + 1) % activeSteps.length);
    }, safeInterval);
    return () => clearInterval(interval);
  }, [reduceMotion, activeSteps.length, mode, showSteps, stepInterval]);

  if (mode === "inline") {
    const coreSize = Math.max(4, Math.round(size * 0.34));
    const haloSize = Math.max(8, Math.round(size * 0.66));

    return (
      <div
        ref={ref}
        role="status"
        aria-label={resolvedLabel}
        data-slot="spinner"
        data-effect="pulse-arc"
        data-color={color}
        data-mode="inline"
        className={cn(
          "relative inline-flex shrink-0 items-center justify-center select-none",
          className,
        )}
        style={{
          height: size,
          width: size,
          ...style,
        }}
        {...props}
      >
        {/* Optional subtle outer orbit track */}
        {preset.outerStyle !== "solid" && (
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: resolvedSpeed * 3.2,
                    ease: "linear",
                    repeat: Infinity,
                  }
            }
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border opacity-35",
              preset.outerStyle === "dashed"
                ? "border-dashed"
                : "border-dotted",
            )}
            style={{ borderColor: resolvedAccent }}
          />
        )}

        {/* Outer rotating arc */}
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: resolvedSpeed, ease: "linear", repeat: Infinity }
          }
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-transparent opacity-90"
          style={{
            borderRightColor: resolvedAccent,
            borderTopColor: resolvedColor,
          }}
        />

        {/* Inner counter-rotating arc */}
        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: innerDuration, ease: "linear", repeat: Infinity }
          }
          className="pointer-events-none absolute inset-0.5 rounded-full border-2 border-transparent"
          style={{
            borderBottomColor: resolvedColor,
            borderLeftColor: resolvedAccent,
          }}
        />

        {/* Soft luminous aura behind core */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { opacity: 0.28, scale: 1 }
              : { opacity: [0.16, 0.42, 0.16], scale: [0.84, 1.28, 0.84] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: coreDuration, ease: "easeInOut", repeat: Infinity }
          }
          className="pointer-events-none absolute rounded-full blur-xs"
          style={{
            backgroundColor: resolvedColor,
            height: haloSize,
            width: haloSize,
          }}
        />

        {/* Distinct role core geometry: circle | diamond | ring */}
        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: [0.65, 1, 0.65], scale: [0.76, 1.2, 0.76] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: coreDuration, ease: "easeInOut", repeat: Infinity }
          }
          className={cn(
            "pointer-events-none relative",
            preset.coreShape === "circle" && "rounded-full",
            preset.coreShape === "diamond" && "rounded-2xs rotate-45",
            preset.coreShape === "ring" &&
              "rounded-full border-2 bg-transparent",
          )}
          style={{
            backgroundColor:
              preset.coreShape === "ring" ? "transparent" : resolvedColor,
            borderColor:
              preset.coreShape === "ring" ? resolvedColor : undefined,
            height: coreSize,
            width: coreSize,
          }}
        />

        <Typography as="span" className="sr-only">
          {resolvedLabel}
        </Typography>
      </div>
    );
  }

  const IconComponent = ICON_MAP[icon ?? preset.defaultIcon];

  return (
    <div
      ref={ref}
      role="status"
      aria-label={resolvedLabel}
      data-slot="spinner"
      data-effect="pulse-arc"
      data-color={color}
      data-mode="overlay"
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-4 py-6 text-center select-none",
        className,
      )}
      style={style}
      {...props}
    >
      <div className="relative flex size-24 items-center justify-center">
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full opacity-25 blur-xl",
            !reduceMotion && "animate-pulse",
          )}
          style={{ backgroundColor: resolvedColor }}
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: resolvedSpeed * 3.4,
                  ease: "linear",
                  repeat: Infinity,
                }
          }
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border-2 opacity-45",
            preset.outerStyle === "dashed" && "border-dashed",
            preset.outerStyle === "dotted" && "border-dotted",
          )}
          style={{ borderColor: resolvedColor }}
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: resolvedSpeed, ease: "linear", repeat: Infinity }
          }
          className="pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent"
          style={{
            borderRightColor: resolvedAccent,
            borderTopColor: resolvedColor,
          }}
        />

        <motion.div
          aria-hidden="true"
          animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: innerDuration * 1.6,
                  ease: "linear",
                  repeat: Infinity,
                }
          }
          className="pointer-events-none absolute inset-2 rounded-full border-2 border-transparent opacity-80"
          style={{
            borderBottomColor: resolvedAccent,
            borderLeftColor: resolvedColor,
          }}
        />

        {preset.showOrbitDot && (
          <motion.div
            aria-hidden="true"
            animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
            transition={
              reduceMotion
                ? { duration: 0 }
                : {
                    duration: resolvedSpeed * 1.85,
                    ease: "linear",
                    repeat: Infinity,
                  }
            }
            className="pointer-events-none absolute inset-3.5 flex items-start justify-center"
          >
            <div
              className={cn(
                "size-2",
                preset.coreShape === "diamond"
                  ? "rounded-2xs rotate-45"
                  : "rounded-full",
              )}
              style={{ backgroundColor: resolvedAccent }}
            />
          </motion.div>
        )}

        <motion.div
          aria-hidden="true"
          animate={
            reduceMotion
              ? { opacity: 1, scale: 1 }
              : { opacity: [0.85, 1, 0.85], scale: [0.92, 1.08, 0.92] }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: coreDuration * 1.8,
                  ease: "easeInOut",
                  repeat: Infinity,
                }
          }
          className="z-raised bg-card relative flex size-10 items-center justify-center rounded-full border"
          style={{
            borderColor: resolvedColor,
            color: resolvedAccent,
          }}
        >
          <IconComponent aria-hidden="true" className="size-5" />
        </motion.div>
      </div>

      {showSteps && activeSteps.length > 0 && (
        <div className="flex max-w-xs flex-col items-center gap-1">
          <Typography
            as="span"
            className="font-mono text-xs font-semibold tracking-wider uppercase"
            style={{ color: resolvedAccent }}
          >
            {resolvedHeading}
          </Typography>
          <Typography
            as="span"
            className="text-foreground-muted flex h-5 items-center text-xs"
          >
            {activeSteps[stepIndex % activeSteps.length]}
          </Typography>
        </div>
      )}

      <Typography as="span" className="sr-only">
        {resolvedLabel}
      </Typography>
    </div>
  );
}
