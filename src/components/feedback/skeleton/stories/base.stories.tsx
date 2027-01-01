import { Avatar, AvatarFallback } from "#components/primitives/avatar";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import {
  Skeleton,
  type SkeletonAnimation,
  SkeletonAvatar,
  SkeletonBadge,
  SkeletonButton,
  SkeletonCard,
  SkeletonRoot,
  SkeletonRow,
  SkeletonText,
  type SkeletonTint,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { Checkbox } from "#components/controls/checkbox";
import { cn } from "#lib/cn";
import { fixtures } from "../../../../storybook/fixtures";
import { Input } from "#components/fields/input";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { Switch } from "#components/controls/switch";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

import { useState } from "react";

import { Grid } from "#components/layout/grid";

const ANIMATIONS: ReadonlyArray<SkeletonAnimation> = [
  "breathe",
  "pulse",
  "shimmer",
  "none",
];

const COLOR_ROWS: ReadonlyArray<{
  tone: SkeletonTint;
  label: string;
  usage: string;
  dotClass: string;
}> = [
  {
    tone: "default",
    label: "Default",
    usage: "Neutral bone on card surfaces",
    dotClass: "bg-foreground-muted",
  },
  {
    tone: "primary",
    label: "Primary",
    usage: "Primary actions and highlighted accents",
    dotClass: "bg-primary",
  },
  {
    tone: "secondary",
    label: "Secondary",
    usage: "Supporting actions and neutral badges",
    dotClass: "bg-secondary-ink",
  },
  {
    tone: "success",
    label: "Success",
    usage: "Healthy status chips and confirmations",
    dotClass: "bg-success",
  },
  {
    tone: "warning",
    label: "Warning",
    usage: "Quota alerts and pending review pills",
    dotClass: "bg-warning",
  },
  {
    tone: "destructive",
    label: "Destructive",
    usage: "Critical status and remove actions",
    dotClass: "bg-destructive",
  },
  {
    tone: "info",
    label: "Info",
    usage: "Telemetry, sync, and info badges",
    dotClass: "bg-info",
  },
  {
    tone: "rose",
    label: "Rose",
    usage: "Pinned, favorite, and alert blocks",
    dotClass: "bg-rose",
  },
  {
    tone: "orange",
    label: "Orange",
    usage: "Build pipelines and throughput cards",
    dotClass: "bg-orange",
  },
  {
    tone: "amber",
    label: "Amber",
    usage: "Rating, queue, and highlight blocks",
    dotClass: "bg-amber",
  },
  {
    tone: "gold",
    label: "Gold",
    usage: "Milestones and featured tiers",
    dotClass: "bg-gold",
  },
  {
    tone: "olive",
    label: "Olive",
    usage: "Archive and storage placeholders",
    dotClass: "bg-olive",
  },
  {
    tone: "emerald",
    label: "Emerald",
    usage: "Metrics and positive status blocks",
    dotClass: "bg-emerald",
  },
  {
    tone: "teal",
    label: "Teal",
    usage: "Data pipelines and stream blocks",
    dotClass: "bg-teal",
  },
  {
    tone: "cyan",
    label: "Cyan",
    usage: "Cache and streaming placeholders",
    dotClass: "bg-cyan",
  },
  {
    tone: "indigo",
    label: "Indigo",
    usage: "Analytics and batch job cards",
    dotClass: "bg-indigo",
  },
  {
    tone: "violet",
    label: "Violet",
    usage: "Auxiliary tags and secondary cards",
    dotClass: "bg-violet",
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    usage: "Media and creative asset placeholders",
    dotClass: "bg-fuchsia",
  },
];

const SHIMMER_CARD_TONES: ReadonlyArray<{
  tone: SkeletonTint;
  label: string;
}> = [
  { tone: "primary", label: "Primary" },
  { tone: "emerald", label: "Emerald" },
  { tone: "amber", label: "Amber" },
  { tone: "rose", label: "Rose" },
  { tone: "info", label: "Info" },
  { tone: "violet", label: "Violet" },
];

const ALL_TINTS: ReadonlyArray<SkeletonTint> = COLOR_ROWS.map((r) => r.tone);

function CardSkeletonMirror({
  tint,
  animation,
  shimmer = true,
  shimmerTint,
  speed,
}: {
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
  shimmer?: boolean | undefined;
  shimmerTint?: SkeletonTint | undefined;
  speed?: number | undefined;
}) {
  return (
    <SkeletonRoot
      tint={tint}
      animation={animation}
      shimmer={shimmer}
      shimmerTint={shimmerTint}
      speed={speed}
      className="w-full max-w-md rounded-xl"
    >
      <Card className="w-full" aria-hidden="true">
        <CardHeader>
          <div className="flex items-center gap-3">
            <SkeletonAvatar size="md" tint="secondary" />
            <Grid cols="none" gap="none" className="flex-1 gap-1.5">
              <Skeleton shape="pill" tint="strong" className="h-4 w-36" />
              <Skeleton shape="pill" className="h-3 w-24" />
            </Grid>
          </div>
          <CardAction>
            <SkeletonBadge
              size="xs"
              variant="tinted"
              width={58}
              tint="success"
            />
          </CardAction>
        </CardHeader>
        <CardContent className="space-y-3.5">
          <div className="border-line bg-section rounded-lg border p-3">
            <Skeleton shape="pill" className="h-3.5 w-3/4" />
          </div>
          <SkeletonText lines={2} lastLineWidth="72%" />
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <SkeletonButton size="sm" variant="solid" tint="secondary" />
          <SkeletonButton size="sm" variant="tinted" tint="primary" />
        </CardFooter>
      </Card>
    </SkeletonRoot>
  );
}

function AutoSizingLoadingDemo() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-5">
      <div className="border-line bg-card flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-3.5">
        <div className="flex items-center gap-3">
          <Switch
            checked={loading}
            onCheckedChange={setLoading}
            aria-label="Toggle skeleton loading"
          />
          <Typography as="span" className="text-foreground text-sm font-medium">
            {loading ? "Loading (auto-sized to wrapped children)" : "Loaded"}
          </Typography>
        </div>
        <Typography
          as="span"
          className="text-foreground-subtle font-mono text-xs"
        >
          loading={String(loading)}
        </Typography>
      </div>

      <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
        <Card variant="default" className="h-full">
          <CardHeader>
            <CardTitle>Controls & badges</CardTitle>
            <CardDescription>
              Wrap any button, badge, or toggle—Skeleton matches its exact
              rendered width and height automatically.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-3">
            <Skeleton loading={loading} shape="rounded" variant="solid">
              <Button size="xs" variant="primary">
                XS Button
              </Button>
            </Skeleton>
            <Skeleton
              loading={loading}
              shape="rounded"
              variant="tinted"
              tint="primary"
            >
              <Button size="sm" variant="primary-tint">
                SM Tinted
              </Button>
            </Skeleton>
            <Skeleton loading={loading} shape="rounded" variant="outline">
              <Button size="md" variant="outline">
                MD Outline
              </Button>
            </Skeleton>
            <Skeleton
              loading={loading}
              shape="pill"
              variant="tinted"
              tint="success"
            >
              <Badge size="sm" variant="tint" color="success">
                Active
              </Badge>
            </Skeleton>
          </CardContent>
        </Card>

        <Card variant="default" className="h-full">
          <CardHeader>
            <CardTitle>Inputs, checks & typography</CardTitle>
            <CardDescription>
              Works identically across form controls and text scales with zero
              component-specific classes.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3.5">
            <Skeleton
              loading={loading}
              shape="rounded"
              variant="outline"
              className="w-full"
            >
              <Input
                size="sm"
                readOnly
                value="workspace-slug"
                aria-label="Slug"
              />
            </Skeleton>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Skeleton loading={loading} shape="rounded" variant="outline">
                <Checkbox defaultChecked aria-label="Enable sync" />
              </Skeleton>
              <Skeleton loading={loading} shape="pill" variant="solid">
                <Typography variant="caption">Synced 2 minutes ago</Typography>
              </Skeleton>
            </div>
          </CardContent>
        </Card>
      </Grid>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "skeleton", "Base"),
  component: Skeleton,
  args: {
    tint: "default",
    animation: "breathe",
    speed: 1,
  },
  argTypes: {
    tint: { control: "select", options: [...ALL_TINTS] },
    animation: { control: "select", options: [...ANIMATIONS] },
    speed: { control: { type: "range", min: 0.5, max: 2, step: 0.25 } },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Structural card skeleton"
      title="Skeleton playground"
      description="Container-wide shimmer sweeps across an entire Card skeleton mirroring real Card surfaces, avatar, tinted badge, nested well, text, and solid/tinted footer buttons."
      specs={["SkeletonRoot shimmer", "solid / tinted", "Card mirror"]}
      surface="ambient"
      height="fit"
    >
      <CardSkeletonMirror
        tint={args.tint}
        animation={args.animation}
        shimmer={args.animation !== "none"}
        speed={args.speed}
      />
    </Stage>
  ),
});

