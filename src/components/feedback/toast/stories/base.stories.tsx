import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  Layers,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  Stage,
} from "#storybook/kit";
import { Card, CardContent } from "#components/panels/card";
import {
  type CSSProperties,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import {
  toast,
  type ToastColor,
  Toaster,
  type ToastPosition,
  type ToastVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<{
  variant: ToastVariant;
  label: string;
  hint: string;
}> = [
  { variant: "subtle", label: "Subtle", hint: "Clean float" },
  { variant: "tint", label: "Tint", hint: "Soft wash" },
  { variant: "glass", label: "Glass", hint: "Frosted blur" },
  { variant: "left-accent", label: "Left Accent", hint: "Edge stripe" },
  { variant: "solid", label: "Solid", hint: "Full fill" },
];

const ALL_VARIANTS: ReadonlyArray<ToastVariant> = VARIANTS.map(
  (item) => item.variant,
);

const POSITIONS: ReadonlyArray<{
  position: ToastPosition;
  label: string;
}> = [
  { position: "top-left", label: "Top Left" },
  { position: "top-center", label: "Top Center" },
  { position: "top-right", label: "Top Right" },
  { position: "bottom-left", label: "Bottom Left" },
  { position: "bottom-center", label: "Bottom Center" },
  { position: "bottom-right", label: "Bottom Right" },
];

const ALL_POSITIONS: ReadonlyArray<ToastPosition> = POSITIONS.map(
  (item) => item.position,
);

type StoryButtonVariant = NonNullable<
  React.ComponentProps<typeof Button>["variant"]
>;

interface RoleEntry {
  tone: ToastColor;
  label: string;
  dotClass: string;
  tintClass: string;
  solidClass: string;
  title: string;
  desc: string;
  actionLabel: string;
  renderIcon: () => React.ReactNode;
}

const ROLE_ROWS: ReadonlyArray<RoleEntry> = [
  {
    tone: "neutral",
    label: "Neutral",
    dotClass: "bg-foreground-muted",
    tintClass: "bg-inset text-foreground border border-line hover:bg-highlight",
    solidClass:
      "bg-section text-section-foreground border border-line hover:bg-highlight",
    title: "Session Archived",
    desc: "Workspace logs saved locally.",
    actionLabel: "Open Logs",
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
    dotClass: "bg-primary",
    tintClass:
      "bg-primary-subtle text-primary-ink border border-line hover:bg-primary-muted",
    solidClass:
      "bg-primary text-primary-foreground border border-primary hover:bg-primary-emphasis",
    title: "Release Published",
    desc: "Artifacts pushed to edge nodes.",
    actionLabel: "View Release",
    renderIcon: () => (
      <Zap aria-hidden="true" className="text-primary-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "secondary",
    label: "Secondary",
    dotClass: "bg-secondary-ink",
    tintClass:
      "bg-secondary-subtle text-secondary-ink border border-line hover:bg-secondary-muted",
    solidClass:
      "bg-secondary text-secondary-foreground border border-line hover:bg-secondary-emphasis",
    title: "Snapshot Verified",
    desc: "0 checksum mismatches found.",
    actionLabel: "View Audit",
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
    dotClass: "bg-success",
    tintClass:
      "bg-success-subtle text-success-ink border border-line hover:bg-success-muted",
    solidClass:
      "bg-success text-success-foreground border border-success hover:bg-success-emphasis",
    title: "Cluster Synchronized",
    desc: "All nodes responding in 12ms.",
    actionLabel: "View Receipt",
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
    dotClass: "bg-warning",
    tintClass:
      "bg-warning-subtle text-warning-ink border border-line hover:bg-warning-muted",
    solidClass:
      "bg-warning text-warning-foreground border border-warning hover:bg-warning-emphasis",
    title: "High Memory Usage",
    desc: "Heap crossed 88% threshold.",
    actionLabel: "Clean Cache",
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
    dotClass: "bg-destructive",
    tintClass:
      "bg-destructive-subtle text-destructive-ink border border-line hover:bg-destructive-muted",
    solidClass:
      "bg-destructive text-destructive-foreground border border-destructive hover:bg-destructive-emphasis",
    title: "Worker Node Offline",
    desc: "Heartbeat timeout on thread #8.",
    actionLabel: "Restart Pod",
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
    dotClass: "bg-info",
    tintClass:
      "bg-info-subtle text-info-ink border border-line hover:bg-info-muted",
    solidClass:
      "bg-info text-info-foreground border border-info hover:bg-info-emphasis",
    title: "Runtime Updated",
    desc: "v1.4.3 applied across pods.",
    actionLabel: "Inspect",
    renderIcon: () => (
      <Info aria-hidden="true" className="text-info-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "violet",
    label: "Violet",
    dotClass: "bg-violet",
    tintClass:
      "bg-violet-subtle text-violet-ink border border-line hover:bg-violet-muted",
    solidClass:
      "bg-violet text-violet-foreground border border-violet hover:bg-violet-emphasis",
    title: "Embeddings Ready",
    desc: "42,000 vectors indexed cleanly.",
    actionLabel: "Inspect",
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
    dotClass: "bg-rose",
    tintClass:
      "bg-rose-subtle text-rose-ink border border-line hover:bg-rose-muted",
    solidClass:
      "bg-rose text-rose-foreground border border-rose hover:bg-rose-emphasis",
    title: "Item Favorited",
    desc: "Added to your curated collection.",
    actionLabel: "View List",
    renderIcon: () => (
      <Sparkles aria-hidden="true" className="text-rose-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "orange",
    label: "Orange",
    dotClass: "bg-orange",
    tintClass:
      "bg-orange-subtle text-orange-ink border border-line hover:bg-orange-muted",
    solidClass:
      "bg-orange text-orange-foreground border border-orange hover:bg-orange-emphasis",
    title: "Pipeline Queued",
    desc: "Build 412 waiting for runner.",
    actionLabel: "View Queue",
    renderIcon: () => (
      <Clock aria-hidden="true" className="text-orange-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "amber",
    label: "Amber",
    dotClass: "bg-amber",
    tintClass:
      "bg-amber-subtle text-amber-ink border border-line hover:bg-amber-muted",
    solidClass:
      "bg-amber text-amber-foreground border border-amber hover:bg-amber-emphasis",
    title: "Streak Milestone",
    desc: "14 consecutive days completed.",
    actionLabel: "Celebrate",
    renderIcon: () => (
      <Zap aria-hidden="true" className="text-amber-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "gold",
    label: "Gold",
    dotClass: "bg-gold",
    tintClass:
      "bg-gold-subtle text-gold-ink border border-line hover:bg-gold-muted",
    solidClass:
      "bg-gold text-gold-foreground border border-gold hover:bg-gold-emphasis",
    title: "Tier Unlocked",
    desc: "Priority workspace quota active.",
    actionLabel: "Details",
    renderIcon: () => (
      <Sparkles aria-hidden="true" className="text-gold-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "olive",
    label: "Olive",
    dotClass: "bg-olive",
    tintClass:
      "bg-olive-subtle text-olive-ink border border-line hover:bg-olive-muted",
    solidClass:
      "bg-olive text-olive-foreground border border-olive hover:bg-olive-emphasis",
    title: "Archive Compacted",
    desc: "Saved 1.8 GB of cold storage.",
    actionLabel: "Storage",
    renderIcon: () => (
      <Layers aria-hidden="true" className="text-olive-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "emerald",
    label: "Emerald",
    dotClass: "bg-emerald",
    tintClass:
      "bg-emerald-subtle text-emerald-ink border border-line hover:bg-emerald-muted",
    solidClass:
      "bg-emerald text-emerald-foreground border border-emerald hover:bg-emerald-emphasis",
    title: "Checks Passed",
    desc: "Zero regressions detected.",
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
    dotClass: "bg-teal",
    tintClass:
      "bg-teal-subtle text-teal-ink border border-line hover:bg-teal-muted",
    solidClass:
      "bg-teal text-teal-foreground border border-teal hover:bg-teal-emphasis",
    title: "Stream Connected",
    desc: "Live telemetry channel active.",
    actionLabel: "Monitor",
    renderIcon: () => (
      <Loader2 aria-hidden="true" className="text-teal-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "cyan",
    label: "Cyan",
    dotClass: "bg-cyan",
    tintClass:
      "bg-cyan-subtle text-cyan-ink border border-line hover:bg-cyan-muted",
    solidClass:
      "bg-cyan text-cyan-foreground border border-cyan hover:bg-cyan-emphasis",
    title: "Cache Warmed",
    desc: "99.4% hit rate across regions.",
    actionLabel: "Metrics",
    renderIcon: () => (
      <RotateCcw aria-hidden="true" className="text-cyan-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "indigo",
    label: "Indigo",
    dotClass: "bg-indigo",
    tintClass:
      "bg-indigo-subtle text-indigo-ink border border-line hover:bg-indigo-muted",
    solidClass:
      "bg-indigo text-indigo-foreground border border-indigo hover:bg-indigo-emphasis",
    title: "Batch Complete",
    desc: "120k analytics events processed.",
    actionLabel: "Explore",
    renderIcon: () => (
      <Layers aria-hidden="true" className="text-indigo-ink size-4 shrink-0" />
    ),
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    dotClass: "bg-fuchsia",
    tintClass:
      "bg-fuchsia-subtle text-fuchsia-ink border border-line hover:bg-fuchsia-muted",
    solidClass:
      "bg-fuchsia text-fuchsia-foreground border border-fuchsia hover:bg-fuchsia-emphasis",
    title: "Render Exported",
    desc: "4K assets ready for download.",
    actionLabel: "Download",
    renderIcon: () => (
      <Sparkles
        aria-hidden="true"
        className="text-fuchsia-ink size-4 shrink-0"
      />
    ),
  },
];

function PositionsPreview() {
  const [activePosition, setActivePosition] =
    useState<ToastPosition>("bottom-right");

  const triggerPosition = (pos: ToastPosition, label: string) => {
    setActivePosition(pos);
    toast.tint(`Anchored: ${label}`, `Toast aligned to ${pos}.`, "primary", {
      toasterId: "toast-positions",
      duration: 4500,
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <Toaster
        id="toast-positions"
        position={activePosition}
        visibleToasts={4}
      />

      <div className="border-line bg-card flex flex-wrap items-center justify-between gap-3 rounded-xl border px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Active anchor
          </Typography>
          <Badge variant="tint" color="primary" size="xs" className="font-mono">
            {activePosition}
          </Badge>
        </div>
        <Button
          variant="outline"
          size="xs"
          className="gap-1.5"
          onClick={() => toast.dismiss()}
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          Clear
        </Button>
      </div>

      <Grid
        cols="none"
        gap="none"
        className="border-line bg-section grid-cols-1 gap-3 rounded-xl border p-5 sm:grid-cols-3"
      >
        {POSITIONS.map(({ position, label }) => {
          const isActive = position === activePosition;
          return (
            <Button
              key={position}
              type="button"
              variant={isActive ? "primary-tint" : "outline"}
              size="md"
              className="flex h-auto flex-col items-start gap-1 py-3 text-left"
              onClick={() => triggerPosition(position, label)}
            >
              <Typography as="span" className="text-sm font-medium">
                {label}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {position}
              </Typography>
            </Button>
          );
        })}
      </Grid>
    </div>
  );
}

function StackedPreview() {
  const [expanded, setExpanded] = useState(false);

  const triggerStack = (count: number) => {
    const items = ROLE_ROWS.slice(0, count);
    items.forEach((item, index) => {
      setTimeout(() => {
        toast.tint(item.title, item.desc, item.tone, {
          toasterId: "toast-stacked",
          duration: 10000,
          action: {
            label: item.actionLabel,
            onClick: () =>
              toast.info(`Opened ${item.actionLabel}`, {
                toasterId: "toast-stacked",
              }),
          },
        });
      }, index * 90);
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <Toaster
        id="toast-stacked"
        position="top-right"
        expand={expanded}
        visibleToasts={6}
      />

      <div className="border-line bg-card flex flex-wrap items-center justify-between gap-4 rounded-xl border p-6">
        <div className="flex flex-col gap-1">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Stacked notification queue
          </Typography>
          <Typography
            as="span"
            className="text-foreground-subtle text-xs leading-relaxed"
          >
            Multiple toasts stack compactly in the corner and expand on hover
            (or permanently via expand=true).
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            className="gap-1.5"
            onClick={() => triggerStack(4)}
          >
            <Layers aria-hidden="true" className="size-3.5" />
            Trigger 4 Stacked
          </Button>
          <Button
            variant={expanded ? "primary-tint" : "outline"}
            size="sm"
            aria-pressed={expanded}
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? "Expanded: on" : "Expanded: off"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => toast.dismiss()}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Dismiss All
          </Button>
        </div>
      </div>
    </div>
  );
}

const WORKBENCH_TOASTER_ID = "toast-workbench";
const PROMISE_RESOLVE_MS = 2200;
const PROMISE_RESOLVED_DURATION_MS = 4000;

type ToastTypeChoice =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "loading"
  | "promise-ok"
  | "promise-error";

const TOAST_TYPE_OPTIONS: ReadonlyArray<{
  value: ToastTypeChoice;
  label: string;
}> = [
  { value: "default", label: "Default" },
  { value: "success", label: "Success" },
  { value: "info", label: "Info" },
  { value: "warning", label: "Warning" },
  { value: "error", label: "Error" },
  { value: "loading", label: "Loading" },
  { value: "promise-ok", label: "Promise → OK" },
  { value: "promise-error", label: "Promise → Error" },
];

const SEMANTIC_TYPE_COLORS: Partial<Record<ToastTypeChoice, ToastColor>> = {
  success: "success",
  info: "info",
  warning: "warning",
  error: "destructive",
};

const VARIANT_OPTIONS = [
  { value: "subtle", label: "Subtle" },
  { value: "tint", label: "Tint" },
  { value: "glass", label: "Glass" },
  { value: "left-accent", label: "Left Accent" },
  { value: "solid", label: "Solid" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ToastVariant;
}>;

const CLOSE_POS_OPTIONS = [
  { value: "top-right", label: "Right" },
  { value: "top-left", label: "Left" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: "top-left" | "top-right";
}>;

type ActionMode = "none" | "single" | "dual";

const ACTION_MODE_OPTIONS = [
  { value: "none", label: "None" },
  { value: "single", label: "Single" },
  { value: "dual", label: "Dual" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: ActionMode;
}>;

type TimerChoice = "2500" | "5000" | "8000" | "infinite";

const TIMER_OPTIONS = [
  { value: "2500", label: "2.5s" },
  { value: "5000", label: "5s" },
  { value: "8000", label: "8s" },
  { value: "infinite", label: "∞" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: TimerChoice;
}>;

type StackChoice = "collapsed" | "expanded";

const STACK_OPTIONS = [
  { value: "collapsed", label: "Stack" },
  { value: "expanded", label: "Expand" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: StackChoice;
}>;

const ROLE_ROW_BY_COLOR = new Map<ToastColor, RoleEntry>(
  ROLE_ROWS.map((row) => [row.tone, row]),
);

function dispatchToastWithVariant(
  variant: ToastVariant,
  tone: ToastColor,
  titleText: string,
  description: string,
  options: Parameters<typeof toast>[2],
) {
  const merged = { ...options, description };
  if (variant === "subtle") {
    toast.subtle(titleText, description, tone, merged);
  } else if (variant === "glass") {
    toast.glass(titleText, description, tone, merged);
  } else if (variant === "solid") {
    toast.solid(titleText, tone, merged);
  } else if (variant === "left-accent") {
    toast.leftAccent(titleText, tone, merged);
  } else {
    toast.tint(titleText, description, tone, merged);
  }
}

function ToastWorkbench() {
  const [toastType, setToastType] = useState<ToastTypeChoice>("default");
  const [variant, setVariant] = useState<ToastVariant>("tint");
  const [tone, setTone] = useState<ToastColor>("primary");
  const [position, setPosition] = useState<ToastPosition>("top-right");
  const [closeButtonPosition, setCloseButtonPosition] = useState<
    "top-left" | "top-right"
  >("top-right");
  const [actionMode, setActionMode] = useState<ActionMode>("single");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>("5000");
  const [stackChoice, setStackChoice] = useState<StackChoice>("collapsed");

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const duration =
    timerChoice === "infinite" ? Infinity : Number.parseInt(timerChoice, 10);

  const lockedSemanticColor = SEMANTIC_TYPE_COLORS[toastType];
  const isColorLocked = lockedSemanticColor !== undefined;
  const isPromise = toastType === "promise-ok" || toastType === "promise-error";

  const buildOpts = useCallback(
    (actionLabel: string, id?: string, overrideDuration?: number) => ({
      ...(id ? { id } : {}),
      toasterId: WORKBENCH_TOASTER_ID,
      duration: overrideDuration ?? duration,
      ...(actionMode !== "none"
        ? {
            action: {
              label: actionLabel,
              onClick: () => {},
            },
          }
        : {}),
      ...(actionMode === "dual"
        ? {
            cancel: {
              label: "Cancel",
              onClick: () => {},
            },
          }
        : {}),
    }),
    [actionMode, duration],
  );

  const triggerToast = () => {
    if (isPromise) {
      const id = `toast-promise-${Date.now()}`;
      dispatchToastWithVariant(
        variant,
        tone,
        "Deploying build...",
        "Streaming artifacts to edge nodes.",
        {
          id,
          toasterId: WORKBENCH_TOASTER_ID,
          duration: PROMISE_RESOLVE_MS + 1000,
          style: {
            "--toast-duration": `${PROMISE_RESOLVE_MS}ms`,
          } as CSSProperties,
          icon: (
            <Loader2
              aria-hidden="true"
              className="size-4 shrink-0 animate-spin"
            />
          ),
        },
      );
      const isOk = toastType === "promise-ok";
      const timer = setTimeout(() => {
        dispatchToastWithVariant(
          variant,
          isOk ? "success" : "destructive",
          isOk ? "Deployment complete" : "Deployment failed",
          isOk
            ? "Artifacts live across all edge regions."
            : "Checksum mismatch detected on chunk 4.",
          {
            ...buildOpts(
              isOk ? "View receipt" : "Retry",
              id,
              PROMISE_RESOLVED_DURATION_MS,
            ),
            className: "zen-toast-progress-reset",
            icon: isOk ? (
              <CheckCircle2 aria-hidden="true" className="size-5 shrink-0" />
            ) : (
              <AlertCircle aria-hidden="true" className="size-5 shrink-0" />
            ),
          },
        );
      }, PROMISE_RESOLVE_MS);
      timersRef.current.push(timer);
      return;
    }

    if (toastType === "loading") {
      dispatchToastWithVariant(
        variant,
        tone,
        "Synchronizing workspace...",
        "Streaming configuration deltas from edge cluster.",
        {
          toasterId: WORKBENCH_TOASTER_ID,
          duration: duration === Infinity ? Infinity : Math.max(duration, 4000),
          icon: (
            <Loader2
              aria-hidden="true"
              className="size-4 shrink-0 animate-spin"
            />
          ),
        },
      );
      return;
    }

    const effectiveColor = lockedSemanticColor ?? tone;
    const entry = ROLE_ROW_BY_COLOR.get(effectiveColor) ?? ROLE_ROWS[1];
    if (!entry) return;

    dispatchToastWithVariant(
      variant,
      effectiveColor,
      entry.title,
      entry.desc,
      buildOpts(entry.actionLabel),
    );
  };

  const handleClear = () => {
    clearTimers();
    toast.dismiss();
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6"
      controls={
        <div className="flex w-full flex-col gap-2.5">
          <div className="flex w-full flex-wrap items-end gap-x-3 gap-y-2.5">
            <div className="flex w-fit shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Type
              </Typography>
              <Select
                value={toastType}
                onValueChange={(next) => setToastType(next as ToastTypeChoice)}
              >
                <SelectTrigger
                  aria-label="Type"
                  size="sm"
                  className="border-line bg-card text-card-foreground hover:border-control h-8 w-40 rounded-lg px-2.5"
                >
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="min-w-44">
                  {TOAST_TYPE_OPTIONS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      <Typography as="span" variant="caption">
                        {item.label}
                      </Typography>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <div
              className={cn(
                "transition-opacity",
                isColorLocked && "pointer-events-none opacity-45",
              )}
              aria-disabled={isColorLocked}
            >
              <BackgroundEffectRoleSelect
                label={isColorLocked ? "Color role · locked" : "Color role"}
                value={tone}
                neutrals={["neutral"]}
                onValueChange={setTone}
              />
            </div>
          </div>

          <div className="flex w-full flex-wrap items-end gap-x-3 gap-y-2.5">
            <div className="flex w-fit shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Position
              </Typography>
              <Select
                value={position}
                onValueChange={(next) => setPosition(next as ToastPosition)}
              >
                <SelectTrigger
                  aria-label="Position"
                  size="sm"
                  className="border-line bg-card text-card-foreground hover:border-control h-8 w-36 rounded-lg px-2.5"
                >
                  <SelectValue placeholder="Position" />
                </SelectTrigger>
                <SelectContent className="min-w-40">
                  {POSITIONS.map((item) => (
                    <SelectItem key={item.position} value={item.position}>
                      <Typography as="span" variant="caption">
                        {item.label}
                      </Typography>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Close"
              value={closeButtonPosition}
              options={CLOSE_POS_OPTIONS}
              onValueChange={setCloseButtonPosition}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Actions"
              value={actionMode}
              options={ACTION_MODE_OPTIONS}
              onValueChange={setActionMode}
            />
            <BackgroundEffectDivider />
            <div
              className={cn(
                "transition-opacity",
                isPromise && "pointer-events-none opacity-45",
              )}
              aria-disabled={isPromise}
            >
              <BackgroundEffectTabs
                label={isPromise ? "Timer · promise" : "Timer"}
                value={timerChoice}
                options={TIMER_OPTIONS}
                onValueChange={setTimerChoice}
              />
            </div>
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Queue"
              value={stackChoice}
              options={STACK_OPTIONS}
              onValueChange={setStackChoice}
            />
          </div>
        </div>
      }
    >
      <Toaster
        id={WORKBENCH_TOASTER_ID}
        variant={variant}
        position={position}
        closeButtonPosition={closeButtonPosition}
        expand={stackChoice === "expanded"}
        visibleToasts={6}
      />

      <div className="flex items-center justify-center gap-2.5">
        <Button
          type="button"
          variant="primary"
          size="md"
          onClick={triggerToast}
        >
          <Play aria-hidden="true" className="size-4" />
          Trigger Toast
        </Button>
        <Button type="button" variant="outline" size="md" onClick={handleClear}>
          <RotateCcw aria-hidden="true" className="size-4" />
          Reset
        </Button>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "toast", "Base"),
  component: Toaster,
  args: {
    variant: "tint",
    position: "bottom-right",
    closeButtonPosition: "top-right",
  },
  argTypes: {
    variant: { control: "select", options: [...ALL_VARIANTS] },
    position: { control: "select", options: [...ALL_POSITIONS] },
    closeButtonPosition: {
      control: "select",
      options: ["top-right", "top-left"],
    },
  },
});

export default meta;

export const Workbench = meta.story({
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
  render: () => <ToastWorkbench />,
});

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Toast playground"
      description="Sonner-backed notification toaster with five surface treatments, eight semantic roles, hover-pausing countdown timers, and six viewport positions."
      specs={["5 surface variants", "8 semantic roles", "6 positions"]}
      footer="Click any trigger to inspect live toast behavior."
      surface="ambient"
      height="medium"
    >
      <Toaster id="toast-playground" {...args} />
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button
          variant="primary"
          size="sm"
          onClick={() =>
            toast.success("Changes saved", {
              toasterId: "toast-playground",
              description: "Workspace settings updated cleanly.",
              variant: args.variant,
            })
          }
        >
          Trigger success
        </Button>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            toast.info("New release ready", {
              toasterId: "toast-playground",
              description: "Version 2.4.0 is available to install.",
              variant: args.variant,
              action: {
                label: "Update",
                onClick: () =>
                  toast.success("Updated!", { toasterId: "toast-playground" }),
              },
            })
          }
        >
          With action
        </Button>
        <Button
          variant="destructive-tint"
          size="sm"
          onClick={() =>
            toast.error("Sync failed", {
              toasterId: "toast-playground",
              description: "Unable to reach upstream registry.",
              variant: args.variant,
            })
          }
        >
          Trigger error
        </Button>
      </div>
    </Stage>
  ),
});

export const SurfaceVariantsAndColors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic color × surface matrix"
      title="Surface variants across all semantic roles"
      description="Click any cell to emit a notification pairing that semantic color role with subtle, tint, glass, left-accent, or solid surface treatments."
      specs={["subtle", "tint", "glass", "left-accent", "solid"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Toaster id="toast-matrix" position="top-right" visibleToasts={6} />
      <div className="border-line bg-card mx-auto w-full max-w-5xl overflow-hidden rounded-xl border">
        <Grid
          cols="none"
          gap="none"
          className="border-line bg-section grid-cols-1 gap-2 border-b px-5 py-3.5 lg:grid-cols-12 lg:items-center lg:gap-3 lg:px-6"
        >
          <div className="lg:col-span-2">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Color
            </Typography>
          </div>
          {VARIANTS.map((v) => (
            <div
              key={v.variant}
              className="hidden text-center lg:col-span-2 lg:block"
            >
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                {v.label}
              </Typography>
            </div>
          ))}
        </Grid>

        <div className="divide-line divide-y">
          {ROLE_ROWS.map((row) => (
            <Grid
              cols="none"
              gap="none"
              key={row.tone}
              className="hover:bg-highlight grid-cols-1 gap-3 px-5 py-3.5 transition-colors lg:grid-cols-12 lg:items-center lg:px-6"
            >
              <div className="flex items-center gap-2.5 lg:col-span-2">
                {row.renderIcon()}
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {row.label}
                </Typography>
              </div>

              {VARIANTS.map((v) => {
                const buttonVariant: StoryButtonVariant =
                  v.variant === "subtle"
                    ? "subtle"
                    : v.variant === "glass"
                      ? "secondary-tint"
                      : v.variant === "left-accent"
                        ? "outline"
                        : "unstyled";
                const buttonColorClass =
                  v.variant === "tint"
                    ? row.tintClass
                    : v.variant === "solid"
                      ? row.solidClass
                      : "";

                return (
                  <div key={v.variant} className="lg:col-span-2">
                    <Button
                      variant={buttonVariant}
                      size="xs"
                      className={cn("w-full justify-center", buttonColorClass)}
                      onClick={() => {
                        const opts = {
                          toasterId: "toast-matrix",
                          description: row.desc,
                          duration: 6000,
                          action: {
                            label: row.actionLabel,
                            onClick: () =>
                              toast.info(`Clicked ${row.actionLabel}`, {
                                toasterId: "toast-matrix",
                              }),
                          },
                        };
                        if (v.variant === "subtle") {
                          toast.subtle(row.title, row.desc, row.tone, opts);
                        } else if (v.variant === "glass") {
                          toast.glass(row.title, row.desc, row.tone, opts);
                        } else if (v.variant === "solid") {
                          toast.solid(row.title, row.tone, opts);
                        } else if (v.variant === "left-accent") {
                          toast.leftAccent(row.title, row.tone, opts);
                        } else {
                          toast.tint(row.title, row.desc, row.tone, opts);
                        }
                      }}
                    >
                      {v.label}
                    </Button>
                  </div>
                );
              })}
            </Grid>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const StackedToasts = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Behavior"
      subtitle="Queue & hover expansion"
      title="Stacked toasts"
      description="Queue multiple notifications in one corner stack that smoothly expands on hover or stays expanded on demand."
      specs={["visibleToasts=6", "hover expand", "dismiss all"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <StackedPreview />
    </Stage>
  ),
});

export const ActionsAndCloseButtons = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Toaster
        id="toast-actions"
        position="top-right"
        closeButtonPosition="top-right"
      />
      <Toaster
        id="toast-actions-left"
        position="top-left"
        closeButtonPosition="top-left"
      />

      <Stage
        category="Actions"
        subtitle="Single focused action pill"
        title="Themed action buttons"
        description="Each notification presents a single role-matched action pill so the title and description stay clean and readable."
        specs={[
          "single action pill",
          "role-matched tint",
          "all semantic roles",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="md"
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ROLE_ROWS.slice(1, 7).map((row) => (
            <Card key={row.tone} variant="default" className="h-full">
              <CardContent className="flex flex-col justify-between gap-4 py-5">
                <div className="flex items-start gap-2.5">
                  <div className="mt-0.5">{row.renderIcon()}</div>
                  <div className="flex flex-col gap-0.5">
                    <Typography
                      as="span"
                      className="text-foreground text-sm font-medium"
                    >
                      {row.title}
                    </Typography>
                    <Typography
                      as="span"
                      className="text-foreground-subtle text-xs"
                    >
                      {row.desc}
                    </Typography>
                  </div>
                </div>
                <Button
                  variant="unstyled"
                  size="sm"
                  className={cn("w-full justify-center", row.tintClass)}
                  onClick={() =>
                    toast.tint(row.title, row.desc, row.tone, {
                      toasterId: "toast-actions",
                      duration: 7000,
                      action: {
                        label: row.actionLabel,
                        onClick: () =>
                          toast.info(`Triggered ${row.actionLabel}`, {
                            toasterId: "toast-actions",
                          }),
                      },
                    })
                  }
                >
                  Trigger {row.label}
                </Button>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Actions"
        subtitle="Two-button footer layout & close placement"
        title="Stacked dual actions & close chip placement"
        description="When both an action and cancel button are provided, they wrap below the description text rather than squeezing the text column."
        specs={["two actions below text", "top-right close", "top-left close"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="primary-tint"
            size="sm"
            onClick={() =>
              toast.tint(
                "Confirm release publish",
                "Two-button layout wraps cleanly below the description.",
                "primary",
                {
                  toasterId: "toast-actions",
                  duration: 9000,
                  action: {
                    label: "Publish Now",
                    onClick: () =>
                      toast.success("Published!", {
                        toasterId: "toast-actions",
                      }),
                  },
                  cancel: {
                    label: "Dismiss",
                    onClick: () => {},
                  },
                },
              )
            }
          >
            Dual Action (Below Text)
          </Button>
          <Button
            variant="success-tint"
            size="sm"
            onClick={() =>
              toast.success("Top-right close chip", {
                toasterId: "toast-actions",
                description: "Close button anchored to top-right.",
                duration: 8000,
              })
            }
          >
            Close Top-Right
          </Button>
          <Button
            variant="info-tint"
            size="sm"
            onClick={() =>
              toast.info("Top-left close chip", {
                toasterId: "toast-actions-left",
                description: "Close button anchored to top-left.",
                duration: 8000,
              })
            }
          >
            Close Top-Left
          </Button>
        </div>
      </Stage>
    </div>
  ),
});

export const ProgressTimers = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Timers"
      subtitle="Role-matched countdown indicators"
      title="Progress timers & async promises"
      description="Bottom countdown strips match the toast's semantic color, pause on hover, and hide automatically for infinite or loading toasts."
      specs={["2.5s / 5s / 8s", "hover pauses", "Infinity / promise"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Toaster id="toast-timers" position="bottom-right" />
      <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center justify-center gap-3">
        <Button
          variant="success-tint"
          size="sm"
          className="gap-1.5"
          onClick={() =>
            toast.success("Quick timer (2.5s)", {
              toasterId: "toast-timers",
              description: "Success progress bar completes in 2.5s.",
              duration: 2500,
            })
          }
        >
          <Clock aria-hidden="true" className="size-3.5" />
          2.5s Success
        </Button>

        <Button
          variant="warning-tint"
          size="sm"
          className="gap-1.5"
          onClick={() =>
            toast.warning("Standard timer (5s)", {
              toasterId: "toast-timers",
              description: "Hover the toast to pause the amber countdown.",
              duration: 5000,
            })
          }
        >
          <Clock aria-hidden="true" className="size-3.5" />
          5s Warning
        </Button>

        <Button
          variant="destructive-tint"
          size="sm"
          className="gap-1.5"
          onClick={() =>
            toast.error("Extended timer (8s)", {
              toasterId: "toast-timers",
              description: "Destructive countdown with 8s window.",
              duration: 8000,
            })
          }
        >
          <Clock aria-hidden="true" className="size-3.5" />
          8s Error
        </Button>

        <Button
          variant="info-tint"
          size="sm"
          onClick={() =>
            toast.info("Pinned until dismissed", {
              toasterId: "toast-timers",
              description: "Infinite duration hides the timer strip.",
              duration: Infinity,
            })
          }
        >
          Infinite (no timer)
        </Button>

        <Button
          variant="primary"
          size="sm"
          className="gap-1.5"
          onClick={() =>
            toast.promise(new Promise((resolve) => setTimeout(resolve, 1400)), {
              toasterId: "toast-timers",
              loading: "Deploying build...",
              success: "Deployment complete",
              error: "Deployment failed",
            })
          }
        >
          <Loader2 aria-hidden="true" className="size-3.5" />
          Async Promise
        </Button>
      </div>
    </Stage>
  ),
});

export const Positions = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Layout"
      subtitle="Six viewport anchors"
      title="Direction-aware toast positions"
      description="Anchor notifications to any of the six standard viewport positions—top or bottom, left, center, or right."
      specs={[...ALL_POSITIONS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <PositionsPreview />
    </Stage>
  ),
});
