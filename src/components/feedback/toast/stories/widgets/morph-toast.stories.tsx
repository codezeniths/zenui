import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { Play, RotateCcw } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  MorphToast,
  type MorphToastColor,
  type MorphToastState,
  type MorphToastVariant,
} from "../../widgets/morph-toast";
import { toast, Toaster } from "../../index";
import type { ToastPosition } from "../../types";

const WORKBENCH_TOASTER_ID = "morph-toast-workbench";
const PROMISE_RESOLVE_MS = 2200;
const PROMISE_RESOLVED_DURATION_MS = 4000;
const DEFAULT_MORPH_COLOR: MorphToastColor = "primary";

type MorphTypeChoice =
  | "default"
  | "success"
  | "info"
  | "warning"
  | "error"
  | "loading"
  | "action"
  | "promise-ok"
  | "promise-error"
  | "promise-action";

const MORPH_TYPE_OPTIONS: ReadonlyArray<{
  value: MorphTypeChoice;
  label: string;
}> = [
  { value: "default", label: "Default" },
  { value: "success", label: "Success" },
  { value: "info", label: "Info" },
  { value: "warning", label: "Warning" },
  { value: "error", label: "Error" },
  { value: "loading", label: "Loading" },
  { value: "action", label: "Action" },
  { value: "promise-ok", label: "Promise → OK" },
  { value: "promise-error", label: "Promise → Error" },
  { value: "promise-action", label: "Promise → Action" },
];

const SEMANTIC_LOCKED_COLORS: Partial<
  Record<MorphTypeChoice, MorphToastColor>
> = {
  success: "success",
  info: "info",
  warning: "warning",
  error: "destructive",
};

