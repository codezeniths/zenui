import {
  Activity,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  CircularProgress,
  type CircularProgressColor,
  type CircularProgressSize,
  type CircularProgressVariant,
} from "../index";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const COLOR_ROWS: ReadonlyArray<{
  tone: CircularProgressColor;
  label: string;
  usage: string;
  dotClass: string;
  value: number;
}> = [
  {
    tone: "primary",
    label: "Primary",
    usage: "Default active progress and focal gauges",
    dotClass: "bg-primary",
    value: 76,
  },
  {
    tone: "secondary",
    label: "Secondary",
    usage: "Supporting hierarchy and secondary gauges",
    dotClass: "bg-secondary-ink",
    value: 64,
  },
  {
    tone: "success",
    label: "Success",
    usage: "Healthy quotas, passing checks, completion",
    dotClass: "bg-success",
    value: 94,
  },
  {
    tone: "warning",
    label: "Warning",
    usage: "Approaching limits or attention thresholds",
    dotClass: "bg-warning",
    value: 68,
  },
  {
    tone: "destructive",
    label: "Destructive",
    usage: "Exceeded budgets, errors, critical saturation",
    dotClass: "bg-destructive",
    value: 88,
  },
  {
    tone: "info",
    label: "Info",
    usage: "Background sync, indexing, telemetry load",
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
    usage: "Auxiliary series and secondary highlights",
    dotClass: "bg-violet",
    value: 82,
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
    usage: "Subtle resting gauges and quiet metrics",
    dotClass: "bg-foreground-muted",
    value: 46,
  },
];

const ALL_COLORS: ReadonlyArray<CircularProgressColor> = COLOR_ROWS.map(
  (row) => row.tone,
);
const VARIANTS: ReadonlyArray<CircularProgressVariant> = [
  "solid",
  "tinted",
  "gradient",
];
const SIZES: ReadonlyArray<{
  size: CircularProgressSize;
  px: string;
  weight: string;
}> = [
  { size: "xs", px: "24px", weight: "4.5" },
  { size: "sm", px: "32px", weight: "5" },
  { size: "md", px: "48px", weight: "5.5" },
  { size: "lg", px: "64px", weight: "6.5" },
  { size: "xl", px: "96px", weight: "7.5" },
  { size: "2xl", px: "128px", weight: "8.5" },
  { size: "3xl", px: "160px", weight: "9.5" },
];
const ALL_SIZE_OPTIONS: ReadonlyArray<CircularProgressSize> = SIZES.map(
  (item) => item.size,
);

