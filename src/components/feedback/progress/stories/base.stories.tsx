import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  Progress,
  type ProgressColor,
  type ProgressSize,
  type ProgressTrackVariant,
  type ProgressVariant,
} from "../index";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const COLOR_ROWS: ReadonlyArray<{
  tone: ProgressColor;
  label: string;
  usage: string;
  dotClass: string;
  value: number;
}> = [
  {
    tone: "primary",
    label: "Primary",
    usage: "Default active task and upload progress",
    dotClass: "bg-primary",
    value: 76,
  },
  {
    tone: "secondary",
    label: "Secondary",
    usage: "Supporting hierarchy and secondary tasks",
    dotClass: "bg-secondary-ink",
    value: 64,
  },
  {
    tone: "success",
    label: "Success",
    usage: "Completed checks, healthy quotas",
    dotClass: "bg-success",
    value: 92,
  },
  {
    tone: "warning",
    label: "Warning",
    usage: "Approaching limits or threshold alerts",
    dotClass: "bg-warning",
    value: 68,
  },
  {
    tone: "destructive",
    label: "Destructive",
    usage: "Over budget, failed, or critical usage",
    dotClass: "bg-destructive",
    value: 86,
  },
  {
    tone: "info",
    label: "Info",
    usage: "Background sync, indexing, telemetry",
    dotClass: "bg-info",
    value: 54,
  },
  {
    tone: "rose",
    label: "Rose",
    usage: "Engagement, curated goals, and highlights",
    dotClass: "bg-rose",
    value: 72,
  },
  {
    tone: "orange",
    label: "Orange",
    usage: "Throughput, build pipelines, and load",
    dotClass: "bg-orange",
    value: 62,
  },
  {
    tone: "amber",
    label: "Amber",
    usage: "Queue depth and warm-up progress",
    dotClass: "bg-amber",
    value: 70,
  },
  {
    tone: "gold",
    label: "Gold",
    usage: "Milestone rewards and tier completion",
    dotClass: "bg-gold",
    value: 84,
  },
  {
    tone: "olive",
    label: "Olive",
    usage: "Archive retention and storage quotas",
    dotClass: "bg-olive",
    value: 58,
  },
  {
    tone: "emerald",
    label: "Emerald",
    usage: "Verification and sustainability targets",
    dotClass: "bg-emerald",
    value: 90,
  },
  {
    tone: "teal",
    label: "Teal",
    usage: "Environment sync and wellness tracking",
    dotClass: "bg-teal",
    value: 78,
  },
  {
    tone: "cyan",
    label: "Cyan",
    usage: "Stream buffers and cache hit ratios",
    dotClass: "bg-cyan",
    value: 66,
  },
  {
    tone: "indigo",
    label: "Indigo",
    usage: "Analytics compute and deep batch jobs",
    dotClass: "bg-indigo",
    value: 74,
  },
  {
    tone: "violet",
    label: "Violet",
    usage: "Secondary metrics and auxiliary tasks",
    dotClass: "bg-violet",
    value: 80,
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    usage: "Media transcoding and creative exports",
    dotClass: "bg-fuchsia",
    value: 60,
  },
  {
    tone: "neutral",
    label: "Neutral",
    usage: "Quiet bars and low-emphasis status",
    dotClass: "bg-foreground-muted",
    value: 46,
  },
];

const ALL_COLORS: ReadonlyArray<ProgressColor> = COLOR_ROWS.map(
  (row) => row.tone,
);
const VARIANTS: ReadonlyArray<ProgressVariant> = [
  "solid",
  "tinted",
  "gradient",
];
const SIZES: ReadonlyArray<{
  size: ProgressSize;
  px: string;
}> = [
  { size: "xs", px: "4px" },
  { size: "sm", px: "6px" },
  { size: "md", px: "8px" },
  { size: "lg", px: "12px" },
  { size: "xl", px: "16px" },
];
const ALL_SIZE_OPTIONS: ReadonlyArray<ProgressSize> = SIZES.map(
  (item) => item.size,
);
const TRACKS: ReadonlyArray<{
  track: ProgressTrackVariant;
  label: string;
  hint: string;
}> = [
  { track: "default", label: "Default", hint: "bg-inset" },
  { track: "well", label: "Well", hint: "bg-inset + border-line" },
  { track: "subtle", label: "Subtle", hint: "bg-section" },
];
const ALL_TRACK_OPTIONS: ReadonlyArray<ProgressTrackVariant> = TRACKS.map(
  (item) => item.track,
);