const VARIANT_OPTIONS = [
  { value: "subtle", label: "Subtle" },
  { value: "tint", label: "Tint" },
  { value: "glass", label: "Glass" },
  { value: "direction-accent", label: "Direction Accent" },
  { value: "solid", label: "Solid" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: MorphToastVariant;
}>;

const POSITION_OPTIONS: ReadonlyArray<{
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

type RoundnessChoice = "8" | "16" | "24";

const ROUNDNESS_OPTIONS = [
  { value: "8", label: "8px" },
  { value: "16", label: "16px" },
  { value: "24", label: "24px" },
] as const satisfies ReadonlyArray<{
  label: string;
  value: RoundnessChoice;
}>;

const TYPE_COPY: Record<
  Exclude<MorphTypeChoice, "promise-ok" | "promise-error" | "promise-action">,
  { title: string; description: string; actionLabel: string }
> = {
  default: {
    title: "Notification sent",
    description: "Dispatched using your selected surface and color role.",
    actionLabel: "View details",
  },
  loading: {
    title: "Syncing workspace...",
    description: "Streaming configuration deltas from edge cluster.",
    actionLabel: "Cancel",
  },
  success: {
    title: "Cluster synchronized",
    description: "All 48 edge compute nodes acknowledged v2.9.1 within 14ms.",
    actionLabel: "View nodes",
  },
  error: {
    title: "Replica heartbeat lost",
    description: "Read replica us-east-2 missed 3 consecutive health checks.",
    actionLabel: "Failover",
  },
  warning: {
    title: "Memory threshold",
    description: "Indexing worker heap reached 88% capacity on pod 4.",
    actionLabel: "Flush cache",
  },
  info: {
    title: "Runtime patched",
    description: "Rolling update scheduled for zero-downtime swap.",
    actionLabel: "Changelog",
  },
  action: {
    title: "Review pending diff",
    description: "14 schema migrations are queued before applying to prod.",
    actionLabel: "Inspect",
  },
};

interface LiveMorphConfig {
  variant: MorphToastVariant;
  tone: MorphToastColor;
  position: ToastPosition;
  duration: number;
  roundness: number;
  autopilot: boolean;
  closeButton: boolean;
  showAction: boolean;
  showDescription: boolean;
  exiting: boolean;
}

interface LiveMorphStore {
  getSnapshot: () => LiveMorphConfig;
  subscribe: (listener: () => void) => () => void;
}

function LiveMorphToast({
  id,
  title,
  description,
  state,
  lockedColor,
  refreshKey,
  actionLabel,
  store,
  onDismiss,
}: {
  id: string | number;
  title: string;
  description?: string | undefined;
  state?: MorphToastState | undefined;
  lockedColor?: MorphToastColor | undefined;
  refreshKey?: string | undefined;
  actionLabel?: string | undefined;
  store: LiveMorphStore;
  onDismiss: () => void;
}) {
  const cfg = useSyncExternalStore(store.subscribe, store.getSnapshot);
  const morphDuration = Number.isFinite(cfg.duration) ? cfg.duration : null;

  return (
    <MorphToast
      id={id}
      title={title}
      description={cfg.showDescription ? description : undefined}
      variant={cfg.variant}
      color={lockedColor ?? cfg.tone}
      state={state}
      position={cfg.position}
      duration={morphDuration}
      roundness={cfg.roundness}
      autopilot={cfg.autopilot}
      closeButton={cfg.closeButton}
      exiting={cfg.exiting}
      refreshKey={refreshKey}
      action={
        cfg.showAction && actionLabel
          ? { label: actionLabel, onClick: () => {} }
          : undefined
      }
      onDismiss={onDismiss}
    />
  );
}

function MorphToastWorkbench() {
  const [toastType, setToastType] = useState<MorphTypeChoice>("default");
  const [variant, setVariant] = useState<MorphToastVariant>("direction-accent");
  const [tone, setTone] = useState<MorphToastColor>(DEFAULT_MORPH_COLOR);
  const [position, setPosition] = useState<ToastPosition>("top-center");
  const [timerChoice, setTimerChoice] = useState<TimerChoice>("5000");
  const [stackChoice, setStackChoice] = useState<StackChoice>("collapsed");
  const [roundnessChoice, setRoundnessChoice] = useState<RoundnessChoice>("16");
  const [autopilot, setAutopilot] = useState(true);
  const [closeButton, setCloseButton] = useState(true);
  const [showAction, setShowAction] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [exiting, setExiting] = useState(false);

  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    for (const id of timersRef.current) clearTimeout(id);
    timersRef.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const roundness = Number.parseInt(roundnessChoice, 10);
  const duration =
    timerChoice === "infinite" ? Infinity : Number.parseInt(timerChoice, 10);

  const liveConfig: LiveMorphConfig = useMemo(
    () => ({
      variant,
      tone,
      position,
      duration,
      roundness,
      autopilot,
      closeButton,
      showAction,
      showDescription,
      exiting,
    }),
    [
      autopilot,
      closeButton,
      duration,
      exiting,
      position,
      roundness,
      showAction,
      showDescription,
      tone,
      variant,
    ],
  );

  const liveConfigRef = useRef<LiveMorphConfig>(liveConfig);
  const listenersRef = useRef<Set<() => void>>(new Set());

  const store = useMemo<LiveMorphStore>(
    () => ({
      getSnapshot: () => liveConfigRef.current,
      subscribe: (listener) => {
        listenersRef.current.add(listener);
        return () => {
          listenersRef.current.delete(listener);
        };
      },
    }),
    [],
  );

  useEffect(() => {
    liveConfigRef.current = liveConfig;
    for (const listener of listenersRef.current) {
      listener();
    }
  }, [liveConfig]);

  const lockedSemanticColor = SEMANTIC_LOCKED_COLORS[toastType];
  const isColorLocked = lockedSemanticColor !== undefined;
  const isPromise =
    toastType === "promise-ok" ||
    toastType === "promise-error" ||
    toastType === "promise-action";

  const emitMorph = useCallback(
    (opts: {
      id?: string | number | undefined;
      title: string;
      description?: string | undefined;
      state?: MorphToastState | undefined;
      lockedColor?: MorphToastColor | undefined;
      duration?: number | undefined;
      refreshKey?: string | undefined;
      actionLabel?: string | undefined;
    }) => {
      const cfg = liveConfigRef.current;
      const resolvedDuration = opts.duration ?? cfg.duration;

      return toast.custom(
        (toastId) => (
          <LiveMorphToast
            id={toastId}
            title={opts.title}
            description={opts.description}
            state={opts.state}
            lockedColor={opts.lockedColor}
            refreshKey={opts.refreshKey}
            actionLabel={opts.actionLabel}
            store={store}
            onDismiss={() => toast.dismiss(toastId)}
          />
        ),
        {
          ...(opts.id !== undefined ? { id: opts.id } : {}),
          toasterId: WORKBENCH_TOASTER_ID,
          position: cfg.position,
          duration: resolvedDuration,
          className: "zen-morph-toast-item",
        },
      );
    },
    [store],
  );

  const triggerToast = () => {
    if (isPromise) {
      const id = `morph-promise-${Date.now()}`;
      emitMorph({
        id,
        title: TYPE_COPY.loading.title,
        state: "loading",
        duration: PROMISE_RESOLVE_MS + 1000,
        refreshKey: "loading",
      });

      const outcome: "success" | "error" | "action" =
        toastType === "promise-ok"
          ? "success"
          : toastType === "promise-error"
            ? "error"
            : "action";
      const lockedColor: MorphToastColor | undefined =
        outcome === "success"
          ? "success"
          : outcome === "error"
            ? "destructive"
            : undefined;

      const timer = setTimeout(() => {
        emitMorph({
          id,
          title: TYPE_COPY[outcome].title,
          description: TYPE_COPY[outcome].description,
          state: outcome,
          lockedColor,
          duration: PROMISE_RESOLVED_DURATION_MS,
          refreshKey: outcome,
          actionLabel: TYPE_COPY[outcome].actionLabel,
        });
      }, PROMISE_RESOLVE_MS);
      timersRef.current.push(timer);
      return;
    }

    const copy = TYPE_COPY[toastType];
    emitMorph({
      title: copy.title,
      description: toastType === "loading" ? undefined : copy.description,
      state: toastType === "default" ? undefined : toastType,
      lockedColor: lockedSemanticColor,
      duration,
      actionLabel: toastType === "loading" ? undefined : copy.actionLabel,
    });
  };

  const handleReset = () => {
    clearTimers();
    toast.dismiss();
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6"
      controls={
        <div className="flex w-full flex-col gap-2.5">
          {/* Row 1: Identity & surface */}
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
                onValueChange={(next) => setToastType(next as MorphTypeChoice)}
              >
                <SelectTrigger
                  aria-label="Type"
                  size="sm"
                  className="border-line bg-card text-card-foreground hover:border-control h-8 w-44 rounded-lg px-2.5"
                >
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent className="min-w-44">
                  {MORPH_TYPE_OPTIONS.map((item) => (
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

          {/* Row 2: Placement, timing & queue */}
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
                  className="border-line bg-card text-card-foreground hover:border-control h-8 w-44 rounded-lg px-2.5"
                >
                  <SelectValue placeholder="Position" />
                </SelectTrigger>
                <SelectContent className="min-w-44">
                  {POSITION_OPTIONS.map((item) => (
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

          {/* Row 3: Morph geometry & options */}
          <div className="flex w-full flex-wrap items-end gap-x-3 gap-y-2.5">
            <BackgroundEffectTabs
              label="Roundness"
              value={roundnessChoice}
              options={ROUNDNESS_OPTIONS}
              onValueChange={setRoundnessChoice}
            />
            <BackgroundEffectDivider />
            <div className="flex shrink-0 flex-col gap-1">
              <Typography
                as="span"
                variant="fineprint"
                className="text-foreground-subtle px-0.5 leading-none font-medium tracking-wider uppercase"
              >
                Options
              </Typography>
              <div className="flex h-8 flex-wrap items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant={showDescription ? "secondary" : "outline"}
                  aria-pressed={showDescription}
                  onClick={() => setShowDescription((prev) => !prev)}
                >
                  Description
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={showAction ? "secondary" : "outline"}
                  aria-pressed={showAction}
                  onClick={() => setShowAction((prev) => !prev)}
                >
                  Action
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={closeButton ? "secondary" : "outline"}
                  aria-pressed={closeButton}
                  onClick={() => setCloseButton((prev) => !prev)}
                >
                  Close
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={autopilot ? "secondary" : "outline"}
                  aria-pressed={autopilot}
                  onClick={() => setAutopilot((prev) => !prev)}
                >
                  Autopilot
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant={exiting ? "destructive-tint" : "outline"}
                  aria-pressed={exiting}
                  onClick={() => setExiting((prev) => !prev)}
                >
                  Exiting
                </Button>
              </div>
            </div>
          </div>
        </div>
      }
    >
      <Toaster
        id={WORKBENCH_TOASTER_ID}
        position={position}
        expand={stackChoice === "expanded"}
        visibleToasts={4}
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
        <Button type="button" variant="outline" size="md" onClick={handleReset}>
          <RotateCcw aria-hidden="true" className="size-4" />
          Reset
        </Button>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("feedback", "toast", "Widgets", "morph-toast"),
  component: MorphToast,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Morph Toast",
  render: () => <MorphToastWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Glass" }));
    await userEvent.click(
      canvas.getByRole("button", { name: "Trigger Toast" }),
    );
    await waitFor(async () => {
      const status = document.querySelector("[data-slot='morph-toast']");
      await expect(status).not.toBeNull();
      await expect(status).toHaveAttribute("data-variant", "glass");
    });
    await userEvent.click(canvas.getByRole("button", { name: "Reset" }));
  },
});