export const VariantsAndColors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Semantic color × variant matrix"
        title="Solid, tinted & outline skeletons"
        description="Use solid for filled controls, tinted (subtle fill + supporting border) for tinted buttons and badges, and outline for bordered inputs or ghost controls."
        specs={["solid", "tinted", "outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card overflow-hidden rounded-xl border">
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
              { label: "Solid", hint: "Filled bone" },
              { label: "Tinted", hint: "Subtle + border" },
              { label: "Outline", hint: "Border only" },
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
                className="hover:bg-highlight grid-cols-1 px-5 py-3.5 transition-colors md:grid-cols-12 md:items-center md:px-6"
              >
                <div className="flex min-w-0 flex-col gap-0.5 md:col-span-3">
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
                    className="text-foreground-subtle pl-4 text-xs"
                  >
                    {row.usage}
                  </Typography>
                </div>

                <div className="md:col-span-3">
                  <Skeleton
                    variant="solid"
                    tint={row.tone}
                    shape="rounded"
                    className="h-7 w-full"
                  />
                </div>
                <div className="md:col-span-3">
                  <Skeleton
                    variant="tinted"
                    tint={row.tone}
                    shape="rounded"
                    className="h-7 w-full"
                  />
                </div>
                <div className="md:col-span-3">
                  <Skeleton
                    variant="outline"
                    tint={row.tone}
                    shape="rounded"
                    className="h-7 w-full"
                  />
                </div>
              </Grid>
            ))}
          </div>
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Neutral card surfaces + themed accents & shimmer"
        title="Color-themed card skeletons"
        description="Cards stay on neutral bg-card surfaces while accented badges, action buttons, and the sweeping shimmer beam mirror the card's active color theme."
        specs={[
          "bg-card surface",
          "neutral text",
          "themed accents + shimmerTint",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="none"
          className="grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SHIMMER_CARD_TONES.map(({ tone, label }) => (
            <SkeletonCard
              key={tone}
              variant="default"
              animation="shimmer"
              shimmer
              shimmerTint={tone}
            >
              <div className="flex items-center justify-between gap-2">
                <SkeletonBadge
                  size="xs"
                  variant="tinted"
                  tint={tone}
                  width={72}
                />
                <SkeletonAvatar size="xs" tint="default" />
              </div>
              <div className="flex flex-col gap-2">
                <Skeleton shape="pill" tint="strong" className="h-4 w-3/4" />
                <SkeletonText lines={2} lastLineWidth="68%" tint="default" />
              </div>
              <div className="flex items-center justify-between pt-1">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {label}
                </Typography>
                <div className="flex items-center gap-2">
                  <SkeletonButton
                    size="xs"
                    variant="outline"
                    tint="secondary"
                  />
                  <SkeletonButton size="xs" variant="tinted" tint={tone} />
                </div>
              </div>
            </SkeletonCard>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});

