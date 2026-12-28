import {
  AlertCircle,
  AlertTriangle,
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Compass,
  Info,
  Layers,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  MORPH_TOAST_COLORS,
  MorphToast,
  type MorphToastAutopilot,
  type MorphToastColor,
  type MorphToastState,
} from "../../widgets/morph-toast";
import { toast, Toaster } from "../../index";
import type { ToastPosition, ToastVariant } from "../../types";

const VARIANTS: readonly ToastVariant[] = [
  "subtle",
  "tint",
  "glass",
  "left-accent",
  "solid",
];

const SURFACE_PREVIEW_TIERS: ReadonlyArray<{
  variant: ToastVariant;
  label: string;
  tone: MorphToastColor;
  title: string;
  description: string;
}> = [
  {
    variant: "subtle",
    label: "Tier 1: Subtle",
    tone: "success",
    title: "Subtle Pill",
    description: "Pure popover float with crisp semantic role accents.",
  },
  {
    variant: "tint",
    label: "Tier 2: Tint",
    tone: "primary",
    title: "Tinted Wash",
    description: "14% role wash blended cleanly into the gooey silhouette.",
  },
  {
    variant: "glass",
    label: "Tier 3: Glass",
    tone: "violet",
    title: "Glass Glow",
    description: "Diagonal 135° gradient fill with ambient role halo.",
  },
  {
    variant: "left-accent",
    label: "Left Accent",
    tone: "amber",
    title: "Accent Stripe",
    description: "Popover body paired with a 4px vertical role stripe.",
  },
  {
    variant: "solid",
    label: "Solid Fill",
    tone: "teal",
    title: "Solid Pill",
    description: "High-contrast role fill with matched foreground ink.",
  },
];

const STATES: readonly MorphToastState[] = [
  "loading",
  "success",
  "error",
  "warning",
  "info",
  "action",
];

interface MorphColorDef {
  tone: MorphToastColor;
  label: string;
  title: string;
  description: string;
  actionLabel: string;
  renderIcon: () => ReactNode;
}

