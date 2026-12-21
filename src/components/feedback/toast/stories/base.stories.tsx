import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Info,
  Layers,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Card, CardContent } from "#components/panels/card";
import {
  toast,
  type ToastColor,
  Toaster,
  type ToastPosition,
  type ToastVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";
import { useState } from "react";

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
  tintButton: StoryButtonVariant;
  solidButton: StoryButtonVariant;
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
    tintButton: "subtle",
    solidButton: "secondary",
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
    tintButton: "primary-tint",
    solidButton: "primary",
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
    tintButton: "secondary-tint",
    solidButton: "secondary",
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
    tintButton: "success-tint",
    solidButton: "success",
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
    tintButton: "warning-tint",
    solidButton: "warning",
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
    tintButton: "destructive-tint",
    solidButton: "destructive",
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
    tintButton: "info-tint",
    solidButton: "info",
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
    tintButton: "primary-tint",
    solidButton: "primary",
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

      <div className="border-line bg-section grid grid-cols-1 gap-3 rounded-xl border p-5 sm:grid-cols-3">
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
      </div>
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
        <div className="border-line bg-section grid grid-cols-1 gap-2 border-b px-5 py-3.5 lg:grid-cols-12 lg:items-center lg:gap-3 lg:px-6">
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
        </div>

        <div className="divide-line divide-y">
          {ROLE_ROWS.map((row) => (
            <div
              key={row.tone}
              className="hover:bg-highlight grid grid-cols-1 gap-3 px-5 py-3.5 transition-colors lg:grid-cols-12 lg:items-center lg:px-6"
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
                    : v.variant === "tint"
                      ? row.tintButton
                      : v.variant === "glass"
                        ? "secondary-tint"
                        : v.variant === "solid"
                          ? row.solidButton
                          : "outline";

                return (
                  <div key={v.variant} className="lg:col-span-2">
                    <Button
                      variant={buttonVariant}
                      size="xs"
                      className="w-full justify-center"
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
            </div>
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                  variant={row.tintButton}
                  size="sm"
                  className="w-full justify-center"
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
        </div>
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