export const ShapesAndAnimations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Geometry"
        subtitle="Contextual shapes"
        title="Shapes for real UI slots"
        description="Replicate any component geometry using rect, rounded, pill, and circle bones."
        specs={["rect", "rounded", "pill", "circle"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols={4} gap="md">
          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Rect
              </Typography>
              <Skeleton shape="rect" className="h-14 w-full" />
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                Media & table cells
              </Typography>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Rounded
              </Typography>
              <Skeleton
                shape="rounded"
                variant="tinted"
                tint="primary"
                className="h-10 w-full"
              />
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                Buttons & inputs
              </Typography>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Pill
              </Typography>
              <div className="flex flex-col gap-2 py-1">
                <Skeleton shape="pill" className="h-5 w-20" />
                <Skeleton shape="pill" className="h-3.5 w-full" />
              </div>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                Badges & text lines
              </Typography>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Circle
              </Typography>
              <div className="flex items-center gap-3 py-1">
                <Skeleton shape="circle" className="size-8" />
                <Skeleton shape="circle" className="size-10" />
                <Skeleton shape="circle" className="size-12" />
              </div>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                Avatars & icon pills
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Card-level animations"
        title="Breathe, pulse, shimmer & static"
        description="Shimmer sweeps smoothly across the entire card container while respecting prefers-reduced-motion."
        specs={["breathe", "pulse", "shimmer", "none"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Grid cols={4} gap="md">
          {ANIMATIONS.map((animation) => (
            <SkeletonCard
              key={animation}
              variant="default"
              animation={animation}
              shimmer={animation === "shimmer"}
              className="h-full"
            >
              <div className="flex items-center justify-between gap-2">
                <SkeletonAvatar size="sm" />
                <SkeletonBadge
                  size="xs"
                  variant="tinted"
                  tint="primary"
                  width={52}
                />
              </div>
              <SkeletonText lines={2} lastLineWidth="68%" />
              <div className="flex items-center justify-between pt-1">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {animation}
                </Typography>
                <SkeletonButton size="xs" variant="tinted" tint="primary" />
              </div>
            </SkeletonCard>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});

export const AutoSizingLoading = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Wrapper"
      subtitle="Automatic size matching"
      title="Auto-sizing Skeleton loading wrapper"
      description="Pass any component inside <Skeleton loading={loading}> to inherit its exact rendered size automatically with shape and variant."
      specs={[
        "loading={true|false}",
        "zero component bloat",
        "solid / tinted / outline",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <AutoSizingLoadingDemo />
    </Stage>
  ),
});

export const Presets = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Composition"
        subtitle="Real card vs skeleton mirror"
        title="Surface & control replication"
        description="Outer Card stays on bg-card, nested summary on bg-section, secondary action solid, and primary action tinted."
        specs={["bg-card", "bg-section", "solid + tinted"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 lg:grid-cols-2">
          <Card className="w-full">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Avatar size="md">
                  <AvatarFallback>SR</AvatarFallback>
                </Avatar>
                <Grid cols="none" gap="none" className="gap-0.5">
                  <CardTitle>{fixtures.person.name}</CardTitle>
                  <CardDescription>{fixtures.person.role}</CardDescription>
                </Grid>
              </div>
              <CardAction>
                <Badge variant="tint" color="success" size="sm">
                  Active
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="space-y-3.5">
              <div className="border-line bg-section rounded-lg border p-3">
                <Typography variant="subtext" color="muted">
                  {fixtures.report.title} — updated {fixtures.report.updated}
                </Typography>
              </div>
              <Typography variant="caption" color="muted">
                All color pairings and surface tokens stay aligned across light
                and dark themes.
              </Typography>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="secondary" size="sm">
                {fixtures.actions.cancel}
              </Button>
              <Button variant="primary-tint" size="sm">
                {fixtures.actions.save}
              </Button>
            </CardFooter>
          </Card>

          <CardSkeletonMirror animation="shimmer" shimmer />
        </Grid>
      </Stage>

      <Stage
        category="Primitives"
        subtitle="Built-in helpers"
        title="Row, text & card presets"
        description="Lightweight building blocks for common list rows, media cards, and surface tiers."
        specs={["SkeletonRow", "SkeletonText", "SkeletonCard"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
          <SkeletonCard variant="default" showMedia={false}>
            <SkeletonRow showAvatar lines={2} />
            <div className="flex items-center gap-2 pt-1">
              <SkeletonBadge size="xs" variant="tinted" tint="info" />
              <SkeletonButton size="sm" variant="tinted" tint="primary" />
              <SkeletonButton size="sm" variant="outline" tint="secondary" />
            </div>
          </SkeletonCard>
          <SkeletonCard variant="section" showMedia lines={2} shimmer />
        </Grid>
      </Stage>
    </div>
  ),
});
