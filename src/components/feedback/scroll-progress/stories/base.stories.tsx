import { useRef, useState } from "react";
import { Sparkles } from "lucide-react";

import {
  ScrollProgress,
  type ScrollProgressPosition,
  type ScrollProgressSize,
  type ScrollProgressVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Separator } from "#components/primitives/separator";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

interface VariantInfo {
  variant: ScrollProgressVariant;
  label: string;
  stops: string;
  group: "solid" | "gradient";
}

const VARIANT_ITEMS: ReadonlyArray<VariantInfo> = [
  { variant: "primary", label: "Primary", stops: "primary", group: "solid" },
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

const ALL_VARIANTS: ReadonlyArray<ScrollProgressVariant> = VARIANT_ITEMS.map(
  (item) => item.variant,
);

const WEIGHTS: ReadonlyArray<{
  size: ScrollProgressSize;
  label: string;
  px: string;
}> = [
  { size: "hairline", label: "Hairline", px: "1px · razor subtle" },
  { size: "thin", label: "Thin", px: "2px · crisp editorial" },
  { size: "default", label: "Default", px: "4px · balanced edge" },
  { size: "thick", label: "Thick", px: "6px · high emphasis" },
];

const ALL_SIZES: ReadonlyArray<ScrollProgressSize> = WEIGHTS.map(
  (item) => item.size,
);

const POSITIONS: ReadonlyArray<{
  position: ScrollProgressPosition;
  label: string;
  caption: string;
}> = [
  {
    position: "top",
    label: "Top edge",
    caption: "Default horizontal reading indicator (scaleX from left)",
  },
  {
    position: "bottom",
    label: "Bottom edge",
    caption: "Anchored below sticky headers or viewports (scaleX from left)",
  },
  {
    position: "left",
    label: "Left edge",
    caption: "Vertical rail beside long-form articles (scaleY from top)",
  },
  {
    position: "right",
    label: "Right edge",
    caption: "Vertical rail paired with scrollbar side (scaleY from top)",
  },
];

const ALL_POSITIONS: ReadonlyArray<ScrollProgressPosition> = POSITIONS.map(
  (item) => item.position,
);

const ARTICLE_SECTIONS: ReadonlyArray<{
  heading: string;
  body: string;
  detail: string;
}> = [
  {
    heading: "1. Design for predictable hierarchy",
    body: "Interface density should guide attention naturally without relying on loud borders or competing accents. Consistent spacing tokens let dense tables and calm reading views share one visual rhythm.",
    detail: "Tokens: surface, section, card, inset, and line.",
  },
  {
    heading: "2. Motion that respects intent",
    body: "Scroll-linked indicators work best when tied directly to reading position rather than timed loops. Spring damping keeps sudden wheel ticks from feeling harsh while staying immediately responsive.",
    detail: "Reduced motion preserves static progress readability.",
  },
  {
    heading: "3. Contrast across every palette",
    body: "Foreground ink roles are paired against subtle and solid surfaces so body copy, labels, and status indicators stay crisp across light and dark modes with zero manual overrides.",
    detail: "Checked automatically during build verification.",
  },
  {
    heading: "4. Edge placement & ergonomics",
    body: "Horizontal rails suit full-page articles and sticky headers, while vertical rails fit side-by-side reference panes where horizontal chrome should remain minimal.",
    detail: "Supports top, bottom, left, and right edges.",
  },
  {
    heading: "5. Lightweight composition",
    body: "Keep progress chrome pointer-transparent and visually restrained so it reinforces orientation without ever obstructing interactive controls, text selection, or keyboard focus rings.",
    detail: "Zero layout shift during scroll updates.",
  },
];

function ReadingArticleContent({
  title: articleTitle,
  metaLabel,
  compact = false,
}: {
  title?: string;
  metaLabel?: string;
  compact?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4">
      {articleTitle ? (
        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant="surface" size="xs">
              Field Guide
            </Badge>
            {metaLabel ? (
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {metaLabel}
              </Typography>
            ) : null}
          </div>
          <Typography
            as="h3"
            className="text-foreground-emphasis text-base font-semibold tracking-tight"
          >
            {articleTitle}
          </Typography>
        </div>
      ) : null}

      <Separator />

      <div className="flex flex-col gap-4">
        {ARTICLE_SECTIONS.slice(0, compact ? 4 : 5).map((section) => (
          <div key={section.heading} className="flex flex-col gap-1.5">
            <Typography
              as="h4"
              className="text-foreground text-sm font-semibold"
            >
              {section.heading}
            </Typography>
            <Typography
              as="p"
              variant="caption"
              className="text-foreground-muted leading-relaxed"
            >
              {section.body}
            </Typography>
            <div className="border-line bg-section rounded-lg border px-3 py-2">
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {section.detail}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ScopedScrollPreview({
  variant = "twilight",
  position = "top",
  size = "default",
  glow = false,
  label,
  compact = false,
  heightClass = "h-56",
}: {
  variant?: ScrollProgressVariant;
  position?: ScrollProgressPosition;
  size?: ScrollProgressSize;
  glow?: boolean;
  label?: string;
  compact?: boolean;
  heightClass?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <div
      className={cn(
        "border-line bg-card relative w-full overflow-hidden rounded-xl border",
        heightClass,
      )}
    >
      <ScrollProgress
        container={containerRef}
        variant={variant}
        position={position}
        size={size}
        glow={glow}
        isAbsolute
      />
      <div ref={containerRef} className="h-full overflow-y-auto p-5 sm:p-6">
        <ReadingArticleContent
          title={label ?? "Designing calm reading interfaces"}
          metaLabel="5 min read"
          compact={compact}
        />
      </div>
    </div>
  );
}

function VariantSwitcherPreview() {
  const [selected, setSelected] = useState<ScrollProgressVariant>("twilight");
  const [glowEnabled, setGlowEnabled] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    VARIANT_ITEMS.find((item) => item.variant === selected) ??
    VARIANT_ITEMS[2]!;

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Scroll progress variants"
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
                onClick={() => setSelected(variant)}
              >
                {label}
              </Button>
            );
          })}
        </div>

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

      <div className="border-line bg-card relative h-64 w-full overflow-hidden rounded-xl border">
        <ScrollProgress
          container={containerRef}
          variant={current.variant}
          size="default"
          glow={glowEnabled}
          isAbsolute
        />
        <div ref={containerRef} className="h-full overflow-y-auto p-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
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
              <Typography
                as="span"
                className="text-foreground-muted font-mono text-xs"
              >
                {current.stops}
              </Typography>
            </div>
            <ReadingArticleContent compact />
          </div>
        </div>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "scroll-progress", "Base"),
  component: ScrollProgress,
  args: {
    variant: "twilight",
    size: "default",
    position: "top",
    glow: false,
    isAbsolute: true,
  },
  argTypes: {
    variant: { control: "select", options: [...ALL_VARIANTS] },
    size: { control: "select", options: [...ALL_SIZES] },
    position: { control: "select", options: [...ALL_POSITIONS] },
    glow: { control: "boolean" },
    progress: { control: { type: "range", min: 0, max: 100, step: 5 } },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Scroll-linked preview"
      title="ScrollProgress playground"
      description="Spring-smoothed reading indicator sharing the exact solid and multi-stop SVG gradient variants of NavigationProgressBar, with optional subtle glow and four edge positions."
      specs={["10 variants", "default / glow", "4 edge positions"]}
      footer="Scroll inside the preview frame to drive the indicator live."
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <div className="mx-auto w-full max-w-2xl">
        <ScopedScrollPreview
          variant={args.variant ?? "twilight"}
          position={args.position ?? "top"}
          size={args.size ?? "default"}
          glow={Boolean(args.glow)}
          label="Designing calm reading interfaces"
          heightClass="h-64"
        />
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
        subtitle="Default vs subtle glow"
        title="Solid & gradient combinations"
        description="Identical palette combinations to NavigationProgressBar rendered as smooth token-based SVG gradients across crisp default and luminous glow treatments."
        specs={["2 solids", "8 smooth gradients", "default vs glow"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card overflow-hidden rounded-xl border">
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
                    <ScrollProgress
                      variant={variant}
                      size="default"
                      glow={false}
                      progress={76}
                      isAbsolute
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
                    <ScrollProgress
                      variant={variant}
                      size="default"
                      glow
                      progress={76}
                      isAbsolute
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

      <Stage
        category="Variants"
        subtitle="Tabbed live scroll switcher"
        title="Switch variants while scrolling"
        description="Pick any preset and toggle glow, then scroll inside the card to inspect the live spring motion."
        specs={["tabbed switcher", "glow toggle", "useScroll + useSpring"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <VariantSwitcherPreview />
      </Stage>
    </div>
  ),
});

export const Weights = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Weights"
      subtitle="Edge thickness scale"
      title="Scroll progress weights (flat & glow)"
      description="Compare hairline (1px), thin (2px), default (4px), and thick (6px) indicators both crisp and softly illuminated."
      specs={["hairline: 1px", "thin: 2px", "default: 4px", "thick: 6px"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line mx-auto w-full max-w-4xl divide-y overflow-hidden rounded-xl border">
        {WEIGHTS.map(({ size, label, px }) => (
          <Grid
            cols="none"
            gap="md"
            key={size}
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
              <div className="bg-inset border-line relative flex h-8 items-center overflow-hidden rounded-md border px-3">
                <ScrollProgress
                  size={size}
                  variant="horizon"
                  glow={false}
                  progress={72}
                  isAbsolute
                />
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  flat
                </Typography>
              </div>
              <div className="bg-inset border-line relative flex h-8 items-center overflow-hidden rounded-md border px-3">
                <ScrollProgress
                  size={size}
                  variant="horizon"
                  glow
                  progress={72}
                  isAbsolute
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

export const Positions = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Positions"
        subtitle="Horizontal edges"
        title="Top and bottom scroll rails"
        description="Attach horizontal progress tracks along the top or bottom edge of any scrollable viewport."
        specs={["position='top'", "position='bottom'", "scaleX"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
          {POSITIONS.slice(0, 2).map(({ position, label, caption }) => (
            <div key={position} className="flex flex-col gap-2.5">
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
                  position=&apos;{position}&apos;
                </Typography>
              </div>
              <ScopedScrollPreview
                position={position}
                variant="prism"
                size="default"
                glow
                label={caption}
                compact
                heightClass="h-52"
              />
            </div>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Positions"
        subtitle="Vertical edges"
        title="Left and right scroll rails"
        description="Vertical rails orient both their scale transform (scaleY) and SVG gradient direction from top to bottom."
        specs={["position='left'", "position='right'", "scaleY"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
          {POSITIONS.slice(2, 4).map(({ position, label, caption }) => (
            <div key={position} className="flex flex-col gap-2.5">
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
                  position=&apos;{position}&apos;
                </Typography>
              </div>
              <ScopedScrollPreview
                position={position}
                variant="vernal"
                size="default"
                glow
                label={caption}
                compact
                heightClass="h-52"
              />
            </div>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});