const MORPH_COLOR_DEFS: readonly MorphColorDef[] = [
  {
    tone: "neutral",
    label: "Neutral",
    title: "Session exported",
    description: "Diagnostic trace saved locally to workspace logs.",
    actionLabel: "Open Path",
    renderIcon: () => (
      <Terminal
        aria-hidden="true"
        className="text-foreground-muted size-4 shrink-0"
      />
    ),
  },
  {
    tone: "primary",
    label: "Primary",
    title: "Deployment live",
    description: "Production traffic shifted to release candidate 418.",
    actionLabel: "Open Trace",
    renderIcon: () => (
      <Zap aria-hidden="true" className="text-primary-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "secondary",
    label: "Secondary",
    title: "Snapshot verified",
    description: "Daily database backup passed SHA-256 checksum validation.",
    actionLabel: "Audit Log",
    renderIcon: () => (
      <ShieldCheck
        aria-hidden="true"
        className="text-secondary-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "success",
    label: "Success",
    title: "Cluster synchronized",
    description: "All 48 edge compute nodes acknowledged v2.9.1 within 14ms.",
    actionLabel: "View Nodes",
    renderIcon: () => (
      <CheckCircle2
        aria-hidden="true"
        className="text-success-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "warning",
    label: "Warning",
    title: "Memory threshold",
    description: "Indexing worker heap reached 88% capacity on pod 4.",
    actionLabel: "Flush Cache",
    renderIcon: () => (
      <AlertTriangle
        aria-hidden="true"
        className="text-warning-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "destructive",
    label: "Destructive",
    title: "Replica heartbeat lost",
    description: "Read replica us-east-2 missed 3 consecutive health checks.",
    actionLabel: "Failover Now",
    renderIcon: () => (
      <AlertCircle
        aria-hidden="true"
        className="text-destructive-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "info",
    label: "Info",
    title: "Runtime patched",
    description: "Rolling update scheduled for zero-downtime swap.",
    actionLabel: "Changelog",
    renderIcon: () => (
      <Info aria-hidden="true" className="text-info-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "violet",
    label: "Violet",
    title: "Embeddings indexed",
    description: "42,000 semantic vectors quantized into HNSW graph in 240ms.",
    actionLabel: "Inspect Index",
    renderIcon: () => (
      <Sparkles
        aria-hidden="true"
        className="text-violet-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "rose",
    label: "Rose",
    title: "Item favorited",
    description: "Pinned to your curated workspace collection.",
    actionLabel: "View List",
    renderIcon: () => (
      <Sparkles aria-hidden="true" className="text-rose-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "orange",
    label: "Orange",
    title: "Build queued",
    description: "Pipeline 412 waiting for an available runner.",
    actionLabel: "View Queue",
    renderIcon: () => (
      <Clock aria-hidden="true" className="text-orange-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "amber",
    label: "Amber",
    title: "Streak reached",
    description: "14 consecutive green deployments completed.",
    actionLabel: "Summary",
    renderIcon: () => (
      <Zap aria-hidden="true" className="text-amber-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "gold",
    label: "Gold",
    title: "Tier unlocked",
    description: "Priority workspace compute quota is now active.",
    actionLabel: "Details",
    renderIcon: () => (
      <Sparkles aria-hidden="true" className="text-gold-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "olive",
    label: "Olive",
    title: "Archive compacted",
    description: "Reclaimed 1.8 GB across cold snapshot partitions.",
    actionLabel: "Storage",
    renderIcon: () => (
      <Layers aria-hidden="true" className="text-olive-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "emerald",
    label: "Emerald",
    title: "Checks passed",
    description: "Zero regressions detected across 248 unit suites.",
    actionLabel: "Report",
    renderIcon: () => (
      <CheckCircle2
        aria-hidden="true"
        className="text-emerald-ink size-4 shrink-0"
      />
    ),
  },
  {
    tone: "teal",
    label: "Teal",
    title: "Stream connected",
    description: "Live telemetry WebSocket channel synchronized.",
    actionLabel: "Monitor",
    renderIcon: () => (
      <Loader2 aria-hidden="true" className="text-teal-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "cyan",
    label: "Cyan",
    title: "Cache warmed",
    description: "99.4% hit rate established across edge POPs.",
    actionLabel: "Metrics",
    renderIcon: () => (
      <RotateCcw aria-hidden="true" className="text-cyan-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "indigo",
    label: "Indigo",
    title: "Batch complete",
    description: "120k analytics events processed and materialized.",
    actionLabel: "Explore",
    renderIcon: () => (
      <Layers aria-hidden="true" className="text-indigo-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    title: "Render exported",
    description: "4K asset bundle packaged and ready to download.",
    actionLabel: "Download",
    renderIcon: () => (
      <Sparkles
        aria-hidden="true"
        className="text-fuchsia-ink size-4 shrink-0"
      />
    ),
  },
];

const POSITION_ITEMS: ReadonlyArray<{
  position: ToastPosition;
  label: string;
  note: string;
  renderIcon: () => ReactNode;
}> = [
  {
    position: "top-left",
    label: "Top Left",
    note: "Pill left · Expands down",
    renderIcon: () => <ArrowUpLeft aria-hidden="true" className="size-4" />,
  },
  {
    position: "top-center",
    label: "Top Center",
    note: "Pill centered · Expands down",
    renderIcon: () => <Compass aria-hidden="true" className="size-4" />,
  },
  {
    position: "top-right",
    label: "Top Right",
    note: "Pill right · Expands down",
    renderIcon: () => <ArrowUpRight aria-hidden="true" className="size-4" />,
  },
  {
    position: "bottom-left",
    label: "Bottom Left",
    note: "Pill left · Expands up",
    renderIcon: () => <ArrowDownLeft aria-hidden="true" className="size-4" />,
  },
  {
    position: "bottom-center",
    label: "Bottom Center",
    note: "Pill centered · Expands up",
    renderIcon: () => <Compass aria-hidden="true" className="size-4" />,
  },
  {
    position: "bottom-right",
    label: "Bottom Right",
    note: "Pill right · Expands up",
    renderIcon: () => <ArrowDownRight aria-hidden="true" className="size-4" />,
  },
];

const POSITIONS: readonly ToastPosition[] = POSITION_ITEMS.map(
  (item) => item.position,
);

const MATRIX_TOASTER_ID = "morph-showcase-matrix";
const POSITIONS_TOASTER_ID = "morph-showcase-positions";
const PROMISE_TOASTER_ID = "morph-showcase-promises";

function triggerLiveMorph(opts: {
  id?: string | number;
  toasterId: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
  tone?: MorphToastColor;
  state?: MorphToastState;
  position?: ToastPosition;
  duration?: number;
  roundness?: number;
  autopilot?: MorphToastAutopilot;
  actionLabel?: string;
  onAction?: () => void;
  refreshKey?: string;
}) {
  return toast.custom(
    (toastId) => (
      <MorphToast
        id={toastId}
        title={opts.title}
        description={opts.description}
        variant={opts.variant ?? "tint"}
        color={opts.tone}
        state={opts.state}
        position={opts.position}
        duration={opts.duration ?? 6500}
        roundness={opts.roundness}
        autopilot={opts.autopilot ?? true}
        refreshKey={opts.refreshKey}
        action={
          opts.actionLabel
            ? {
                label: opts.actionLabel,
                onClick: () => opts.onAction?.(),
              }
            : undefined
        }
        onDismiss={() => toast.dismiss(toastId)}
      />
    ),
    {
      ...(opts.id !== undefined ? { id: opts.id } : {}),
      toasterId: opts.toasterId,
      ...(opts.position !== undefined ? { position: opts.position } : {}),
      duration: opts.duration ?? 6500,
      className: "zen-morph-toast-item",
    },
  );
}

function MorphTiersMatrixStage() {
  const triggerForColor = (variant: ToastVariant, def: MorphColorDef) => {
    triggerLiveMorph({
      toasterId: MATRIX_TOASTER_ID,
      title: def.title,
      description: def.description,
      variant,
      tone: def.tone,
      duration: 7000,
      actionLabel: def.actionLabel,
      onAction: () =>
        triggerLiveMorph({
          toasterId: MATRIX_TOASTER_ID,
          title: `Executed ${def.actionLabel}`,
          description: `Action triggered from ${def.label} (${variant}).`,
          variant,
          tone: "info",
          state: "info",
        }),
    });
  };

  return (
    <Stage
      category="Surfaces"
      subtitle="5 surface tiers × 18 color roles"
      title="Surface tiers & full color trigger matrix"
      description="Inline previews for subtle, tint, glass, left-accent, and solid surface tiers paired with a live trigger matrix across neutral and all 17 semantic and categorical roles."
      specs={[
        "subtle | tint | glass",
        "left-accent | solid",
        "17 roles + neutral",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Toaster
        id={MATRIX_TOASTER_ID}
        position="top-right"
        closeButtonPosition="top-right"
        visibleToasts={6}
      />

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <Matrix columns={3}>
          {SURFACE_PREVIEW_TIERS.map((tier) => (
            <Card key={tier.variant} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5">
                <Badge variant="tint" color={tier.tone} size="xs">
                  {tier.label}
                </Badge>
                <div className="flex min-h-24 w-full items-start justify-center">
                  <MorphToast
                    id={`showcase-tier-${tier.variant}`}
                    variant={tier.variant}
                    color={tier.tone}
                    position="top-center"
                    title={tier.title}
                    description={tier.description}
                    autopilot={false}
                    closeButton={false}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </Matrix>

        <div className="border-line bg-card overflow-hidden rounded-xl border">
          <div className="border-line bg-section grid grid-cols-1 gap-2 border-b px-5 py-3 lg:grid-cols-4 lg:items-center">
            <Typography
              as="span"
              variant="fineprint"
              weight="semibold"
              family="mono"
              color="heading"
              className="uppercase"
            >
              Color role
            </Typography>
            <Typography
              as="span"
              variant="fineprint"
              weight="semibold"
              family="mono"
              color="heading"
              className="hidden text-center uppercase lg:block"
            >
              Subtle
            </Typography>
            <Typography
              as="span"
              variant="fineprint"
              weight="semibold"
              family="mono"
              color="heading"
              className="hidden text-center uppercase lg:block"
            >
              Tint
            </Typography>
            <Typography
              as="span"
              variant="fineprint"
              weight="semibold"
              family="mono"
              color="heading"
              className="hidden text-center uppercase lg:block"
            >
              Glass
            </Typography>
          </div>

          <div className="divide-line divide-y">
            {MORPH_COLOR_DEFS.map((def) => (
              <div
                key={def.tone}
                className="hover:bg-highlight grid grid-cols-1 items-center gap-2 px-5 py-2.5 transition-colors lg:grid-cols-4"
              >
                <div className="flex min-w-0 items-center gap-2">
                  {def.renderIcon()}
                  <Typography
                    as="span"
                    variant="caption"
                    weight="medium"
                    color="heading"
                    className="truncate"
                  >
                    {def.label}
                  </Typography>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="w-full justify-center"
                  onClick={() => triggerForColor("subtle", def)}
                >
                  Subtle
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  className="w-full justify-center"
                  onClick={() => triggerForColor("tint", def)}
                >
                  Tint
                </Button>

                <Button
                  type="button"
                  variant="secondary-tint"
                  size="xs"
                  className="w-full justify-center"
                  onClick={() => triggerForColor("glass", def)}
                >
                  Glass
                </Button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  );
}

function DirectionAwarePositionsStage() {
  const [variant, setVariant] = useState<ToastVariant>("glass");
  const [activePosition, setActivePosition] =
    useState<ToastPosition>("top-right");

  return (
    <Stage
      category="Geometry"
      subtitle="All 6 viewport anchors"
      title="Direction-aware shape morphing"
      description="Each morph toast adapts horizontal pill alignment (left, center, right) and vertical SVG metaball expansion direction using native SVG Y coordinates (downward from top-*, upward from bottom-*) so shadows and gradients stay upright."
      specs={[
        "top-* → expand bottom",
        "bottom-* → expand top",
        "left | center | right",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Toaster
        id={POSITIONS_TOASTER_ID}
        position={activePosition}
        visibleToasts={4}
      />

      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {VARIANTS.map((tier) => (
            <Button
              key={tier}
              type="button"
              variant={variant === tier ? "primary" : "outline"}
              size="xs"
              onClick={() => setVariant(tier)}
            >
              Tier: {tier}
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => toast.dismiss()}
          >
            Dismiss all
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {POSITION_ITEMS.map((item) => (
            <Button
              key={item.position}
              type="button"
              variant={
                activePosition === item.position ? "primary-tint" : "outline"
              }
              className="flex h-auto flex-col items-start gap-1 px-4 py-3 text-left"
              onClick={() => {
                setActivePosition(item.position);
                triggerLiveMorph({
                  toasterId: POSITIONS_TOASTER_ID,
                  title: `Anchored ${item.label}`,
                  description: `${item.note}. Hover or click the pill to toggle expansion.`,
                  variant,
                  tone: "primary",
                  position: item.position,
                  duration: 6500,
                  actionLabel: "Acknowledge",
                  onAction: () => toast.dismiss(),
                });
              }}
            >
              <div className="flex items-center gap-2">
                {item.renderIcon()}
                <Typography as="span" variant="label" weight="semibold">
                  {item.label}
                </Typography>
              </div>
              <Typography as="span" variant="caption" color="muted">
                {item.note}
              </Typography>
            </Button>
          ))}
        </div>
      </div>
    </Stage>
  );
}

function PromiseAndRoundnessStage() {
  const [state, setState] = useState<MorphToastState>("success");
  const [variant, setVariant] = useState<ToastVariant>("tint");
  const [lastEvent, setLastEvent] = useState("Click the pill to expand");
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      for (const id of timers) clearTimeout(id);
    };
  }, []);

  const schedule = useCallback((fn: () => void, ms: number) => {
    const timer = setTimeout(fn, ms);
    timersRef.current.push(timer);
  }, []);

  const runSuccessPromise = (targetVariant: ToastVariant) => {
    const id = `morph-promise-ok-${Date.now()}`;
    triggerLiveMorph({
      id,
      toasterId: PROMISE_TOASTER_ID,
      title: "Deploying edge bundle",
      variant: targetVariant,
      tone: "primary",
      state: "loading",
      duration: 10000,
      refreshKey: "loading",
    });

    schedule(() => {
      triggerLiveMorph({
        id,
        toasterId: PROMISE_TOASTER_ID,
        title: "Bundle live",
        description: "Region fra-01 warmed in 118ms with zero dropped frames.",
        variant: targetVariant,
        tone: "success",
        state: "success",
        duration: 7000,
        refreshKey: "resolved",
        actionLabel: "Inspect trace",
        onAction: () =>
          triggerLiveMorph({
            toasterId: PROMISE_TOASTER_ID,
            title: "Trace opened",
            description: "Showing telemetry for fra-01.",
            variant: targetVariant,
            tone: "info",
            state: "info",
          }),
      });
    }, 1400);
  };

  const runErrorPromise = () => {
    const id = `morph-promise-err-${Date.now()}`;
    triggerLiveMorph({
      id,
      toasterId: PROMISE_TOASTER_ID,
      title: "Verifying artifact",
      variant: "glass",
      tone: "primary",
      state: "loading",
      duration: 10000,
      refreshKey: "loading",
    });

    schedule(() => {
      triggerLiveMorph({
        id,
        toasterId: PROMISE_TOASTER_ID,
        title: "Verification rejected",
        description: "Checksum mismatch detected on chunk 4.",
        variant: "glass",
        tone: "destructive",
        state: "error",
        duration: 8000,
        refreshKey: "error",
        actionLabel: "Retry sync",
        onAction: () => runSuccessPromise("glass"),
      });
    }, 1400);
  };

  const runActionPromise = () => {
    const id = `morph-promise-action-${Date.now()}`;
    triggerLiveMorph({
      id,
      toasterId: PROMISE_TOASTER_ID,
      title: "Generating migration",
      variant: "tint",
      tone: "primary",
      state: "loading",
      duration: 10000,
      refreshKey: "loading",
    });

    schedule(() => {
      triggerLiveMorph({
        id,
        toasterId: PROMISE_TOASTER_ID,
        title: "14 schemas ready",
        description: "Review SQL diff before applying to production cluster.",
        variant: "tint",
        tone: "violet",
        state: "action",
        duration: 8000,
        refreshKey: "action",
        actionLabel: "Apply SQL",
        onAction: () =>
          triggerLiveMorph({
            toasterId: PROMISE_TOASTER_ID,
            title: "Migrations applied",
            description: "14 migrations committed cleanly.",
            variant: "tint",
            tone: "success",
            state: "success",
          }),
      });
    }, 1400);
  };

  return (
    <Stage
      category="Choreography"
      subtitle="Promise morphs, manual expand & roundness"
      title="Promise transitions, autopilot & gooey roundness"
      description="Trigger in-place promise morphs (loading spinner pill → blur crossfade → auto-expanding outcome), disable autopilot for hover/click control, or compare gooey neck roundness across 8, 16, and 24."
      specs={[
        "loading → success | error | action",
        "autopilot={false}",
        "roundness: 8 | 16 | 24",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Toaster id={PROMISE_TOASTER_ID} position="top-right" visibleToasts={4} />

      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => runSuccessPromise("tint")}
          >
            <Loader2 aria-hidden="true" className="size-4" />
            Promise → Success (Tint)
          </Button>

          <Button
            type="button"
            variant="secondary-tint"
            size="sm"
            onClick={() => runSuccessPromise("glass")}
          >
            <Sparkles aria-hidden="true" className="size-4" />
            Promise → Success (Glass)
          </Button>

          <Button
            type="button"
            variant="destructive-tint"
            size="sm"
            onClick={runErrorPromise}
          >
            <AlertCircle aria-hidden="true" className="size-4" />
            Promise → Error
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={runActionPromise}
          >
            <Zap aria-hidden="true" className="size-4" />
            Promise → Action
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              triggerLiveMorph({
                toasterId: PROMISE_TOASTER_ID,
                title: "Hover or click to expand",
                description:
                  "Autopilot is disabled—this pill stays compact until hovered or clicked.",
                variant: "subtle",
                tone: "info",
                state: "info",
                autopilot: false,
                duration: 8000,
              })
            }
          >
            Manual expand (autopilot=false)
          </Button>
        </div>

        <Matrix columns={3}>
          {([8, 16, 24] as const).map((radius) => (
            <Card key={radius} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5">
                <Badge variant="surface" size="xs" className="font-mono">
                  roundness={radius}
                </Badge>
                <div className="flex min-h-24 w-full items-start justify-center">
                  <MorphToast
                    id={`showcase-roundness-${radius}`}
                    title={`Radius ${radius}px`}
                    description={`Blur sigma ${(radius * 0.5).toFixed(0)}px shapes the gooey metaball neck.`}
                    variant="tint"
                    color={
                      radius === 8
                        ? "warning"
                        : radius === 16
                          ? "primary"
                          : "teal"
                    }
                    roundness={radius}
                    position="top-center"
                    autopilot={false}
                    closeButton={false}
                  />
                </div>
              </CardContent>
            </Card>
          ))}
        </Matrix>

        <Card variant="elevated" className="w-full">
          <CardContent className="flex flex-col gap-5 py-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Typography
                as="span"
                variant="label"
                weight="semibold"
                color="heading"
              >
                Inline interactive state machine
              </Typography>
              <Badge variant="surface" size="xs" className="font-mono">
                {lastEvent}
              </Badge>
            </div>

            <div className="border-line bg-section flex min-h-32 w-full items-center justify-center rounded-xl border p-6">
              <MorphToast
                id="interactive-morph-machine"
                refreshKey={`${state}-${variant}`}
                title={
                  state === "loading"
                    ? "Syncing workspace..."
                    : state === "error"
                      ? "Sync failed"
                      : state === "warning"
                        ? "Rate limit nearing"
                        : state === "info"
                          ? "New update available"
                          : state === "action"
                            ? "Review pending diff"
                            : "Workspace synced"
                }
                description={
                  state === "loading"
                    ? undefined
                    : "Click the header pill or hover to morph between compact pill and expanded detail view."
                }
                state={state}
                variant={variant}
                position="top-center"
                autopilot={false}
                action={
                  state === "loading"
                    ? undefined
                    : {
                        label: "Inspect",
                        onClick: () => setLastEvent(`Action fired (${state})`),
                      }
                }
                onDismiss={() => setLastEvent("Dismiss clicked")}
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Typography
                as="span"
                variant="fineprint"
                family="mono"
                color="muted"
                className="w-16"
              >
                state
              </Typography>
              {STATES.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="xs"
                  variant={state === item ? "primary" : "outline"}
                  onClick={() => setState(item)}
                >
                  {item}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Typography
                as="span"
                variant="fineprint"
                family="mono"
                color="muted"
                className="w-16"
              >
                variant
              </Typography>
              {VARIANTS.map((item) => (
                <Button
                  key={item}
                  type="button"
                  size="xs"
                  variant={variant === item ? "secondary" : "outline"}
                  onClick={() => setVariant(item)}
                >
                  {item}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </Stage>
  );
}

const DEFAULT_MORPH_COLOR: MorphToastColor = "success";

const meta = preview.meta({
  ...title("feedback", "toast", "Widgets", "morph-toast"),
  component: MorphToast,
  tags: ["!autodocs"],
  args: {
    id: "playground-morph",
    title: "Cluster synchronized",
    description: "All 48 edge nodes acknowledged v2.9.1 within 14ms.",
    variant: "tint",
    color: DEFAULT_MORPH_COLOR,
    state: "success",
    position: "top-center",
    roundness: 16,
    autopilot: false,
    closeButton: true,
    exiting: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    color: { control: "select", options: [...MORPH_TOAST_COLORS] },
    state: { control: "select", options: [...STATES] },
    position: { control: "select", options: [...POSITIONS] },
    title: { control: "text" },
    description: { control: "text" },
    roundness: { control: { type: "range", min: 6, max: 24, step: 2 } },
    autopilot: { control: "boolean" },
    closeButton: { control: "boolean" },
    exiting: { control: "boolean" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Morph Toast",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Widget"
        subtitle="Gooey SVG morphing notification"
        title="MorphToast playground"
        description="Tune surface tier, semantic or categorical color, morph state, viewport anchor, gooey roundness, autopilot behavior, and close button visibility."
        specs={["5 variants", "18 colors", "6 anchors", "reduced motion"]}
        surface="ambient"
        height="medium"
      >
        <MorphToast
          {...args}
          color={args.color ?? "success"}
          action={{ label: "View nodes", onClick: () => {} }}
          onDismiss={() => {}}
        />
      </Stage>

      <div className="flex flex-col gap-10">
        <MorphTiersMatrixStage />
        <DirectionAwarePositionsStage />
        <PromiseAndRoundnessStage />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggle = canvas.getByRole("button", { name: "Workspace synced" });
    const status = toggle.closest("[role='status']");
    await expect(status).not.toBeNull();
    await expect(status).toHaveAttribute("data-state", "success");

    await userEvent.click(toggle);
    await expect(status).toHaveAttribute("data-expanded", "true");

    await userEvent.click(canvas.getByRole("button", { name: "Inspect" }));
    await expect(
      canvas.getByText("Action fired (success)"),
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole("button", { name: "glass" }));
    await waitFor(async () => {
      await expect(status).toHaveAttribute("data-variant", "glass");
    });
  },
});
