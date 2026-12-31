"use client";

import type * as React from "react";
import {
  Activity,
  AlertOctagon,
  Compass,
  Database,
  Diamond,
  Flame,
  Flower2,
  Hexagon,
  Info,
  Layers,
  Orbit,
  Radio,
  Rocket,
  Shield,
  Sparkles,
  Sun,
  Trash2,
  Waves,
  Wind,
  Zap,
} from "lucide-react";
import { motion, type MotionStyle, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import {
  LOADER_COLOR_ROLES,
  type LoaderEffectColor,
  resolveLoaderColorTokens,
} from "./_shared/loader-colors";

export const WORKFLOW_LOADER_VARIANTS = [
  ...LOADER_COLOR_ROLES,
  "neutral",
] as const;
export type WorkflowLoaderVariant = (typeof WORKFLOW_LOADER_VARIANTS)[number];
export type WorkflowLoaderMode = "inline" | "overlay";

export type WorkflowLoaderIcon =
  | "activity"
  | "alert"
  | "compass"
  | "database"
  | "diamond"
  | "flame"
  | "flower"
  | "hexagon"
  | "info"
  | "layers"
  | "orbit"
  | "radio"
  | "rocket"
  | "shield"
  | "sparkles"
  | "sun"
  | "trash"
  | "waves"
  | "wind"
  | "zap";

interface WorkflowMeta {
  defaultIcon: WorkflowLoaderIcon;
  defaultTitle: string;
  defaultLabel: string;
  defaultHint?: string;
  defaultSteps: readonly string[];
  animationName: string;
  inlineSpin: string;
  inlinePulse: string;
}

const WORKFLOW_META: Record<WorkflowLoaderVariant, WorkflowMeta> = {
  primary: {
    defaultIcon: "sparkles",
    defaultTitle: "Initializing Workspace",
    defaultLabel: "Workspace initialization in progress",
    defaultSteps: [
      "Loading core configuration...",
      "Synchronizing design tokens...",
      "Hydrating workspace state...",
    ],
    animationName: "Triple Gyro",
    inlineSpin: "1.15s",
    inlinePulse: "0.9s",
  },
  secondary: {
    defaultIcon: "layers",
    defaultTitle: "Preparing Layers",
    defaultLabel: "Preparing secondary layers",
    defaultSteps: [
      "Stacking base surfaces...",
      "Aligning structural guides...",
      "Caching component tree...",
    ],
    animationName: "Corner Brackets",
    inlineSpin: "1.45s",
    inlinePulse: "1.1s",
  },
  success: {
    defaultIcon: "rocket",
    defaultTitle: "Deploying Project",
    defaultLabel: "Deployment in progress",
    defaultSteps: [
      "Building production bundle...",
      "Running health checks...",
      "Provisioning edge nodes...",
      "Propagating to CDN...",
      "Finalizing deployment...",
    ],
    animationName: "Launch Beacon",
    inlineSpin: "1.2s",
    inlinePulse: "0.85s",
  },
  warning: {
    defaultIcon: "database",
    defaultTitle: "Migrating Database",
    defaultLabel: "Database migration in progress",
    defaultHint: "Keep this tab open until it finishes",
    defaultSteps: [
      "Locking write access...",
      "Backing up current schema...",
      "Applying migrations...",
      "Verifying data integrity...",
      "Releasing locks...",
    ],
    animationName: "Radar Sweep",
    inlineSpin: "1.5s",
    inlinePulse: "1.05s",
  },
  info: {
    defaultIcon: "radio",
    defaultTitle: "Syncing Telemetry",
    defaultLabel: "Telemetry synchronization in progress",
    defaultSteps: [
      "Opening signal channel...",
      "Streaming cluster metrics...",
      "Reconciling live state...",
    ],
    animationName: "Sonar Pulse",
    inlineSpin: "1.4s",
    inlinePulse: "1s",
  },
  destructive: {
    defaultIcon: "flame",
    defaultTitle: "Purging Cloud Assets",
    defaultLabel: "Destructive purge in progress",
    defaultSteps: [
      "Purging database relations...",
      "Revoking sessions & tokens...",
      "Clearing search index...",
      "Wiping cloud storage...",
      "Finalizing erasure...",
    ],
    animationName: "Alert Guard",
    inlineSpin: "0.9s",
    inlinePulse: "0.65s",
  },
  rose: {
    defaultIcon: "flower",
    defaultTitle: "Curating Collection",
    defaultLabel: "Curating collection",
    defaultSteps: [
      "Indexing saved items...",
      "Scoring visual harmony...",
      "Updating gallery feed...",
    ],
    animationName: "Petal Bloom",
    inlineSpin: "1.35s",
    inlinePulse: "0.95s",
  },
  orange: {
    defaultIcon: "wind",
    defaultTitle: "Compiling Pipeline",
    defaultLabel: "Compiling build pipeline",
    defaultSteps: [
      "Spinning worker pool...",
      "Compiling task graph...",
      "Bundling artifacts...",
    ],
    animationName: "Turbine Blades",
    inlineSpin: "0.95s",
    inlinePulse: "0.75s",
  },
  amber: {
    defaultIcon: "sun",
    defaultTitle: "Indexing Search",
    defaultLabel: "Indexing search catalog",
    defaultSteps: [
      "Scanning documents...",
      "Building inverted index...",
      "Warming query cache...",
    ],
    animationName: "Solar Dial",
    inlineSpin: "1.4s",
    inlinePulse: "1s",
  },
  gold: {
    defaultIcon: "orbit",
    defaultTitle: "Minting Snapshot",
    defaultLabel: "Creating immutable snapshot",
    defaultSteps: [
      "Signing archive manifest...",
      "Sealing checksum tree...",
      "Archiving snapshot...",
    ],
    animationName: "Orbital Halos",
    inlineSpin: "1.3s",
    inlinePulse: "0.9s",
  },
  olive: {
    defaultIcon: "diamond",
    defaultTitle: "Archiving Logs",
    defaultLabel: "Archiving system logs",
    defaultSteps: [
      "Compacting older segments...",
      "Writing cold storage...",
      "Verifying retention policy...",
    ],
    animationName: "Diamond Matrix",
    inlineSpin: "1.6s",
    inlinePulse: "1.15s",
  },
  emerald: {
    defaultIcon: "shield",
    defaultTitle: "Verifying Signatures",
    defaultLabel: "Verifying cryptographic signatures",
    defaultSteps: [
      "Fetching trusted keys...",
      "Validating bundle hashes...",
      "Recording attestation...",
    ],
    animationName: "Dual Vortex",
    inlineSpin: "1.15s",
    inlinePulse: "0.85s",
  },
  teal: {
    defaultIcon: "waves",
    defaultTitle: "Replicating Regions",
    defaultLabel: "Replicating across regions",
    defaultSteps: [
      "Syncing primary replica...",
      "Catching up followers...",
      "Balancing read traffic...",
    ],
    animationName: "Wave Satellites",
    inlineSpin: "1.25s",
    inlinePulse: "0.95s",
  },
  cyan: {
    defaultIcon: "compass",
    defaultTitle: "Scanning Endpoints",
    defaultLabel: "Scanning edge endpoints",
    defaultSteps: [
      "Probing latency routes...",
      "Tracing active nodes...",
      "Updating edge map...",
    ],
    animationName: "Phase Scanner",
    inlineSpin: "1.1s",
    inlinePulse: "0.8s",
  },
  indigo: {
    defaultIcon: "hexagon",
    defaultTitle: "Running Analytics",
    defaultLabel: "Running analytics job",
    defaultSteps: [
      "Aggregating event streams...",
      "Computing cohort windows...",
      "Publishing rollup...",
    ],
    animationName: "Hex Lattice",
    inlineSpin: "1.35s",
    inlinePulse: "0.95s",
  },
  violet: {
    defaultIcon: "zap",
    defaultTitle: "Synthesizing Vectors",
    defaultLabel: "Synthesizing vector embeddings",
    defaultSteps: [
      "Tokenizing batch payloads...",
      "Projecting latent space...",
      "Normalizing index...",
    ],
    animationName: "Gravity Orbits",
    inlineSpin: "1.2s",
    inlinePulse: "0.85s",
  },
  fuchsia: {
    defaultIcon: "activity",
    defaultTitle: "Processing Media",
    defaultLabel: "Processing media assets",
    defaultSteps: [
      "Transcoding keyframes...",
      "Generating adaptive tiers...",
      "Uploading thumbnails...",
    ],
    animationName: "Prism Shutter",
    inlineSpin: "1.05s",
    inlinePulse: "0.8s",
  },
  neutral: {
    defaultIcon: "info",
    defaultTitle: "Loading Task",
    defaultLabel: "Task in progress",
    defaultSteps: [
      "Preparing resources...",
      "Executing operation...",
      "Wrapping up...",
    ],
    animationName: "Minimal Track",
    inlineSpin: "1.4s",
    inlinePulse: "1.1s",
  },
};

const ICON_MAP = {
  activity: Activity,
  alert: AlertOctagon,
  compass: Compass,
  database: Database,
  diamond: Diamond,
  flame: Flame,
  flower: Flower2,
  hexagon: Hexagon,
  info: Info,
  layers: Layers,
  orbit: Orbit,
  radio: Radio,
  rocket: Rocket,
  shield: Shield,
  sparkles: Sparkles,
  sun: Sun,
  trash: Trash2,
  waves: Waves,
  wind: Wind,
  zap: Zap,
} as const;

export interface WorkflowLoaderProps extends Omit<
  React.ComponentProps<"div">,
  "children" | "color" | "title"
> {
  /**
   * Role-based workflow variant — each of the 17 color roles plus `"neutral"`
   * has its own distinct signature ring animation, icon, and step cadence.
   * @defaultValue "success"
   */
  variant?: WorkflowLoaderVariant | undefined;
  /**
   * Display mode: compact 20px inline indicator or full overlay workflow status.
   * @defaultValue "overlay"
   */
  mode?: WorkflowLoaderMode | undefined;
  /** Optional headline override displayed beneath the animated graphic. */
  title?: string | undefined;
  /** Optional caution notice rendered beneath the status step. */
  hint?: string | undefined;
  /** Sequential status steps cycled during overlay mode. */
  steps?: readonly string[] | undefined;
  /** Rotation step interval in milliseconds. @defaultValue 1200 */
  stepInterval?: number | undefined;
  /** Optional center icon override in overlay mode. */
  icon?: WorkflowLoaderIcon | undefined;
  /** Toggle cycling status step text in overlay mode. @defaultValue true */
  showSteps?: boolean | undefined;
  /** Optional color override (defaults to matching `variant`). */
  color?: LoaderEffectColor | undefined;
  /** Accessible status label announced to assistive technology. */
  label?: string | undefined;
}

interface OrbitProps {
  variant: WorkflowLoaderVariant;
  base: string;
  ink: string;
  subtle: string;
  reduceMotion: boolean;
}

function WorkflowOrbit({
  variant,
  base,
  ink,
  subtle,
  reduceMotion,
}: OrbitProps) {
  const spin = (dur: string, reverse = false) =>
    reduceMotion
      ? undefined
      : cn(reverse ? "zen-loader-conic-reverse" : "zen-loader-conic");

  const mix = (pct: number) =>
    `color-mix(in oklab, ${base} ${pct}%, transparent)`;

  switch (variant) {
    case "primary":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("1.4s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.4s",
                borderTopColor: base,
                borderBottomColor: mix(40),
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-1.5 rounded-full border-2 border-transparent",
              spin("1.9s", true),
            )}
            style={
              {
                "--loader-spin-duration": "1.9s",
                borderLeftColor: ink,
                borderRightColor: mix(50),
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-3.5 rounded-full border border-transparent",
              spin("1.1s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.1s",
                borderTopColor: base,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 flex items-start justify-center",
              spin("2.6s"),
            )}
            style={{ "--loader-spin-duration": "2.6s" } as React.CSSProperties}
          >
            <div
              className="size-1.5 rounded-full"
              style={{ backgroundColor: base }}
            />
          </div>
        </>
      );

    case "secondary":
      return (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={cn(
              "pointer-events-none absolute -inset-1 size-full",
              spin("4.2s"),
            )}
            style={
              {
                color: base,
                "--loader-spin-duration": "4.2s",
              } as React.CSSProperties
            }
          >
            <path
              d="M12 28 L12 12 L28 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M72 12 L88 12 L88 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M88 72 L88 88 L72 88"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M28 88 L12 88 L12 72"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </svg>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2.5 rounded-full border-2 border-dashed",
              !reduceMotion && "zen-loader-dash-reverse",
            )}
            style={
              {
                "--dash-duration": "5.2s",
                borderColor: mix(48),
              } as React.CSSProperties
            }
          />
        </>
      );

    case "success":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed",
              !reduceMotion && "zen-loader-dash-reverse",
            )}
            style={
              {
                "--dash-duration": "4s",
                borderColor: mix(32),
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("1.2s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.2s",
                borderTopColor: base,
                borderRightColor: ink,
                boxShadow: `0 0 12px ${mix(50)}`,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2 rounded-full border-2 border-transparent",
              spin("1.8s", true),
            )}
            style={
              {
                "--loader-spin-duration": "1.8s",
                borderBottomColor: base,
                borderLeftColor: ink,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-3 flex items-start justify-center",
              spin("2.2s"),
            )}
            style={{ "--loader-spin-duration": "2.2s" } as React.CSSProperties}
          >
            <div
              className="size-2 rounded-full"
              style={{
                backgroundColor: base,
                boxShadow: `0 0 8px ${mix(78)}`,
              }}
            />
          </div>
        </>
      );

    case "warning":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 overflow-hidden rounded-full",
              !reduceMotion && "zen-loader-radar",
            )}
            style={
              { "--radar-duration": "2.4s", color: base } as React.CSSProperties
            }
          >
            <svg viewBox="0 0 100 100" className="size-full">
              <path
                d="M50 50 L50 0 A50 50 0 0 0 3 31 Z"
                fill="currentColor"
                opacity="0.08"
              />
              <path
                d="M50 50 L50 0 A50 50 0 0 0 15 15 Z"
                fill="currentColor"
                opacity="0.16"
              />
              <path
                d="M50 50 L50 0 A50 50 0 0 0 32 3 Z"
                fill="currentColor"
                opacity="0.28"
              />
            </svg>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute"
            style={{
              inset: "-0.45rem",
              width: "calc(100% + 0.9rem)",
              height: "calc(100% + 0.9rem)",
              color: base,
            }}
          >
            <line
              x1="50"
              y1="1"
              x2="50"
              y2="7"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="50"
              y1="93"
              x2="50"
              y2="99"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="1"
              y1="50"
              x2="7"
              y2="50"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
            <line
              x1="93"
              y1="50"
              x2="99"
              y2="50"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              opacity="0.6"
            />
          </svg>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed",
              !reduceMotion && "zen-loader-dash",
            )}
            style={
              {
                "--dash-duration": "6s",
                borderColor: mix(34),
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("1.4s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.4s",
                borderTopColor: base,
                borderRightColor: ink,
              } as React.CSSProperties
            }
          />
        </>
      );

    case "info":
      return (
        <>
          {!reduceMotion && (
            <>
              <div
                aria-hidden="true"
                className="zen-loader-sonar pointer-events-none absolute inset-2 rounded-full border-2"
                style={{ borderColor: mix(55) }}
              />
              <div
                aria-hidden="true"
                className="zen-loader-sonar pointer-events-none absolute inset-2 rounded-full border"
                style={{ borderColor: mix(40), animationDelay: "0.8s" }}
              />
            </>
          )}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border",
            )}
            style={{ borderColor: mix(28) }}
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2 rounded-full border-2 border-transparent",
              spin("1.6s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.6s",
                borderTopColor: base,
                borderLeftColor: ink,
              } as React.CSSProperties
            }
          />
        </>
      );

    case "destructive":
      return (
        <>
          {!reduceMotion && (
            <div
              aria-hidden="true"
              className="zen-loader-ping-ring pointer-events-none absolute inset-3 rounded-full border"
              style={{ borderColor: mix(56) }}
            />
          )}
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2 border-dashed",
              !reduceMotion && "zen-loader-dash-reverse",
            )}
            style={
              {
                "--dash-duration": "2.4s",
                borderColor: mix(46),
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("0.95s"),
            )}
            style={
              {
                "--loader-spin-duration": "0.95s",
                borderTopColor: base,
                borderBottomColor: base,
                boxShadow: `0 0 12px ${mix(52)}`,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2.5 rounded-full border-2 border-transparent",
              spin("1.35s", true),
            )}
            style={
              {
                "--loader-spin-duration": "1.35s",
                borderLeftColor: ink,
                borderRightColor: ink,
              } as React.CSSProperties
            }
          />
        </>
      );

    case "rose":
      return (
        <div
          aria-hidden="true"
          className={cn("pointer-events-none absolute inset-0", spin("4.8s"))}
          style={{ "--loader-spin-duration": "4.8s" } as React.CSSProperties}
        >
          {[0, 60, 120, 180, 240, 300].map((deg, idx) => (
            <div
              key={deg}
              className="absolute top-0 left-1/2 -ml-1.5"
              style={{
                width: "12px",
                height: "12px",
                transformOrigin: "6px 48px",
                transform: `rotate(${deg}deg)`,
              }}
            >
              <div
                className={cn(
                  "size-full rounded-full",
                  !reduceMotion && "zen-loader-core-pulse",
                )}
                style={
                  {
                    backgroundColor: mix(idx % 2 === 0 ? 85 : 52),
                    animationDelay: `${idx * 0.18}s`,
                    "--loader-pulse-duration": "1.2s",
                  } as React.CSSProperties
                }
              />
            </div>
          ))}
        </div>
      );

    case "orange":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border border-dashed",
              !reduceMotion && "zen-loader-dash",
            )}
            style={
              {
                "--dash-duration": "5s",
                borderColor: mix(38),
              } as React.CSSProperties
            }
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={cn(
              "pointer-events-none absolute inset-0 size-full",
              spin("1.3s"),
            )}
            style={
              {
                color: base,
                "--loader-spin-duration": "1.3s",
              } as React.CSSProperties
            }
          >
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <line
                key={deg}
                x1="50"
                y1="6"
                x2="50"
                y2="22"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
                opacity={0.28 + (i / 8) * 0.72}
                transform={`rotate(${deg} 50 50)`}
              />
            ))}
          </svg>
        </>
      );

    case "amber":
      return (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 size-full"
            style={{ color: base }}
          >
            {Array.from({ length: 12 }, (_, i) => (
              <line
                key={i}
                x1="50"
                y1="4"
                x2="50"
                y2={i % 3 === 0 ? "13" : "9"}
                stroke="currentColor"
                strokeWidth={i % 3 === 0 ? "2.6" : "1.5"}
                strokeLinecap="round"
                opacity={i % 3 === 0 ? "0.7" : "0.35"}
                transform={`rotate(${i * 30} 50 50)`}
              />
            ))}
          </svg>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-1.5 rounded-full border-2 border-transparent",
              spin("2s"),
            )}
            style={
              {
                "--loader-spin-duration": "2s",
                borderTopColor: base,
                borderRightColor: mix(55),
              } as React.CSSProperties
            }
          />
        </>
      );

    case "gold":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2",
              !reduceMotion && "zen-loader-tilt-a",
            )}
            style={{ borderColor: mix(68) }}
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2",
              !reduceMotion && "zen-loader-tilt-b",
            )}
            style={{ borderColor: mix(44) }}
          />
        </>
      );

    case "olive":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2 rounded-lg border-2",
              !reduceMotion && "zen-loader-square-spin",
            )}
            style={
              {
                borderColor: mix(70),
                "--loader-spin-duration": "3.2s",
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-2 rounded-lg border border-dashed",
              !reduceMotion && "zen-loader-conic-reverse",
            )}
            style={
              {
                borderColor: mix(45),
                "--loader-spin-duration": "4.8s",
              } as React.CSSProperties
            }
          />
        </>
      );

    case "emerald":
      return (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={cn(
              "pointer-events-none absolute inset-0 size-full",
              spin("1.6s"),
            )}
            style={
              {
                color: base,
                "--loader-spin-duration": "1.6s",
              } as React.CSSProperties
            }
          >
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeDasharray="65 76"
            />
            <circle
              cx="50"
              cy="50"
              r="34"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="48 58"
              opacity="0.55"
            />
          </svg>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2 border-transparent",
              spin("2.2s", true),
            )}
            style={
              {
                "--loader-spin-duration": "2.2s",
                borderBottomColor: ink,
              } as React.CSSProperties
            }
          />
        </>
      );

    case "teal":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 rounded-full border"
            style={{ borderColor: mix(26) }}
          />
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 flex items-start justify-center",
                spin("1.8s"),
              )}
              style={
                {
                  "--loader-spin-duration": "1.8s",
                  animationDelay: `${i * -0.18}s`,
                } as React.CSSProperties
              }
            >
              <div
                className="rounded-full"
                style={{
                  width: `${9 - i * 2}px`,
                  height: `${9 - i * 2}px`,
                  backgroundColor: mix(95 - i * 24),
                }}
              />
            </div>
          ))}
        </>
      );

    case "cyan":
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-1 overflow-hidden rounded-full border"
            style={{ borderColor: mix(38) }}
          >
            {!reduceMotion && (
              <>
                <div
                  className="zen-loader-scan-y absolute inset-x-0 h-0.5"
                  style={{ backgroundColor: base }}
                />
                <div
                  className="zen-loader-scan-x absolute inset-y-0 w-0.5"
                  style={{ backgroundColor: mix(62) }}
                />
              </>
            )}
          </div>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("2.2s"),
            )}
            style={
              {
                "--loader-spin-duration": "2.2s",
                borderTopColor: base,
                borderBottomColor: ink,
              } as React.CSSProperties
            }
          />
        </>
      );

    case "indigo":
      return (
        <>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={cn(
              "pointer-events-none absolute -inset-1 size-full",
              spin("4.4s"),
            )}
            style={
              {
                color: base,
                "--loader-spin-duration": "4.4s",
              } as React.CSSProperties
            }
          >
            <polygon
              points="50,4 90,27 90,73 50,96 10,73 10,27"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            className={cn(
              "pointer-events-none absolute inset-2 size-full",
              spin("3s", true),
            )}
            style={
              {
                color: ink,
                inset: "10%",
                width: "80%",
                height: "80%",
                "--loader-spin-duration": "3s",
              } as React.CSSProperties
            }
          >
            <polygon
              points="50,10 88,78 12,78"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
              opacity="0.65"
            />
          </svg>
        </>
      );

    case "violet":
      return (
        <>
          {[
            { inset: "-4px", dur: "1.3s", dot: 7, opacity: 95 },
            { inset: "6px", dur: "2.1s", dot: 5, opacity: 72 },
            { inset: "15px", dur: "2.9s", dot: 4, opacity: 52 },
          ].map((orbit) => (
            <div
              key={orbit.inset}
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute flex items-start justify-center rounded-full border",
                spin(orbit.dur),
              )}
              style={
                {
                  inset: orbit.inset,
                  borderColor: mix(22),
                  "--loader-spin-duration": orbit.dur,
                } as React.CSSProperties
              }
            >
              <div
                className="-mt-1 rounded-full"
                style={{
                  width: `${orbit.dot}px`,
                  height: `${orbit.dot}px`,
                  backgroundColor: mix(orbit.opacity),
                  boxShadow: `0 0 8px ${mix(65)}`,
                }}
              />
            </div>
          ))}
        </>
      );

    case "fuchsia":
      return (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute -inset-1 rounded-full border-2 border-transparent",
              spin("1.2s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.2s",
                borderTopColor: base,
                borderBottomColor: base,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-1.5 rounded-full border-2 border-transparent",
              spin("1.2s", true),
            )}
            style={
              {
                "--loader-spin-duration": "1.2s",
                borderLeftColor: ink,
                borderRightColor: ink,
              } as React.CSSProperties
            }
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-full"
            style={{ backgroundColor: subtle, opacity: 0.45 }}
          />
        </>
      );

    case "neutral":
    default:
      return (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full border-2"
            style={{ borderColor: mix(20) }}
          />
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 rounded-full border-2 border-transparent",
              spin("1.4s"),
            )}
            style={
              {
                "--loader-spin-duration": "1.4s",
                borderTopColor: base,
              } as React.CSSProperties
            }
          />
        </>
      );
  }
}

