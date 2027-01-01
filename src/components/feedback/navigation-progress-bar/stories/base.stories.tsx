import { Check, FastForward, Play, RotateCcw, Sparkles } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  completeNavigationProgress,
  NavigationProgressBar,
  type NavigationProgressBarHeight,
  type NavigationProgressBarVariant,
  resetNavigationProgress,
  setNavigationProgress,
  startNavigationProgress,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

interface VariantInfo {
  variant: NavigationProgressBarVariant;
  label: string;
  stops: string;
  group: "solid" | "gradient";
}

const VARIANT_ITEMS: ReadonlyArray<VariantInfo> = [
  {
    variant: "primary",
    label: "Primary",
    stops: "primary",
    group: "solid",
  },
  {
    variant: "subtle",
    label: "Subtle",
    stops: "foreground-muted",
    group: "solid",
  },
  {
    variant: "twilight",
    label: "Twilight",
    stops: "primary → violet → info",
    group: "gradient",
  },
  {
    variant: "horizon",
    label: "Horizon",
    stops: "primary → info → cyan",
    group: "gradient",
  },
  {
    variant: "breeze",
    label: "Breeze",
    stops: "info → cyan → teal",
    group: "gradient",
  },
  {
    variant: "vernal",
    label: "Vernal",
    stops: "emerald → teal → cyan",
    group: "gradient",
  },
  {
    variant: "orchard",
    label: "Orchard",
    stops: "gold → olive → emerald",
    group: "gradient",
  },
  {
    variant: "ember",
    label: "Ember",
    stops: "amber → orange → rose",
    group: "gradient",
  },
  {
    variant: "prism",
    label: "Prism",
    stops: "indigo → violet → fuchsia",
    group: "gradient",
  },
  {
    variant: "spectrum",
    label: "Spectrum",
    stops: "info → violet → fuchsia → rose",
    group: "gradient",
  },
];

const ALL_VARIANTS: ReadonlyArray<NavigationProgressBarVariant> =
  VARIANT_ITEMS.map((item) => item.variant);

const HEIGHTS: ReadonlyArray<{
  height: NavigationProgressBarHeight;
  label: string;
  px: string;
}> = [
  { height: "thin", label: "Thin", px: "2px · crisp minimal" },
  { height: "default", label: "Default", px: "3px · balanced edge" },
  { height: "thick", label: "Thick", px: "4px · emphasized bar" },
];

const SWITCHER_CHANNEL = "variant-switcher";
const PLAYGROUND_CHANNEL = "playground";

