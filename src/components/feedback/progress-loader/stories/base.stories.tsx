import { Card, CardContent } from "#components/panels/card";
import {
  ProgressBar,
  type ProgressBarAppearance,
  type ProgressBarSize,
  type ProgressBlockSpacing,
  type ProgressLoaderTint,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const COLOR_ROWS: ReadonlyArray<{
  tone: ProgressLoaderTint;
  label: string;
  usage: string;
  dotClass: string;
  value: number;
}> = [
  {
    tone: "primary",
    label: "Primary",
    usage: "Default active task and build progress",
    dotClass: "bg-primary",
    value: 76,
  },
  {
    tone: "success",
    label: "Success",
    usage: "Deployments, healthy sync, passing checks",
    dotClass: "bg-success",
    value: 88,
  },
  {
    tone: "warning",
    label: "Warning",
    usage: "Approaching quotas or schema migration",
    dotClass: "bg-warning",
    value: 68,
  },
  {
    tone: "destructive",
    label: "Destructive",
    usage: "High-risk operations and budget alerts",
    dotClass: "bg-destructive",
    value: 82,
  },
  {
    tone: "info",
    label: "Info",
    usage: "Background indexing and telemetry sync",
    dotClass: "bg-info",
    value: 56,
  },
  {
    tone: "violet",
    label: "Violet",
    usage: "Secondary workflows and auxiliary jobs",
    dotClass: "bg-violet",
    value: 72,
  },
  {
    tone: "secondary",
    label: "Secondary",
    usage: "Supporting hierarchy and secondary tasks",
    dotClass: "bg-secondary-ink",
    value: 64,
  },
  {
    tone: "rose",
    label: "Rose",
    usage: "Engagement and curated highlights",
    dotClass: "bg-rose",
    value: 74,
  },
  {
    tone: "orange",
    label: "Orange",
    usage: "Throughput and build pipelines",
    dotClass: "bg-orange",
    value: 60,
  },
  {
    tone: "amber",
    label: "Amber",
    usage: "Queue depth and warm-up progress",
    dotClass: "bg-amber",
    value: 68,
  },
  {
    tone: "gold",
    label: "Gold",
    usage: "Milestone rewards and tier completion",
    dotClass: "bg-gold",
    value: 82,
  },
  {
    tone: "olive",
    label: "Olive",
    usage: "Archive retention and storage quotas",
    dotClass: "bg-olive",
    value: 54,
  },
  {
    tone: "emerald",
    label: "Emerald",
    usage: "Verification and sustainability targets",
    dotClass: "bg-emerald",
    value: 88,
  },
  {
    tone: "teal",
    label: "Teal",
    usage: "Environment sync and stream tasks",
    dotClass: "bg-teal",
    value: 76,
  },
  {
    tone: "cyan",
    label: "Cyan",
    usage: "Stream buffers and cache ratios",
    dotClass: "bg-cyan",
    value: 66,
  },
  {
    tone: "indigo",
    label: "Indigo",
    usage: "Analytics compute and batch jobs",
    dotClass: "bg-indigo",
    value: 70,
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    usage: "Media transcoding and creative exports",
    dotClass: "bg-fuchsia",
    value: 58,
  },
  {
    tone: "neutral",
    label: "Neutral",
    usage: "Subtle monochrome progress bars",
    dotClass: "bg-foreground-muted",
    value: 62,
  },
];

const ALL_TINTS: ReadonlyArray<ProgressLoaderTint> = COLOR_ROWS.map(
  (r) => r.tone,
);

const APPEARANCES: ReadonlyArray<ProgressBarAppearance> = [
  "solid",
  "tinted",
  "gradient",
];

const SIZES: ReadonlyArray<{
  size: ProgressBarSize;
  px: string;
}> = [
  { size: "xs", px: "6px" },
  { size: "sm", px: "8px" },
  { size: "md", px: "10px" },
  { size: "lg", px: "14px" },
  { size: "xl", px: "16px" },
];

const BLOCK_SIZES: ReadonlyArray<{
  size: ProgressBarSize;
  px: string;
}> = [
  { size: "xs", px: "14px" },
  { size: "sm", px: "18px" },
  { size: "md", px: "22px" },
  { size: "lg", px: "28px" },
  { size: "xl", px: "32px" },
];

const ALL_SIZE_OPTIONS: ReadonlyArray<ProgressBarSize> = SIZES.map(
  (item) => item.size,
);

const BLOCK_SPACING_PRESETS: ReadonlyArray<{
  spacing: ProgressBlockSpacing;
  label: string;
  hint: string;
}> = [
  { spacing: "tight", label: "Close", hint: "tight · 4px gap" },
  { spacing: "default", label: "Mid", hint: "default · 6px gap" },
  { spacing: "loose", label: "Far", hint: "loose · 8px gap" },
];

const ALL_BLOCK_SPACINGS: ReadonlyArray<ProgressBlockSpacing> =
  BLOCK_SPACING_PRESETS.map((item) => item.spacing);

const meta = preview.meta({
  ...title("feedback", "progress-loader", "Base"),
  component: ProgressBar,
  args: {
    value: 66,
    variant: "linear",
    appearance: "solid",
    size: "md",
    tint: "primary",
    blockSpacing: "default",
    showValue: true,
    indeterminate: false,
    "aria-label": "Task progress",
  },
  argTypes: {
    variant: { control: "select", options: ["linear", "blocks"] },
    appearance: { control: "select", options: [...APPEARANCES] },
    size: { control: "select", options: [...ALL_SIZE_OPTIONS] },
    tint: { control: "select", options: [...ALL_TINTS] },
    blockSpacing: { control: "select", options: [...ALL_BLOCK_SPACINGS] },
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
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
      title="ProgressLoader playground"
      description="Linear and segmented progress loader with a contrast-safe feathered shimmer sheen visible across every palette in both light and dark modes (including white/black primary)."
      specs={["solid / tinted / gradient", "linear / blocks", "adaptive sheen"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-lg">
        <ProgressBar {...args} />
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Default vs segmented bars"
        title="Progress loader variants"
        description="Compare the default continuous linear loader with the segmented bars loader side by side at the standard md weight."
        specs={["variant='linear' (default)", "variant='blocks' (bars)"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col gap-5 py-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Typography
                      as="span"
                      className="text-foreground-emphasis text-base font-semibold"
                    >
                      Default loader
                    </Typography>
                    <Badge variant="tint" color="primary" size="xs">
                      default
                    </Badge>
                  </div>
                  <Typography
                    as="span"
                    className="text-foreground-subtle text-xs leading-relaxed"
                  >
                    Continuous rounded rail with a feathered contrast-safe sheen
                    for uploads, builds, and inline task status.
                  </Typography>
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle shrink-0 font-mono text-xs"
                >
                  linear
                </Typography>
              </div>
              <ProgressBar
                variant="linear"
                appearance="solid"
                size="md"
                tint="primary"
                value={68}
                showValue
                aria-label="Default linear progress loader"
              />
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col gap-5 py-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Typography
                      as="span"
                      className="text-foreground-emphasis text-base font-semibold"
                    >
                      Bars loader
                    </Typography>
                    <Badge variant="surface" color="neutral" size="xs">
                      segmented
                    </Badge>
                  </div>
                  <Typography
                    as="span"
                    className="text-foreground-subtle text-xs leading-relaxed"
                  >
                    Discrete vertical segments with a traveling highlight window
                    for telemetry, pipelines, and terminal-inspired meters.
                  </Typography>
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle shrink-0 font-mono text-xs"
                >
                  blocks
                </Typography>
              </div>
              <ProgressBar
                variant="blocks"
                appearance="gradient"
                size="md"
                tint="primary"
                value={68}
                blockSpacing="tight"
                showValue
                aria-label="Segmented bars progress loader"
              />
            </CardContent>
          </Card>
        </Grid>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Supported appearances"
        title="Default & bars appearances"
        description="Both default linear and segmented bars support solid, tinted, and continuous dual-token gradient fills with semantic color pairings."
        specs={["linear: 3 styles", "blocks: 3 styles", "size='md'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 lg:grid-cols-2">
          <div className="border-line bg-card divide-line overflow-hidden rounded-xl border">
            <div className="border-line bg-section flex items-center justify-between border-b px-5 py-3.5">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Default (linear)
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;linear&apos;
              </Typography>
            </div>
            <div className="divide-line divide-y px-5">
              {(
                [
                  {
                    appearance: "solid",
                    label: "Solid",
                    tone: "primary",
                    val: 72,
                  },
                  {
                    appearance: "tinted",
                    label: "Tinted",
                    tone: "success",
                    val: 84,
                  },
                  {
                    appearance: "gradient",
                    label: "Gradient",
                    tone: "info",
                    val: 64,
                  },
                ] as const
              ).map(({ appearance, label, tone, val }) => (
                <div key={appearance} className="flex flex-col gap-2.5 py-4">
                  <div className="flex items-baseline justify-between">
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
                      appearance=&apos;{appearance}&apos;
                    </Typography>
                  </div>
                  <ProgressBar
                    variant="linear"
                    appearance={appearance}
                    size="md"
                    tint={tone}
                    value={val}
                    showValue
                    aria-label={`Linear ${label} loader`}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-line bg-card divide-line overflow-hidden rounded-xl border">
            <div className="border-line bg-section flex items-center justify-between border-b px-5 py-3.5">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
              >
                Bars (blocks)
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;blocks&apos;
              </Typography>
            </div>
            <div className="divide-line divide-y px-5">
              {(
                [
                  {
                    appearance: "solid",
                    label: "Solid",
                    tone: "primary",
                    val: 72,
                  },
                  {
                    appearance: "tinted",
                    label: "Tinted",
                    tone: "success",
                    val: 84,
                  },
                  {
                    appearance: "gradient",
                    label: "Gradient",
                    tone: "info",
                    val: 64,
                  },
                ] as const
              ).map(({ appearance, label, tone, val }) => (
                <div key={appearance} className="flex flex-col gap-2.5 py-4">
                  <div className="flex items-baseline justify-between">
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
                      appearance=&apos;{appearance}&apos;
                    </Typography>
                  </div>
                  <ProgressBar
                    variant="blocks"
                    appearance={appearance}
                    size="md"
                    tint={tone}
                    value={val}
                    blockSpacing="tight"
                    showValue
                    aria-label={`Bars ${label} loader`}
                  />
                </div>
              ))}
            </div>
          </div>
        </Grid>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Bars spacing presets"
        title="Close, mid & far bar spacing"
        description="Tune block density without losing readability in real cards and dashboards using semantic tight (4px), default (6px), and loose (8px) gaps."
        specs={["tight: 4px", "default: 6px", "loose: 8px"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card divide-line divide-y rounded-xl border px-6">
          {BLOCK_SPACING_PRESETS.map(({ spacing, label, hint }) => (
            <Grid
              cols="none"
              gap="none"
              key={spacing}
              className="grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:items-center sm:gap-6"
            >
              <div className="flex flex-col gap-0.5 sm:col-span-3">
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
              <div className="sm:col-span-9">
                <ProgressBar
                  variant="blocks"
                  appearance="gradient"
                  tint="primary"
                  size="md"
                  blockSpacing={spacing}
                  value={74}
                  showValue
                  aria-label={`${label} spacing bars loader`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </Stage>
    </div>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Default (linear) · color × style matrix"
        title="Solid, tinted & gradient linear loaders"
        description="Every bar carries a contrast-adaptive SVG shimmer sheen derived from the fill's paired foreground token—remaining legible even over pure white or pure black fills."
        specs={[
          "variant='linear'",
          "solid / tinted / gradient",
          "adaptive sheen",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card w-full overflow-hidden rounded-xl border">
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
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        row.dotClass,
                      )}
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
                  <ProgressBar
                    value={row.value}
                    size="md"
                    appearance="solid"
                    tint={row.tone}
                    aria-label={`${row.label} solid loader`}
                  />
                </div>

                <div className="flex flex-col gap-1 md:col-span-3">
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs md:hidden"
                  >
                    Tinted
                  </Typography>
                  <ProgressBar
                    value={row.value}
                    size="md"
                    appearance="tinted"
                    tint={row.tone}
                    aria-label={`${row.label} tinted loader`}
                  />
                </div>

                <div className="flex flex-col gap-1 md:col-span-3">
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs md:hidden"
                  >
                    Gradient
                  </Typography>
                  <ProgressBar
                    value={row.value}
                    size="md"
                    appearance="gradient"
                    tint={row.tone}
                    aria-label={`${row.label} gradient loader`}
                  />
                </div>
              </Grid>
            ))}
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Bars (blocks) · color × style matrix"
        title="Solid, tinted & gradient bars loaders"
        description="The segmented bars variant carries the exact same solid, tinted, and continuous dual-token gradient styles with a traveling wave highlight."
        specs={[
          "variant='blocks'",
          "solid / tinted / gradient",
          "blockSpacing='tight'",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card w-full overflow-hidden rounded-xl border">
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
                      className={cn(
                        "size-2 shrink-0 rounded-full",
                        row.dotClass,
                      )}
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
                  <ProgressBar
                    variant="blocks"
                    value={row.value}
                    size="md"
                    appearance="solid"
                    tint={row.tone}
                    blockSpacing="tight"
                    aria-label={`${row.label} solid bars loader`}
                  />
                </div>

                <div className="flex flex-col gap-1 md:col-span-3">
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs md:hidden"
                  >
                    Tinted
                  </Typography>
                  <ProgressBar
                    variant="blocks"
                    value={row.value}
                    size="md"
                    appearance="tinted"
                    tint={row.tone}
                    blockSpacing="tight"
                    aria-label={`${row.label} tinted bars loader`}
                  />
                </div>

                <div className="flex flex-col gap-1 md:col-span-3">
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs md:hidden"
                  >
                    Gradient
                  </Typography>
                  <ProgressBar
                    variant="blocks"
                    value={row.value}
                    size="md"
                    appearance="gradient"
                    tint={row.tone}
                    blockSpacing="tight"
                    aria-label={`${row.label} gradient bars loader`}
                  />
                </div>
              </Grid>
            ))}
          </div>
        </div>
      </Stage>
    </div>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Sizes"
        subtitle="Linear height scale"
        title="Linear bar sizes"
        description="Five heights align ProgressBar cleanly from compact table rows (6px) to prominent status panels (16px)."
        specs={["xs: 6px", "sm: 8px", "md: 10px", "lg: 14px", "xl: 16px"]}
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
                <ProgressBar
                  variant="linear"
                  appearance="gradient"
                  size={size}
                  value={70}
                  showValue
                  aria-label={`${size} linear bar`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="Segmented block height scale"
        title="Bars loader sizes"
        description="Five vertical segment heights scale the bars variant from compact status strips (14px) to bold telemetry meters (32px)."
        specs={["xs: 14px", "sm: 18px", "md: 22px", "lg: 28px", "xl: 32px"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card divide-line divide-y rounded-xl border px-6">
          {BLOCK_SIZES.map(({ size, px }) => (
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
                <ProgressBar
                  variant="blocks"
                  appearance="gradient"
                  tint="primary"
                  size={size}
                  value={68}
                  blockSpacing="tight"
                  showValue
                  aria-label={`${size} bars loader`}
                />
              </div>
            </Grid>
          ))}
        </div>
      </Stage>
    </div>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Shimmer lifecycle & indeterminate"
      title="Active, complete & indeterminate states"
      description="The adaptive shimmer sweeps across active bars and stops cleanly at 100% completion. Indeterminate mode pulses gently while honoring prefers-reduced-motion."
      specs={["0%", "48%", "100% (static)", "indeterminate"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line mx-auto w-full max-w-4xl divide-y rounded-xl border px-6">
        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
        >
          <div className="flex flex-col gap-0.5 sm:col-span-4">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Empty
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              0% · waiting
            </Typography>
          </div>
          <div className="sm:col-span-8">
            <ProgressBar
              value={0}
              size="md"
              showValue
              aria-label="Empty loader"
            />
          </div>
        </Grid>

        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
        >
          <div className="flex flex-col gap-0.5 sm:col-span-4">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Active (shimmer on)
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              52% · adaptive sheen
            </Typography>
          </div>
          <div className="sm:col-span-8">
            <ProgressBar
              value={52}
              size="md"
              appearance="solid"
              tint="primary"
              showValue
              aria-label="Active loader"
            />
          </div>
        </Grid>

        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
        >
          <div className="flex flex-col gap-0.5 sm:col-span-4">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Complete (shimmer off)
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              100% · static finish
            </Typography>
          </div>
          <div className="sm:col-span-8">
            <ProgressBar
              value={100}
              size="md"
              appearance="tinted"
              tint="success"
              showValue
              aria-label="Complete loader"
            />
          </div>
        </Grid>

        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-3 py-4 sm:grid-cols-12 sm:items-center sm:gap-6"
        >
          <div className="flex flex-col gap-0.5 sm:col-span-4">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Indeterminate pulse
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              unknown duration
            </Typography>
          </div>
          <div className="sm:col-span-8">
            <ProgressBar
              indeterminate
              size="md"
              appearance="gradient"
              tint="info"
              aria-label="Indeterminate loader"
            />
          </div>
        </Grid>
      </div>
    </Stage>
  ),
});
