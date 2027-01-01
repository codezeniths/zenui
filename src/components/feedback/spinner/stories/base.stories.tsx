import { RefreshCw, Trash2, UploadCloud } from "lucide-react";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  Spinner,
  SpinnerBars,
  SpinnerCircle,
  type SpinnerColor,
  SpinnerDots,
  SpinnerDotShimmer,
  SpinnerLoader,
  SpinnerPinwheel,
  SpinnerPulse,
  type SpinnerSize,
  type SpinnerSpeed,
  type SpinnerVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const CORE_VARIANTS: ReadonlyArray<{
  variant: SpinnerVariant;
  label: string;
  subtitle: string;
}> = [
  {
    variant: "loaderCircle",
    label: "Loader Circle",
    subtitle: "Dynamic rotating arc with tapered tail",
  },
  {
    variant: "loader",
    label: "Classic Loader",
    subtitle: "Twelve-segment radial spoke ticker",
  },
  {
    variant: "loaderPinwheel",
    label: "Pinwheel Loader",
    subtitle: "Rotational geometric turbine spinner",
  },
  {
    variant: "dotWave",
    label: "Dot Wave",
    subtitle: "Harmonic vertical bouncing ellipsis",
  },
  {
    variant: "dotShimmer",
    label: "Dot Shimmer",
    subtitle: "Continuous opacity cascade across dots",
  },
  {
    variant: "pulse",
    label: "Concentric Pulse",
    subtitle: "Expanding radial rings with fade out",
  },
  {
    variant: "bars",
    label: "Equalizer Bars",
    subtitle: "Four vertical oscillating frequency bars",
  },
];

const ALL_VARIANTS: ReadonlyArray<SpinnerVariant> = CORE_VARIANTS.map(
  (item) => item.variant,
);

const COLOR_ROWS: ReadonlyArray<{
  tone: SpinnerColor;
  label: string;
  token: string;
  dotClass: string;
}> = [
  {
    tone: "primary",
    label: "Primary",
    token: "text-primary-ink",
    dotClass: "bg-primary",
  },
  {
    tone: "secondary",
    label: "Secondary",
    token: "text-secondary-ink",
    dotClass: "bg-secondary-ink",
  },
  {
    tone: "destructive",
    label: "Destructive",
    token: "text-destructive-ink",
    dotClass: "bg-destructive",
  },
  {
    tone: "success",
    label: "Success",
    token: "text-success-ink",
    dotClass: "bg-success",
  },
  {
    tone: "warning",
    label: "Warning",
    token: "text-warning-ink",
    dotClass: "bg-warning",
  },
  {
    tone: "info",
    label: "Info",
    token: "text-info-ink",
    dotClass: "bg-info",
  },
  {
    tone: "rose",
    label: "Rose",
    token: "text-rose-ink",
    dotClass: "bg-rose",
  },
  {
    tone: "orange",
    label: "Orange",
    token: "text-orange-ink",
    dotClass: "bg-orange",
  },
  {
    tone: "amber",
    label: "Amber",
    token: "text-amber-ink",
    dotClass: "bg-amber",
  },
  {
    tone: "gold",
    label: "Gold",
    token: "text-gold-ink",
    dotClass: "bg-gold",
  },
  {
    tone: "olive",
    label: "Olive",
    token: "text-olive-ink",
    dotClass: "bg-olive",
  },
  {
    tone: "emerald",
    label: "Emerald",
    token: "text-emerald-ink",
    dotClass: "bg-emerald",
  },
  {
    tone: "teal",
    label: "Teal",
    token: "text-teal-ink",
    dotClass: "bg-teal",
  },
  {
    tone: "cyan",
    label: "Cyan",
    token: "text-cyan-ink",
    dotClass: "bg-cyan",
  },
  {
    tone: "indigo",
    label: "Indigo",
    token: "text-indigo-ink",
    dotClass: "bg-indigo",
  },
  {
    tone: "violet",
    label: "Violet",
    token: "text-violet-ink",
    dotClass: "bg-violet",
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    token: "text-fuchsia-ink",
    dotClass: "bg-fuchsia",
  },
  {
    tone: "muted",
    label: "Muted",
    token: "text-foreground-muted",
    dotClass: "bg-foreground-muted",
  },
  {
    tone: "current",
    label: "Current",
    token: "text-current",
    dotClass: "bg-foreground",
  },
];

const ALL_COLORS: ReadonlyArray<SpinnerColor> = COLOR_ROWS.map(
  (row) => row.tone,
);