function VariantSwitcherPreview() {
  const [selected, setSelected] =
    useState<NavigationProgressBarVariant>("twilight");
  const [glowEnabled, setGlowEnabled] = useState(true);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearScheduled = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const playTransition = useCallback(() => {
    clearScheduled();
    resetNavigationProgress(SWITCHER_CHANNEL);
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      startNavigationProgress(SWITCHER_CHANNEL);
      timerRef.current = setTimeout(() => {
        timerRef.current = null;
        completeNavigationProgress(SWITCHER_CHANNEL);
      }, 950);
    });
  }, [clearScheduled]);

  useEffect(() => {
    return () => clearScheduled();
  }, [clearScheduled]);

  const handleSelect = (variant: NavigationProgressBarVariant) => {
    setSelected(variant);
    playTransition();
  };

  const current =
    VARIANT_ITEMS.find((item) => item.variant === selected) ??
    VARIANT_ITEMS[2]!;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Navigation progress bar variants"
          className="border-line bg-section flex flex-wrap items-center gap-1 rounded-xl border p-1"
        >
          {VARIANT_ITEMS.map(({ variant, label }) => {
            const active = variant === selected;
            return (
              <Button
                key={variant}
                type="button"
                role="tab"
                aria-selected={active}
                variant={active ? "primary" : "ghost"}
                size="xs"
                className="rounded-lg"
                onClick={() => handleSelect(variant)}
              >
                {label}
              </Button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="xs"
            className="gap-1.5 rounded-lg"
            onClick={playTransition}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Replay
          </Button>
          <Button
            type="button"
            variant={glowEnabled ? "primary-tint" : "outline"}
            size="xs"
            aria-pressed={glowEnabled}
            className="gap-1.5 rounded-lg"
            onClick={() => setGlowEnabled((prev) => !prev)}
          >
            <Sparkles aria-hidden="true" className="size-3.5" />
            {glowEnabled ? "Glow on" : "Glow off"}
          </Button>
        </div>
      </div>

      <div className="border-line bg-card relative flex h-28 w-full flex-col justify-between overflow-hidden rounded-xl border p-5 pt-6">
        <NavigationProgressBar
          variant={current.variant}
          channel={SWITCHER_CHANNEL}
          height="default"
          glow={glowEnabled}
          forceVisible
          initialProgress={100}
          className="absolute"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Typography
              as="span"
              className="text-foreground-emphasis text-base font-semibold"
            >
              {current.label}
            </Typography>
            <Badge
              variant={current.group === "gradient" ? "tint" : "surface"}
              color={current.group === "gradient" ? "primary" : "neutral"}
              size="xs"
            >
              {current.group}
            </Badge>
          </div>
          <Badge variant="outline" size="xs" className="font-mono">
            {glowEnabled ? "glow" : "flat"}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            {current.stops}
          </Typography>
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            variant=&apos;{current.variant}&apos;
          </Typography>
        </div>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "navigation-progress-bar", "Base"),
  component: NavigationProgressBar,
  args: {
    variant: "twilight",
    height: "default",
    glow: false,
    forceVisible: true,
    initialProgress: 68,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...ALL_VARIANTS],
    },
    height: {
      control: "select",
      options: ["thin", "default", "thick"],
    },
    glow: { control: "boolean" },
    initialProgress: { control: { type: "range", min: 0, max: 100, step: 5 } },
    forceVisible: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview & controller"
      title="NavigationProgressBar playground"
      description="Top-edge SPA transition bar with solid and smooth multi-stop semantic gradients, optional subtle glow, and a live singleton emitter controller."
      specs={["10 variants", "default / glow", "thin / default / thick"]}
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-6">
        <div className="border-line bg-card relative flex h-24 w-full items-center justify-between overflow-hidden rounded-xl border px-6">
          <NavigationProgressBar
            {...args}
            channel={PLAYGROUND_CHANNEL}
            className="absolute"
          />
          <div className="flex flex-col gap-0.5">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Scoped viewport top edge
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              variant=&apos;{args.variant ?? "primary"}&apos; · glow=
              {String(Boolean(args.glow))}
            </Typography>
          </div>
          <Badge variant="surface" size="sm" className="font-mono">
            {args.height ?? "default"}
          </Badge>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <Button
            variant="primary"
            size="sm"
            className="gap-1.5"
            onClick={() => startNavigationProgress(PLAYGROUND_CHANNEL)}
          >
            <Play aria-hidden="true" className="size-3.5" />
            Start
          </Button>
          <Button
            variant="secondary"
            size="sm"
            className="gap-1.5"
            onClick={() => setNavigationProgress(65, PLAYGROUND_CHANNEL)}
          >
            <FastForward aria-hidden="true" className="size-3.5" />
            Jump to 65%
          </Button>
          <Button
            variant="success-tint"
            size="sm"
            className="gap-1.5"
            onClick={() => completeNavigationProgress(PLAYGROUND_CHANNEL)}
          >
            <Check aria-hidden="true" className="size-3.5" />
            Complete
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="gap-1.5"
            onClick={() => resetNavigationProgress(PLAYGROUND_CHANNEL)}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            Reset
          </Button>
        </div>
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Default vs subtle glow"
      title="Solid & gradient combinations"
      description="Compare crisp flat bars against their subtle luminous glow counterparts across two solid neutrals and eight smooth adjacent-hue semantic gradients."
      specs={["2 solids", "8 smooth gradients", "default vs glow"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-5xl overflow-hidden rounded-xl border">
        <Grid
          cols="none"
          gap="none"
          className="border-line bg-section grid-cols-1 gap-2 border-b px-5 py-3.5 sm:grid-cols-12 sm:items-center sm:gap-4 sm:px-6"
        >
          <div className="sm:col-span-4">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Variant & Stops
            </Typography>
          </div>
          <div className="hidden sm:col-span-4 sm:block">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Default
            </Typography>
          </div>
          <div className="hidden sm:col-span-4 sm:block">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold tracking-wider uppercase"
            >
              Glow
            </Typography>
          </div>
        </Grid>

        <div className="divide-line divide-y">
          {VARIANT_ITEMS.map(({ variant, label, stops, group }) => (
            <Grid
              cols="none"
              gap="md"
              key={variant}
              className="hover:bg-highlight grid-cols-1 px-5 py-4 transition-colors sm:grid-cols-12 sm:items-center sm:px-6"
            >
              <div className="flex min-w-0 flex-col gap-0.5 sm:col-span-4">
                <div className="flex items-center gap-2">
                  <Typography
                    as="span"
                    className="text-foreground text-sm font-medium"
                  >
                    {label}
                  </Typography>
                  <Badge
                    variant={group === "gradient" ? "tint" : "surface"}
                    color={group === "gradient" ? "primary" : "neutral"}
                    size="xs"
                  >
                    {group}
                  </Badge>
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {stops}
                </Typography>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-4">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs sm:hidden"
                >
                  Default
                </Typography>
                <div className="bg-inset border-line relative flex h-8 w-full items-center overflow-hidden rounded-lg border px-3">
                  <NavigationProgressBar
                    variant={variant}
                    height="default"
                    glow={false}
                    forceVisible
                    initialProgress={76}
                    className="absolute"
                  />
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    76%
                  </Typography>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-4">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs sm:hidden"
                >
                  Glow
                </Typography>
                <div className="bg-inset border-line relative flex h-8 w-full items-center overflow-hidden rounded-lg border px-3">
                  <NavigationProgressBar
                    variant={variant}
                    height="default"
                    glow
                    forceVisible
                    initialProgress={76}
                    className="absolute"
                  />
                  <Typography
                    as="span"
                    className="text-foreground-subtle font-mono text-xs"
                  >
                    76% · glow
                  </Typography>
                </div>
              </div>
            </Grid>
          ))}
        </div>
      </div>
    </Stage>
  ),
});

export const Heights = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Edge thickness scale"
      title="Bar heights (flat & glow)"
      description="Compare thin (2px), default (3px), and thick (4px) top-edge bars both crisp and softly illuminated."
      specs={["thin: 2px", "default: 3px", "thick: 4px"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line mx-auto w-full max-w-4xl divide-y overflow-hidden rounded-xl border">
        {HEIGHTS.map(({ height, label, px }) => (
          <Grid
            cols="none"
            gap="md"
            key={height}
            className="grid-cols-1 px-6 py-5 sm:grid-cols-12 sm:items-center"
          >
            <div className="flex flex-col gap-0.5 sm:col-span-4">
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
                {px}
              </Typography>
            </div>
            <div className="flex flex-col gap-3 sm:col-span-8">
              <div
                className={cn(
                  "bg-inset border-line relative flex h-7 items-center overflow-hidden rounded-md border px-3",
                )}
              >
                <NavigationProgressBar
                  height={height}
                  variant="horizon"
                  glow={false}
                  forceVisible
                  initialProgress={68}
                  className="absolute"
                />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  flat
                </Typography>
              </div>
              <div className="bg-inset border-line relative flex h-7 items-center overflow-hidden rounded-md border px-3">
                <NavigationProgressBar
                  height={height}
                  variant="horizon"
                  glow
                  forceVisible
                  initialProgress={68}
                  className="absolute"
                />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  glow
                </Typography>
              </div>
            </div>
          </Grid>
        ))}
      </div>
    </Stage>
  ),
});

export const VariantSwitcher = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Tabbed comparison"
      title="Variant switcher"
      description="Select any solid or gradient preset below and toggle glow to inspect the active bar style inside a single aligned frame."
      specs={["tabbed switcher", "glow toggle", "10 presets"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <VariantSwitcherPreview />
    </Stage>
  ),
});
