import * as React from "react";

import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Compass,
  Search,
} from "lucide-react";

import { Matrix, Section, Stage } from "../../../../storybook/kit";
import {
  Tooltip,
  type TooltipAppearance,
  type TooltipArrowVariant,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  type TooltipVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<TooltipVariant> = [
  "default",
  "surface",
  "primary",
  "success",
  "amber",
  "destructive",
];

const APPEARANCES: ReadonlyArray<TooltipAppearance> = ["surface", "tint"];

const ARROWS: ReadonlyArray<{
  arrow: TooltipArrowVariant;
  label: string;
  note: string;
  tone: TooltipVariant;
}> = [
  {
    arrow: "triangle",
    label: "Triangle",
    note: "Classic crisp pointer for general UI controls.",
    tone: "default",
  },
  {
    arrow: "polygon",
    label: "Polygon",
    note: "Wide geometric tip suited for summary cards.",
    tone: "amber",
  },
  {
    arrow: "curved",
    label: "Curved",
    note: "Soft organic stem for guided hints and callouts.",
    tone: "primary",
  },
  {
    arrow: "minimal",
    label: "Minimal",
    note: "Compact pip for dense icon bars and grids.",
    tone: "success",
  },
];

const COLOR_ROWS: ReadonlyArray<{
  variant: Exclude<TooltipVariant, "default" | "surface">;
  label: string;
  badgeColor: Exclude<TooltipVariant, "default" | "surface">;
  dotClass: string;
  summary: string;
  kbd: string;
}> = [
  {
    variant: "primary",
    label: "Primary",
    badgeColor: "primary",
    dotClass: "bg-primary",
    summary: "Contextual guidance and highlighted shortcuts.",
    kbd: "⌘1",
  },
  {
    variant: "secondary",
    label: "Secondary",
    badgeColor: "secondary",
    dotClass: "bg-secondary-ink",
    summary: "Supporting hints and auxiliary controls.",
    kbd: "⌘2",
  },
  {
    variant: "success",
    label: "Success",
    badgeColor: "success",
    dotClass: "bg-success",
    summary: "Verified states, saved edits, and completed checks.",
    kbd: "⌘3",
  },
  {
    variant: "warning",
    label: "Warning",
    badgeColor: "warning",
    dotClass: "bg-warning",
    summary: "Threshold alerts and pending confirmations.",
    kbd: "⌘4",
  },
  {
    variant: "info",
    label: "Info",
    badgeColor: "info",
    dotClass: "bg-info",
    summary: "Background sync, telemetry, and status notes.",
    kbd: "⌘5",
  },
  {
    variant: "destructive",
    label: "Destructive",
    badgeColor: "destructive",
    dotClass: "bg-destructive",
    summary: "Warnings for irreversible or permanent actions.",
    kbd: "⌘6",
  },
  {
    variant: "rose",
    label: "Rose",
    badgeColor: "rose",
    dotClass: "bg-rose",
    summary: "Favorites, curated picks, and engagement.",
    kbd: "⌘7",
  },
  {
    variant: "orange",
    label: "Orange",
    badgeColor: "orange",
    dotClass: "bg-orange",
    summary: "Build pipelines and throughput hints.",
    kbd: "⌘8",
  },
  {
    variant: "amber",
    label: "Amber",
    badgeColor: "amber",
    dotClass: "bg-amber",
    summary: "Streaks, milestones, and subtle caution notes.",
    kbd: "⌘9",
  },
  {
    variant: "gold",
    label: "Gold",
    badgeColor: "gold",
    dotClass: "bg-gold",
    summary: "Premium tiers and reward milestones.",
    kbd: "⌘G",
  },
  {
    variant: "olive",
    label: "Olive",
    badgeColor: "olive",
    dotClass: "bg-olive",
    summary: "Archive retention and storage notes.",
    kbd: "⌘O",
  },
  {
    variant: "emerald",
    label: "Emerald",
    badgeColor: "emerald",
    dotClass: "bg-emerald",
    summary: "Verification and sustainability badges.",
    kbd: "⌘E",
  },
  {
    variant: "teal",
    label: "Teal",
    badgeColor: "teal",
    dotClass: "bg-teal",
    summary: "Environment sync and stream actions.",
    kbd: "⌘T",
  },
  {
    variant: "cyan",
    label: "Cyan",
    badgeColor: "cyan",
    dotClass: "bg-cyan",
    summary: "Cache status and live stream controls.",
    kbd: "⌘C",
  },
  {
    variant: "indigo",
    label: "Indigo",
    badgeColor: "indigo",
    dotClass: "bg-indigo",
    summary: "Analytics compute and batch jobs.",
    kbd: "⌘I",
  },
  {
    variant: "violet",
    label: "Violet",
    badgeColor: "violet",
    dotClass: "bg-violet",
    summary: "Creative tools and highlight tags.",
    kbd: "⌘V",
  },
  {
    variant: "fuchsia",
    label: "Fuchsia",
    badgeColor: "fuchsia",
    dotClass: "bg-fuchsia",
    summary: "Media exports and spotlight actions.",
    kbd: "⌘F",
  },
];

const meta = preview.meta({
  ...title("overlay", "tooltip", "Base"),
  component: Tooltip,
});

export default meta;

function TooltipPlayground() {
  const [variant, setVariant] = React.useState<TooltipVariant>("primary");
  const [appearance, setAppearance] = React.useState<TooltipAppearance>("tint");
  const [arrowVariant, setArrowVariant] =
    React.useState<TooltipArrowVariant>("triangle");

  return (
    <div className="bg-card border-line shadow-float flex w-full max-w-xl flex-col items-center gap-6 rounded-2xl border p-8">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {VARIANTS.map((item) => (
          <Button
            key={item}
            variant={variant === item ? "primary" : "outline"}
            size="xs"
            className="capitalize"
            onClick={() => setVariant(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <TooltipProvider delayDuration={60}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="secondary">
              <Search aria-hidden="true" className="size-4" />
              Hover or focus trigger
            </Button>
          </TooltipTrigger>
          <TooltipContent
            variant={variant}
            appearance={appearance}
            arrowVariant={arrowVariant}
            side="top"
            kbd="⌘K"
          >
            Quick search command
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <div className="border-line flex w-full flex-wrap items-center justify-between gap-3 border-t pt-4">
        <div className="flex items-center gap-1.5">
          {APPEARANCES.map((mode) => (
            <Button
              key={mode}
              variant={appearance === mode ? "subtle" : "ghost"}
              size="xs"
              className="capitalize"
              onClick={() => setAppearance(mode)}
            >
              {mode}
            </Button>
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          {ARROWS.map((item) => (
            <Button
              key={item.arrow}
              variant={arrowVariant === item.arrow ? "subtle" : "ghost"}
              size="xs"
              className="capitalize"
              onClick={() => setArrowVariant(item.arrow)}
            >
              {item.arrow}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Tooltip playground"
      description="Accessible hover and focus hint supporting bordered surface and soft tint appearances, keyboard shortcut chips, and four seamless arrow shapes."
      specs={["6 variants", "surface / tint", "4 arrows"]}
      surface="ambient"
      height="medium"
    >
      <TooltipPlayground />
    </Stage>
  ),
});

export const DirectionsAndArrows = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Cardinal placement & arrow shapes"
      title="Directional tooltips and arrows"
      description="Inspect all four anchor sides arranged around a central target alongside a comparison of all four seamless SVG arrow silhouettes."
      specs={["4 sides", "triangle / polygon / curved / minimal"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <TooltipProvider delayDuration={50}>
        <Grid cols="none" gap="xl">
          <Section title="Four-axis placement hub">
            <div className="bg-section border-line flex items-center justify-center rounded-2xl border px-6 py-12">
              <Grid
                cols="none"
                gap="lg"
                className="max-w-xl grid-cols-3 items-center justify-items-center"
              >
                <div />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="w-36">
                      <ArrowUp
                        aria-hidden="true"
                        className="text-foreground-muted size-3.5"
                      />
                      Top
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent side="top" arrowVariant="triangle" kbd="⌘↑">
                    Triangle arrow
                  </TooltipContent>
                </Tooltip>
                <div />

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="w-36">
                      <ArrowLeft
                        aria-hidden="true"
                        className="text-primary-ink size-3.5"
                      />
                      Left
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="left"
                    variant="primary"
                    appearance="tint"
                    arrowVariant="curved"
                    kbd="⌘←"
                  >
                    Curved arrow
                  </TooltipContent>
                </Tooltip>

                <div className="bg-card border-line shadow-float flex size-24 flex-col items-center justify-center gap-1 rounded-2xl border p-3 text-center">
                  <Compass
                    aria-hidden="true"
                    className="text-primary-ink size-5"
                  />
                  <Typography variant="caption" color="heading">
                    4-Axis
                  </Typography>
                  <Typography variant="fineprint" family="mono" color="muted">
                    Anchor
                  </Typography>
                </div>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="w-36">
                      Right
                      <ArrowRight
                        aria-hidden="true"
                        className="text-success-ink size-3.5"
                      />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="right"
                    variant="success"
                    appearance="tint"
                    arrowVariant="minimal"
                    kbd="⌘→"
                  >
                    Minimal arrow
                  </TooltipContent>
                </Tooltip>

                <div />
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm" className="w-36">
                      <ArrowDown
                        aria-hidden="true"
                        className="text-amber-ink size-3.5"
                      />
                      Bottom
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent
                    side="bottom"
                    variant="amber"
                    appearance="tint"
                    arrowVariant="polygon"
                    kbd="⌘↓"
                  >
                    Polygon arrow
                  </TooltipContent>
                </Tooltip>
                <div />
              </Grid>
            </div>
          </Section>

          <Section title="Arrow silhouettes">
            <Matrix columns={4}>
              {ARROWS.map((item) => (
                <div
                  key={item.arrow}
                  className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-4"
                >
                  <Grid cols="none" gap="xs">
                    <div className="flex items-center justify-between gap-2">
                      <Typography variant="label" color="heading">
                        {item.label}
                      </Typography>
                      <Badge variant="muted" size="xs" color="neutral">
                        {item.arrow}
                      </Badge>
                    </div>
                    <Typography
                      variant="caption"
                      className="text-section-foreground-muted"
                    >
                      {item.note}
                    </Typography>
                  </Grid>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" className="w-full">
                        Preview {item.label.toLowerCase()}
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent
                      variant={item.tone}
                      appearance={item.tone === "default" ? "surface" : "tint"}
                      arrowVariant={item.arrow}
                    >
                      {item.label} geometry
                    </TooltipContent>
                  </Tooltip>
                </div>
              ))}
            </Matrix>
          </Section>
        </Grid>
      </TooltipProvider>
    </Stage>
  ),
});

export const SurfaceAndTintMatrix = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Surface vs tint appearance"
      title="Tooltip color matrix"
      description="Neutral bases alongside all four semantic tones, pairing bordered popover surfaces with softly tinted equivalents."
      specs={["appearance='surface'", "appearance='tint'"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <TooltipProvider delayDuration={50}>
        <Grid cols="none" gap="xl">
          <Section title="Neutral baselines">
            <Matrix columns={2}>
              <div className="bg-section border-line flex items-center justify-between gap-4 rounded-xl border p-5">
                <Grid cols="none" gap="xs">
                  <Typography variant="label" color="heading">
                    Default
                  </Typography>
                  <Typography
                    variant="caption"
                    className="text-section-foreground-muted"
                  >
                    Uses the shared tooltip surface token and hairline border.
                  </Typography>
                </Grid>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="secondary" size="sm">
                      Default
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent variant="default" kbd="⌘D">
                    Default tooltip
                  </TooltipContent>
                </Tooltip>
              </div>
              <div className="bg-section border-line flex items-center justify-between gap-4 rounded-xl border p-5">
                <Grid cols="none" gap="xs">
                  <Typography variant="label" color="heading">
                    Surface
                  </Typography>
                  <Typography
                    variant="caption"
                    className="text-section-foreground-muted"
                  >
                    Matches elevated popover cards for rich contextual hints.
                  </Typography>
                </Grid>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button variant="outline" size="sm">
                      Surface
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent variant="surface" kbd="⌘S">
                    Popover surface
                  </TooltipContent>
                </Tooltip>
              </div>
            </Matrix>
          </Section>

          <Section title="Semantic tones (surface vs tint)">
            <Grid cols="none" gap="none" className="gap-3">
              {COLOR_ROWS.map((row) => (
                <div
                  key={row.variant}
                  className="bg-section border-line flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                >
                  <Grid cols="none" gap="xs">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          "size-2.5 shrink-0 rounded-full",
                          row.dotClass,
                        )}
                      />
                      <Typography variant="label" color="heading">
                        {row.label}
                      </Typography>
                      <Badge variant="tint" color={row.badgeColor} size="xs">
                        {row.variant}
                      </Badge>
                    </div>
                    <Typography
                      variant="caption"
                      className="text-section-foreground-muted"
                    >
                      {row.summary}
                    </Typography>
                  </Grid>
                  <div className="flex shrink-0 items-center gap-2.5">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="outline" size="sm">
                          Surface
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent
                        variant={row.variant}
                        appearance="surface"
                        kbd={row.kbd}
                      >
                        {row.label} surface
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button variant="subtle" size="sm">
                          Tint
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent
                        variant={row.variant}
                        appearance="tint"
                        kbd={row.kbd}
                      >
                        {row.label} tint
                      </TooltipContent>
                    </Tooltip>
                  </div>
                </div>
              ))}
            </Grid>
          </Section>
        </Grid>
      </TooltipProvider>
    </Stage>
  ),
});