/**
 * WorkflowLoader: Unified semantic & categorical workflow loader where each
 * of the 17 color roles plus `"neutral"` carries its own distinct ring/orbital
 * animation motif, icon, step cycling transition, and inline/overlay mode.
 */
export function WorkflowLoader({
  variant = "success",
  mode = "overlay",
  title,
  hint,
  icon,
  steps,
  stepInterval = 1200,
  showSteps = true,
  color,
  label,
  className,
  style,
  ref,
  ...props
}: WorkflowLoaderProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const meta = WORKFLOW_META[variant] ?? WORKFLOW_META.success;
  const resolvedColor: LoaderEffectColor = color ?? variant;
  const resolvedIcon = icon ?? meta.defaultIcon;
  const resolvedTitle = title ?? meta.defaultTitle;
  const resolvedHint = hint !== undefined ? hint : meta.defaultHint;
  const resolvedSteps = steps ?? meta.defaultSteps;
  const resolvedLabel = label ?? meta.defaultLabel;
  const tokens = resolveLoaderColorTokens(resolvedColor, variant);

  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    if (
      reduceMotion ||
      mode === "inline" ||
      !showSteps ||
      resolvedSteps.length < 2
    ) {
      return;
    }
    const safeInterval = Math.max(100, stepInterval);
    const interval = setInterval(() => {
      if (typeof document !== "undefined" && document.hidden) return;
      setStepIndex((prev) => (prev + 1) % resolvedSteps.length);
    }, safeInterval);
    return () => clearInterval(interval);
  }, [reduceMotion, mode, showSteps, resolvedSteps.length, stepInterval]);

  const IconComp = ICON_MAP[resolvedIcon];
  const safeIndex = stepIndex % Math.max(resolvedSteps.length, 1);
  const currentStep = resolvedSteps[safeIndex];

  if (mode === "inline") {
    return (
      <div
        ref={ref}
        role="status"
        aria-label={resolvedLabel}
        data-slot="loader"
        data-effect="workflow"
        data-variant={variant}
        data-mode="inline"
        data-color={resolvedColor}
        className={cn(
          "relative inline-flex size-5 shrink-0 items-center justify-center select-none",
          className,
        )}
        style={style}
        {...props}
      >
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full border-2 border-transparent opacity-90",
            !reduceMotion && "zen-loader-conic",
          )}
          style={
            {
              "--loader-spin-duration": meta.inlineSpin,
              borderTopColor: tokens.base,
              borderRightColor:
                variant === "destructive" ? "transparent" : tokens.ink,
              borderBottomColor:
                variant === "destructive" ? tokens.ink : "transparent",
            } as React.CSSProperties
          }
        />
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none size-2 rounded-full",
            !reduceMotion && "zen-loader-core-pulse-sm",
          )}
          style={
            {
              "--loader-pulse-duration": meta.inlinePulse,
              backgroundColor: tokens.base,
              boxShadow: `0 0 8px color-mix(in oklab, ${tokens.base} 70%, transparent)`,
            } as React.CSSProperties
          }
        />
        <Typography as="span" className="sr-only">
          {resolvedLabel}
        </Typography>
      </div>
    );
  }

  const iconStepAnimation =
    reduceMotion || !showSteps
      ? false
      : variant === "success"
        ? { y: [2.5, -2.5, 0], scale: [0.95, 1.06, 1] }
        : variant === "destructive"
          ? { x: [0, -2, 2, -1, 0], scale: [1, 1.06, 1] }
          : { scale: [0.95, 1.05, 1], opacity: [0.85, 1, 1] };

  return (
    <div
      ref={ref}
      role="status"
      aria-label={resolvedLabel}
      data-slot="loader"
      data-effect="workflow"
      data-variant={variant}
      data-mode="overlay"
      data-color={resolvedColor}
      className={cn(
        "flex flex-col items-center justify-center gap-5 px-4 py-6 text-center select-none",
        className,
      )}
      style={style}
      {...props}
    >
      <div className="relative flex size-24 items-center justify-center">
        {/* Soft role-tinted breathing halo */}
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 rounded-full blur-xl",
            variant === "neutral" ? "opacity-25" : "opacity-40",
            !reduceMotion && "zen-loader-core-pulse",
          )}
          style={
            {
              "--loader-pulse-duration":
                variant === "destructive" ? "1.1s" : "2.2s",
              backgroundColor: tokens.subtle,
            } as React.CSSProperties
          }
        />

        {/* Bespoke role-specific ring / orbital animation */}
        <WorkflowOrbit
          variant={variant}
          base={tokens.base}
          ink={tokens.ink}
          subtle={tokens.subtle}
          reduceMotion={reduceMotion}
        />

        {/* Center icon well */}
        <motion.div
          key={reduceMotion ? "static" : `${variant}-${safeIndex}`}
          aria-hidden="true"
          animate={iconStepAnimation}
          transition={{ duration: variant === "destructive" ? 0.36 : 0.42 }}
          className={cn(
            "z-raised relative flex size-10 items-center justify-center rounded-full border",
            !reduceMotion && "zen-loader-core-pulse",
          )}
          style={
            {
              "--loader-pulse-duration":
                variant === "destructive" ? "0.95s" : "1.8s",
              backgroundColor: `color-mix(in oklab, ${tokens.subtle} 70%, transparent)`,
              borderColor: `color-mix(in oklab, ${tokens.base} 34%, transparent)`,
              color: tokens.ink,
            } as MotionStyle
          }
        >
          <IconComp aria-hidden="true" className="size-5" />
        </motion.div>
      </div>

      <div className="max-w-xs space-y-1.5">
        <Typography
          variant="label"
          className="text-foreground-emphasis block text-base font-semibold"
        >
          {resolvedTitle}
        </Typography>

        {showSteps && resolvedSteps.length > 0 && (
          <div className="flex h-6 items-center justify-center">
            <motion.div
              key={reduceMotion ? 0 : `${variant}-${safeIndex}`}
              initial={reduceMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={reduceMotion ? { duration: 0 } : { duration: 0.25 }}
            >
              <Typography
                variant="caption"
                className="font-mono text-xs"
                style={{ color: tokens.ink }}
              >
                {reduceMotion ? resolvedSteps[0] : currentStep}
              </Typography>
            </motion.div>
          </div>
        )}

        {resolvedHint && (
          <Typography
            variant="caption"
            className="text-foreground-subtle mt-1 block text-xs"
          >
            {resolvedHint}
          </Typography>
        )}
      </div>
    </div>
  );
}

export default WorkflowLoader;