const STATE_STEPS: ReadonlyArray<{
  label: string;
  hint: string;
  value: number;
  tone: ProgressColor;
  variant: ProgressVariant;
}> = [
  {
    label: "Empty",
    hint: "0% · awaiting start",
    value: 0,
    tone: "neutral",
    variant: "solid",
  },
  {
    label: "Queued",
    hint: "25% · starting",
    value: 25,
    tone: "info",
    variant: "tinted",
  },
  {
    label: "Halfway",
    hint: "50% · steady",
    value: 50,
    tone: "primary",
    variant: "solid",
  },
  {
    label: "Near limit",
    hint: "78% · watch quota",
    value: 78,
    tone: "warning",
    variant: "gradient",
  },
  {
    label: "Complete",
    hint: "100% · finished",
    value: 100,
    tone: "success",
    variant: "tinted",
  },
];

const meta = preview.meta({
  ...title("feedback", "progress", "Base"),
  component: Progress,
  args: {
    value: 68,
    size: "md",
    variant: "solid",
    trackVariant: "default",
    showValue: true,
    indeterminate: false,
    label: "Upload progress",
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: [...ALL_SIZE_OPTIONS] },
    color: { control: "select", options: [...ALL_COLORS] },
    trackVariant: { control: "select", options: [...ALL_TRACK_OPTIONS] },
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    showValue: { control: "boolean" },
    indeterminate: { control: "boolean" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Progress playground"
      description="Accessible linear progress bar matching CircularProgress with solid, tinted, and gradient styles, seven semantic colors, three tracks, and reduced-motion indeterminate mode."
      specs={["solid / tinted / gradient", "xs–xl", "3 track variants"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-lg">
        <Progress {...args} />
      </div>
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic color × style matrix"
      title="Solid, tinted & gradient bars"
      description="Compare all seven semantic roles side-by-side across solid fills, soft tinted tracks with crisp ink indicators, and subtle same-family SVG gradients."
      specs={[
        "solid: semantic fill",
        "tinted: subtle track + ink fill",
        "gradient: dual-token linearGradient",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-5xl overflow-hidden rounded-xl border">
        <Grid
          cols="none"
          gap="none"
          className="border-line bg-section grid-cols-1 gap-2 border-b px-5 py-3.5 md:grid-cols-12 md:items-center md:gap-4 md:px-6"
        >
          <div className="md:col-span-3">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Color Role
            </Typography>
          </div>
          {[
            { label: "Solid", hint: "Full fill" },
            { label: "Tinted", hint: "Subtle track" },
            { label: "Gradient", hint: "Dual token" },
          ].map((col) => (
            <div key={col.label} className="hidden md:col-span-3 md:block">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                {col.label}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle ml-2 font-mono text-xs"
              >
                {col.hint}
              </Typography>
            </div>
          ))}
        </Grid>

        <div className="divide-line divide-y">
          {COLOR_ROWS.map((row) => (
            <Grid
              cols="none"
              gap="md"
              key={row.tone}
              className="hover:bg-highlight grid-cols-1 px-5 py-4 transition-colors md:grid-cols-12 md:items-center md:px-6"
            >
              <div className="flex min-w-0 flex-col gap-1 md:col-span-3">
                <div className="flex items-center gap-2.5">
                  <div
                    aria-hidden="true"
                    className={cn("size-2 shrink-0 rounded-full", row.dotClass)}
                  />
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    {row.label}
                  </Typography>
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle pl-4 text-xs leading-relaxed"
                >
                  {row.usage}
                </Typography>
              </div>

              <div className="flex flex-col gap-1 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Solid
                </Typography>
                <Progress
                  value={row.value}
                  size="md"
                  variant="solid"
                  color={row.tone}
                  aria-label={`${row.label} solid progress`}
                />
              </div>

              <div className="flex flex-col gap-1 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Tinted
                </Typography>
                <Progress
                  value={row.value}
                  size="md"
                  variant="tinted"
                  color={row.tone}
                  aria-label={`${row.label} tinted progress`}
                />
              </div>

              <div className="flex flex-col gap-1 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Gradient
                </Typography>
                <Progress
                  value={row.value}
                  size="md"
                  variant="gradient"
                  color={row.tone}
                  aria-label={`${row.label} gradient progress`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const SizesAndTracks = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Sizes"
        subtitle="Height scale"
        title="Progress bar heights"
        description="Five proportional height steps from compact inline indicators (4px) to emphasized dashboard meters (16px)."
        specs={["xs: 4px", "sm: 6px", "md: 8px", "lg: 12px", "xl: 16px"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card divide-line divide-y rounded-xl border px-6">
          {SIZES.map(({ size, px }) => (
            <Grid
              cols="none"
              gap="none"
              key={size}
              className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex items-baseline gap-2 sm:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-semibold uppercase"
                >
                  {size}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {px}
                </Typography>
              </div>
              <div className="sm:col-span-9">
                <Progress
                  value={68}
                  size={size}
                  variant="gradient"
                  color="primary"
                  aria-label={`${size} progress`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </Stage>

      <Stage
        category="Tracks"
        subtitle="Background rail surfaces"
        title="Track variants"
        description="Choose between inset default, bordered well, or quiet section tracks to match surrounding surface hierarchy."
        specs={["default", "well", "subtle"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols={3} gap="md">
          {TRACKS.map(({ track, label, hint }) => (
            <Card key={track} variant="default" className="h-full">
              <CardContent className="flex flex-col gap-4 py-5">
                <div className="flex items-baseline justify-between gap-2">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    {label}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    {hint}
                  </Typography>
                </div>
                <Progress
                  value={58}
                  size="md"
                  trackVariant={track}
                  aria-label={`${label} track`}
                />
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});

export const Indeterminate = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Indeterminate"
      subtitle="Unknown duration"
      title="Indeterminate sliding bars"
      description="Smooth sliding activity track for operations without a known completion count, respecting prefers-reduced-motion."
      specs={["indeterminate", "solid / tinted / gradient", "motion-reduce"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid cols={3} gap="md" className="mx-auto max-w-5xl">
        {VARIANTS.map((variant, idx) => {
          const tones: ReadonlyArray<ProgressColor> = [
            "primary",
            "info",
            "violet",
          ];
          return (
            <Card key={variant} variant="elevated" className="h-full">
              <CardContent className="flex flex-col gap-4 py-6">
                <div className="flex items-baseline justify-between gap-2">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium capitalize"
                  >
                    {variant}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    variant=&apos;{variant}&apos;
                  </Typography>
                </div>
                <Progress
                  indeterminate
                  size="md"
                  variant={variant}
                  color={tones[idx]}
                  label="Synchronizing..."
                />
              </CardContent>
            </Card>
          );
        })}
      </Grid>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="States"
        subtitle="Completion progression"
        title="Determinate progress milestones"
        description="Clean alignment across empty, queued, midpoint, near-limit, and completed readings."
        specs={["0%", "25%", "50%", "78%", "100%"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card divide-line divide-y rounded-xl border px-6">
          {STATE_STEPS.map((step) => (
            <Grid
              cols="none"
              gap="none"
              key={step.label}
              className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex flex-col gap-0.5 sm:col-span-4">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {step.label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {step.hint}
                </Typography>
              </div>
              <div className="sm:col-span-8">
                <Progress
                  value={step.value}
                  size="md"
                  variant={step.variant}
                  color={step.tone}
                  showValue
                  aria-label={`${step.label} progress`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </Stage>

      <Stage
        category="States"
        subtitle="Labels & custom formatting"
        title="Custom readouts and bounds"
        description="Display human-readable ratios or formatted units via valueFormat alongside custom min/max bounds."
        specs={["label", "showValue", "valueFormat"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="md" className="grid-cols-1 md:grid-cols-2">
          <Card variant="section" className="h-full">
            <CardHeader className="pb-2">
              <CardTitle
                as="h3"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Storage quota
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pb-6">
              <Progress
                label="Workspace assets"
                value={84}
                max={100}
                size="md"
                variant="gradient"
                color="warning"
                showValue
                valueFormat={(pct) => `${pct} / 100 GB`}
              />
              <Progress
                label="Archive backups"
                value={42}
                max={100}
                size="md"
                variant="tinted"
                color="primary"
                showValue
                valueFormat={(pct) => `${pct} / 100 GB`}
              />
            </CardContent>
          </Card>

          <Card variant="section" className="h-full">
            <CardHeader className="pb-2">
              <CardTitle
                as="h3"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Verification checks
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 pb-6">
              <Progress
                label="Suite coverage"
                value={18}
                max={20}
                size="md"
                variant="tinted"
                color="success"
                showValue
                valueFormat={(pct) => `${pct}% passing`}
              />
              <Progress
                label="Pending migrations"
                value={3}
                max={12}
                size="md"
                variant="solid"
                color="info"
                showValue
                valueFormat={(pct) => `${pct}% applied`}
              />
            </CardContent>
          </Card>
        </Grid>
      </Stage>
    </div>
  ),
});