const SIZES: ReadonlyArray<{
  size: SpinnerSize;
  label: string;
  px: string;
}> = [
  { size: "xs", label: "Extra Small", px: "12px" },
  { size: "sm", label: "Small", px: "16px" },
  { size: "default", label: "Default", px: "20px" },
  { size: "md", label: "Medium", px: "20px" },
  { size: "lg", label: "Large", px: "28px" },
  { size: "xl", label: "Extra Large", px: "36px" },
  { size: "2xl", label: "Double XL", px: "48px" },
];

const ALL_SIZES: ReadonlyArray<SpinnerSize> = SIZES.map((item) => item.size);

const SPEED_PRESETS: ReadonlyArray<{
  speed: SpinnerSpeed;
  label: string;
  duration: string;
  hint: string;
}> = [
  {
    speed: "slow",
    label: "Slow",
    duration: "1.8s",
    hint: "Calm background sync",
  },
  {
    speed: "normal",
    label: "Normal",
    duration: "1.0s",
    hint: "Default balanced rhythm",
  },
  {
    speed: "fast",
    label: "Fast",
    duration: "0.5s",
    hint: "Immediate UI feedback",
  },
  {
    speed: 2.4,
    label: "Custom (2.4s)",
    duration: "2.4s",
    hint: "Exact numeric seconds",
  },
];