const STATE_STEPS: ReadonlyArray<{
  label: string;
  hint: string;
  value: number;
  tone: CircularProgressColor;
  variant: CircularProgressVariant;
}> = [
  {
    label: "Empty",
    hint: "0% · awaiting start",
    value: 0,
    tone: "neutral",
    variant: "solid",
  },
  {
    label: "Starting",
    hint: "25% · queued work",
    value: 25,
    tone: "info",
    variant: "tinted",
  },
  {
    label: "Halfway",
    hint: "50% · steady progress",
    value: 50,
    tone: "primary",
    variant: "solid",
  },
  {
    label: "Near limit",
    hint: "78% · threshold alert",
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
  ...title("feedback", "circular-progress", "Base"),
  component: CircularProgress,
  args: {
    value: 72,
    size: "xl",
    variant: "solid",
    showValue: true,
    indeterminate: false,
    "aria-label": "Completion ring",
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: [...ALL_SIZE_OPTIONS] },
    color: { control: "select", options: [...ALL_COLORS] },
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    strokeWidth: { control: { type: "range", min: 2, max: 14, step: 0.5 } },
    showValue: { control: "boolean" },
    indeterminate: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="CircularProgress playground"
      description="Radial SVG progress indicator with refined stroke weight, solid/tinted/gradient styles, seven semantic colors, crisp tracks, and upright indeterminate content."
      specs={["solid / tinted / gradient", "xs–3xl", "7 semantic colors"]}
      surface="ambient"
      height="medium"
    >
      <CircularProgress {...args} />
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic color × style matrix"
      title="Solid, tinted & gradient rings"
      description="Compare all seven semantic roles across crisp solid arcs, soft pastel tinted discs with matched ink strokes, and subtle same-family SVG gradients."
      specs={[
        "solid: semantic arc + hairline track",
        "tinted: subtle disc + ink arc",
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
          className="border-line bg-section grid-cols-5 items-center gap-3 border-b px-5 py-3.5 sm:gap-4 sm:px-6"
        >
          <div className="col-span-2 flex min-w-0 flex-col gap-0.5">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Color Role
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              7 semantic tones
            </Typography>
          </div>
          {[
            { label: "Solid", hint: "Full arc" },
            { label: "Tinted", hint: "Soft disc" },
            { label: "Gradient", hint: "Dual token" },
          ].map((col) => (
            <div
              key={col.label}
              className="flex min-w-0 flex-col items-center gap-0.5 text-center"
            >
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                {col.label}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle hidden font-mono text-xs sm:block"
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
              gap="none"
              key={row.tone}
              className="hover:bg-highlight grid-cols-5 items-center gap-3 px-5 py-4 transition-colors sm:gap-4 sm:px-6"
            >
              <div className="col-span-2 flex min-w-0 flex-col gap-1">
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

              <div className="flex items-center justify-center">
                <CircularProgress
                  value={row.value}
                  size="lg"
                  variant="solid"
                  color={row.tone}
                  aria-label={`${row.label} solid progress`}
                />
              </div>
              <div className="flex items-center justify-center">
                <CircularProgress
                  value={row.value}
                  size="lg"
                  variant="tinted"
                  color={row.tone}
                  aria-label={`${row.label} tinted progress`}
                />
              </div>
              <div className="flex items-center justify-center">
                <CircularProgress
                  value={row.value}
                  size="lg"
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

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Horizontal diameter ladder"
      title="Circular progress sizes"
      description="All seven diameter steps aligned horizontally from compact inline badges (24px) up to display KPI rings (160px), with proportional default stroke weights."
      specs={["xs: 24px", "md: 48px", "lg: 64px", "xl: 96px", "3xl: 160px"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-5xl overflow-x-auto rounded-xl border px-6 py-8">
        <div className="flex min-w-max flex-nowrap items-end justify-between gap-6">
          {SIZES.map(({ size, px, weight }) => (
            <div
              key={size}
              className="flex shrink-0 flex-col items-center gap-3"
            >
              <CircularProgress
                value={68}
                size={size}
                variant="gradient"
                color="primary"
                aria-label={`${size} ring`}
              />
              <div className="flex flex-col items-center gap-0.5 text-center">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-semibold uppercase"
                >
                  {size}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs whitespace-nowrap"
                >
                  {px} · sw {weight}
                </Typography>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const Indeterminate = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <Stage
        category="Indeterminate"
        subtitle="Spinning activity rings"
        title="Indeterminate styles and colors"
        description="For tasks with unknown duration, the SVG arc rotates smoothly while honoring prefers-reduced-motion and keeping optional centered content upright."
        specs={["indeterminate", "motion-reduce safe", "upright children"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="md" className="grid-cols-1 sm:grid-cols-3">
          {VARIANTS.map((variant) => (
            <Card key={variant} variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center justify-center gap-4 py-8">
                <CircularProgress
                  indeterminate
                  size="xl"
                  variant={variant}
                  color="primary"
                  aria-label={`Indeterminate ${variant}`}
                />
                <div className="flex flex-col items-center gap-0.5 text-center">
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
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Indeterminate"
        subtitle="Scales & semantic tones"
        title="Spinning sizes and centered icons"
        description="Match spinning indicators to inline actions, toolbar buttons, or full-card loading states with optional stationary icons."
        specs={["sm–xl", "stationary icon slot", "semantic tones"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <div className="border-line bg-card flex flex-wrap items-end justify-center gap-10 rounded-xl border px-6 py-7">
            {(["sm", "md", "lg", "xl"] as const).map((size, idx) => {
              const tone = (["neutral", "info", "primary", "violet"] as const)[
                idx
              ];
              return (
                <div key={size} className="flex flex-col items-center gap-2.5">
                  <CircularProgress
                    indeterminate
                    size={size}
                    variant={idx % 2 === 0 ? "solid" : "gradient"}
                    color={tone}
                    aria-label={`${size} spinning`}
                  />
                  <Typography
                    as="span"
                    className="text-foreground-muted font-mono text-xs uppercase"
                  >
                    {size}
                  </Typography>
                </div>
              );
            })}
          </div>

          <Grid cols="none" gap="md" className="grid-cols-1 sm:grid-cols-3">
            <div className="border-line bg-section flex items-center gap-4 rounded-xl border p-5">
              <CircularProgress
                indeterminate
                size="lg"
                variant="tinted"
                color="info"
                aria-label="Syncing"
              >
                <Activity aria-hidden="true" className="text-info-ink size-5" />
              </CircularProgress>
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Syncing records
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  Tinted · upright icon
                </Typography>
              </div>
            </div>

            <div className="border-line bg-section flex items-center gap-4 rounded-xl border p-5">
              <CircularProgress
                indeterminate
                size="lg"
                variant="gradient"
                color="violet"
                aria-label="Analyzing"
              >
                <Sparkles
                  aria-hidden="true"
                  className="text-violet-ink size-5"
                />
              </CircularProgress>
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Generating summary
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  Gradient · upright icon
                </Typography>
              </div>
            </div>

            <div className="border-line bg-section flex items-center gap-4 rounded-xl border p-5">
              <CircularProgress
                indeterminate
                size="lg"
                variant="solid"
                color="primary"
                aria-label="Verifying"
              >
                <Loader2
                  aria-hidden="true"
                  className="text-foreground-muted size-4"
                />
              </CircularProgress>
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Verifying bundle
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  Solid · upright icon
                </Typography>
              </div>
            </div>
          </Grid>
        </div>
      </Stage>
    </div>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="States"
        subtitle="Completion progression"
        title="Determinate progress states"
        description="Consistent visual spacing across empty, queued, midpoint, threshold, and complete milestones."
        specs={["0%", "25%", "50%", "78%", "100%"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="md"
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-5"
        >
          {STATE_STEPS.map((step) => (
            <Card key={step.label} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center justify-center gap-4 px-4 py-6 text-center">
                <CircularProgress
                  value={step.value}
                  size="lg"
                  variant={step.variant}
                  color={step.tone}
                  aria-label={`${step.label} progress`}
                />
                <div className="flex flex-col gap-0.5">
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
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="States"
        subtitle="Formatting & stroke weights"
        title="Custom readouts and stroke thickness"
        description="Customize the center slot with formatted ratios or icons, and tune strokeWidth explicitly when matching denser or lighter dashboards."
        specs={["valueFormat", "children", "strokeWidth"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="md" className="grid-cols-1 md:grid-cols-2">
          <Card variant="section" className="h-full">
            <CardHeader className="pb-3">
              <CardTitle
                as="h3"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Custom center content
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-around gap-6 pb-6">
              <div className="flex flex-col items-center gap-2">
                <CircularProgress
                  value={42}
                  max={50}
                  size="xl"
                  variant="tinted"
                  color="primary"
                  valueFormat={(pct) => `${pct}pt`}
                  aria-label="Points score"
                />
                <Typography
                  as="span"
                  className="text-foreground-muted font-mono text-xs"
                >
                  valueFormat
                </Typography>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CircularProgress
                  value={100}
                  size="xl"
                  variant="tinted"
                  color="success"
                  aria-label="Verified"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="text-success-ink size-7"
                  />
                </CircularProgress>
                <Typography
                  as="span"
                  className="text-foreground-muted font-mono text-xs"
                >
                  icon child
                </Typography>
              </div>
              <div className="flex flex-col items-center gap-2">
                <CircularProgress
                  value={94}
                  size="xl"
                  variant="gradient"
                  color="info"
                  aria-label="Security score"
                >
                  <ShieldCheck
                    aria-hidden="true"
                    className="text-info-ink size-7"
                  />
                </CircularProgress>
                <Typography
                  as="span"
                  className="text-foreground-muted font-mono text-xs"
                >
                  gradient + icon
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card variant="section" className="h-full">
            <CardHeader className="pb-3">
              <CardTitle
                as="h3"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Stroke weight override (size=&apos;xl&apos;)
              </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap items-center justify-around gap-6 pb-6">
              {[
                { label: "Thin (4)", sw: 4 },
                { label: "Default (7.5)", sw: undefined },
                { label: "Bold (11)", sw: 11 },
              ].map(({ label, sw }) => (
                <div key={label} className="flex flex-col items-center gap-2">
                  <CircularProgress
                    value={72}
                    size="xl"
                    strokeWidth={sw}
                    variant="solid"
                    color="primary"
                    aria-label={label}
                  />
                  <Typography
                    as="span"
                    className="text-foreground-muted font-mono text-xs"
                  >
                    {label}
                  </Typography>
                </div>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Stage>
    </div>
  ),
});