function InteractiveActionButtons() {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const trigger = (action: string) => {
    setLoadingAction(action);
    setTimeout(() => setLoadingAction(null), 2200);
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="primary"
        size="md"
        disabled={loadingAction === "deploy"}
        onClick={() => trigger("deploy")}
        className="gap-2"
      >
        {loadingAction === "deploy" ? (
          <>
            <Spinner variant="loaderCircle" size="sm" color="current" />
            <Typography as="span">Deploying...</Typography>
          </>
        ) : (
          <>
            <UploadCloud aria-hidden="true" className="size-4" />
            <Typography as="span">Deploy Release</Typography>
          </>
        )}
      </Button>

      <Button
        variant="secondary"
        size="md"
        disabled={loadingAction === "sync"}
        onClick={() => trigger("sync")}
        className="gap-2"
      >
        {loadingAction === "sync" ? (
          <>
            <Spinner variant="dotWave" size="xs" color="current" />
            <Typography as="span">Syncing...</Typography>
          </>
        ) : (
          <>
            <RefreshCw aria-hidden="true" className="size-4" />
            <Typography as="span">Sync Indices</Typography>
          </>
        )}
      </Button>

      <Button
        variant="destructive"
        size="md"
        disabled={loadingAction === "purge"}
        onClick={() => trigger("purge")}
        className="gap-2"
      >
        {loadingAction === "purge" ? (
          <>
            <Spinner variant="loaderPinwheel" size="sm" color="current" />
            <Typography as="span">Purging...</Typography>
          </>
        ) : (
          <>
            <Trash2 aria-hidden="true" className="size-4" />
            <Typography as="span">Purge Cache</Typography>
          </>
        )}
      </Button>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Base"),
  component: Spinner,
  args: {
    variant: "loaderCircle",
    size: "md",
    speed: "normal",
    label: "Loading content",
  },
  argTypes: {
    variant: { control: "select", options: [...ALL_VARIANTS] },
    size: { control: "select", options: [...ALL_SIZES] },
    color: { control: "select", options: [...ALL_COLORS] },
    speed: { control: "select", options: ["slow", "normal", "fast"] },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Spinner playground"
      description="Seven lightweight CSS-keyframe loading indicators with speed presets, semantic ink colors, compound components, and reduced-motion support."
      specs={["7 variants", "8 colors", "xs–2xl", "slow / normal / fast"]}
      surface="ambient"
      height="medium"
    >
      <Spinner {...args} />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Complete 7-variant catalog"
        title="Spinner variants"
        description="Every baseline spinner architecture ported from the web kit: three rotating icon indicators alongside wave, shimmer, pulse, and equalizer primitives."
        specs={[...ALL_VARIANTS]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols={4} gap="md">
          {CORE_VARIANTS.map(({ variant, label, subtitle }) => (
            <Card key={variant} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
                <div className="flex h-12 items-center justify-center">
                  <Spinner variant={variant} size="lg" color="primary" />
                </div>
                <div className="flex flex-col gap-1">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    {label}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle text-xs leading-relaxed"
                  >
                    {subtitle}
                  </Typography>
                </div>
                <Badge variant="surface" size="xs" className="font-mono">
                  {variant}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Explicit convenience components"
        title="Named spinner components"
        description="Render any variant directly via SpinnerCircle, SpinnerPinwheel, SpinnerLoader, SpinnerDots, SpinnerDotShimmer, SpinnerPulse, or SpinnerBars."
        specs={["SpinnerCircle", "SpinnerDots", "SpinnerPulse", "SpinnerBars"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="md"
          className="grid-cols-2 sm:grid-cols-4 lg:grid-cols-7"
        >
          {(
            [
              {
                name: "SpinnerCircle",
                node: <SpinnerCircle size="lg" color="primary" />,
              },
              {
                name: "SpinnerLoader",
                node: <SpinnerLoader size="lg" color="primary" />,
              },
              {
                name: "SpinnerPinwheel",
                node: <SpinnerPinwheel size="lg" color="primary" />,
              },
              {
                name: "SpinnerDots",
                node: <SpinnerDots size="lg" color="primary" />,
              },
              {
                name: "SpinnerDotShimmer",
                node: <SpinnerDotShimmer size="lg" color="primary" />,
              },
              {
                name: "SpinnerPulse",
                node: <SpinnerPulse size="lg" color="primary" />,
              },
              {
                name: "SpinnerBars",
                node: <SpinnerBars size="lg" color="primary" />,
              },
            ] as const
          ).map(({ name, node }) => (
            <div
              key={name}
              className="border-line bg-card flex flex-col items-center justify-center gap-3 rounded-xl border p-4 text-center"
            >
              <div className="flex h-10 items-center justify-center">
                {node}
              </div>
              <Typography
                as="span"
                className="text-foreground-muted font-mono text-xs"
              >
                {name}
              </Typography>
            </div>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});

export const MotionDynamics = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Motion"
        subtitle="Velocity & cycle duration"
        title="Speed presets & custom timings"
        description="Control cycle velocity with standard keyword presets ('slow', 'normal', 'fast') or an exact numeric cycle duration in seconds. Honors prefers-reduced-motion automatically."
        specs={["slow: 1.8s", "normal: 1.0s", "fast: 0.5s", "custom: 2.4s"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Grid cols={4} gap="md">
          {SPEED_PRESETS.map(({ speed, label, duration, hint }) => (
            <Card key={label} variant="elevated" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
                <div className="flex h-12 items-center justify-center">
                  <Spinner
                    variant="loaderCircle"
                    size="xl"
                    speed={speed}
                    color="primary"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    {label}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle text-xs"
                  >
                    {hint}
                  </Typography>
                </div>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  {duration}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Cross-variant cadence"
        title="Speed across motion families"
        description="Compare how slow, normal, and fast cadences behave across rotation, bounce, pulse, and bar oscillators."
        specs={["rotation", "harmonic dots", "radial pulse", "equalizer"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card divide-line overflow-hidden rounded-xl border">
          <Grid
            cols="none"
            gap="md"
            className="border-line bg-section grid-cols-4 border-b px-6 py-3"
          >
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Variant
            </Typography>
            <Typography
              as="span"
              className="text-foreground text-center font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Slow
            </Typography>
            <Typography
              as="span"
              className="text-foreground text-center font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Normal
            </Typography>
            <Typography
              as="span"
              className="text-foreground text-center font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Fast
            </Typography>
          </Grid>
          <div className="divide-line divide-y">
            {(
              [
                "loaderPinwheel",
                "dotWave",
                "pulse",
                "bars",
              ] as const satisfies ReadonlyArray<SpinnerVariant>
            ).map((variant) => (
              <Grid
                cols="none"
                gap="md"
                key={variant}
                className="grid-cols-4 items-center px-6 py-4"
              >
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-medium"
                >
                  {variant}
                </Typography>
                {(["slow", "normal", "fast"] as const).map((speed) => (
                  <div key={speed} className="flex justify-center">
                    <Spinner
                      variant={variant}
                      size="md"
                      speed={speed}
                      color="primary"
                    />
                  </div>
                ))}
              </Grid>
            ))}
          </div>
        </div>
      </Stage>
    </div>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Colors"
      subtitle="Semantic ink tokens"
      title="Spinner colors"
      description="All eight color tokens stay crisp across light and dark modes, while 'current' inherits surrounding button or text foreground automatically."
      specs={["7 semantic inks", "current inheritance"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="md"
        className="mx-auto max-w-5xl grid-cols-2 sm:grid-cols-4"
      >
        {COLOR_ROWS.map(({ tone, label, token, dotClass }) => (
          <Card key={tone} variant="default" className="h-full">
            <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="flex h-10 items-center justify-center">
                <Spinner variant="loaderCircle" size="lg" color={tone} />
              </div>
              <div className="flex items-center gap-2">
                <div
                  aria-hidden="true"
                  className={cn("size-2 shrink-0 rounded-full", dotClass)}
                />
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {label}
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {token}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Optical dimension scale"
      title="Spinner sizes"
      description="Seven proportional steps from inline micro indicators (12px) to hero loading overlays (48px), aligned horizontally."
      specs={[
        "xs (12px)",
        "sm (16px)",
        "default/md (20px)",
        "lg (28px)",
        "xl (36px)",
        "2xl (48px)",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto flex w-full max-w-5xl flex-wrap items-end justify-between gap-6 rounded-xl border px-8 py-8">
        {SIZES.map(({ size, label, px }) => (
          <div key={size} className="flex flex-col items-center gap-3">
            <div className="flex h-12 items-end justify-center">
              <Spinner variant="loaderCircle" size={size} color="primary" />
            </div>
            <div className="flex flex-col items-center gap-0.5 text-center">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold"
              >
                {size}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {px}
              </Typography>
              <Typography as="span" className="text-foreground-subtle text-xs">
                {label}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const StatesAndPatterns = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="States"
        subtitle="Button & interactive states"
        title="Default, active, disabled & live action states"
        description="Use color='current' inside buttons so spinners adapt across solid, secondary, destructive, and disabled button surfaces."
        specs={["idle", "in-flight active", "disabled", "color='current'"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-6">
          <Grid cols={3} gap="md">
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                <Badge variant="surface" size="xs" className="font-mono">
                  default / idle
                </Badge>
                <Button variant="outline" size="md" className="gap-2">
                  <Spinner variant="loaderCircle" size="sm" color="current" />
                  <Typography as="span">Checking updates</Typography>
                </Button>
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  active / in-flight
                </Badge>
                <Button variant="primary" size="md" className="gap-2">
                  <Spinner variant="bars" size="sm" color="current" />
                  <Typography as="span">Uploading bundle</Typography>
                </Button>
              </CardContent>
            </Card>

            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                <Badge variant="outline" size="xs" className="font-mono">
                  disabled
                </Badge>
                <Button
                  variant="secondary"
                  size="md"
                  disabled
                  className="gap-2"
                >
                  <Spinner variant="loader" size="sm" color="current" />
                  <Typography as="span">Locked while saving</Typography>
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <div className="border-line bg-card flex flex-col items-center gap-3 rounded-xl border px-6 py-5">
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              Click any action below to preview live in-flight loading state
            </Typography>
            <InteractiveActionButtons />
          </div>
        </div>
      </Stage>

      <Stage
        category="States"
        subtitle="Container & status patterns"
        title="Async card & live telemetry states"
        description="Pair micro status spinners inside badges with centered empty-surface loaders during data hydration."
        specs={["pulse badge", "dotShimmer stream", "bars build"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
          <Card variant="elevated" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Real-Time Shard Metrics</CardTitle>
                <Badge
                  variant="tint"
                  color="success"
                  size="xs"
                  className="gap-1.5 font-mono"
                >
                  <Spinner variant="pulse" size="xs" color="success" />
                  LIVE
                </Badge>
              </div>
              <CardDescription>
                Streaming latency across 6 global edge nodes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex flex-col items-center justify-center gap-3 rounded-xl border py-10">
                <Spinner
                  variant="dotShimmer"
                  size="lg"
                  color="primary"
                  count={5}
                />
                <Typography as="span" className="text-foreground-muted text-xs">
                  Connecting to telemetry stream...
                </Typography>
              </div>
            </CardContent>
          </Card>

          <Card variant="section" className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Continuous Integration</CardTitle>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="gap-1.5 font-mono"
                >
                  <Spinner
                    variant="loaderCircle"
                    size="xs"
                    color="primary"
                    speed="fast"
                  />
                  BUILDING
                </Badge>
              </div>
              <CardDescription>Commit b9f2a4e · main pipeline</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-line bg-inset flex flex-col items-center justify-center gap-3 rounded-xl border py-10">
                <Spinner variant="bars" size="lg" color="primary" count={5} />
                <Typography as="span" className="text-foreground-muted text-xs">
                  Compiling multi-tenant ESM bundles...
                </Typography>
              </div>
            </CardContent>
          </Card>
        </Grid>
      </Stage>
    </div>
  ),
});
