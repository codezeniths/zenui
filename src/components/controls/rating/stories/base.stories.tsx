import { Card, CardContent } from "#components/panels/card";
import {
  Rating,
  type RatingColor,
  RatingItems,
  RatingLabel,
  type RatingSize,
  RatingValue,
  type RatingVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { cn } from "#lib/cn";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

import { useState } from "react";

import { Grid } from "#components/layout/grid";

const COLOR_ROWS: ReadonlyArray<{
  tone: RatingColor;
  label: string;
  usage: string;
  dotClass: string;
}> = [
  {
    tone: "amber",
    label: "Amber",
    usage: "Classic review and satisfaction ratings",
    dotClass: "bg-amber",
  },
  {
    tone: "primary",
    label: "Primary",
    usage: "Brand-aligned feature and product scoring",
    dotClass: "bg-primary",
  },
  {
    tone: "secondary",
    label: "Secondary",
    usage: "Supporting hierarchy and secondary scores",
    dotClass: "bg-secondary-ink",
  },
  {
    tone: "success",
    label: "Success",
    usage: "Verified quality and positive benchmarks",
    dotClass: "bg-success",
  },
  {
    tone: "warning",
    label: "Warning",
    usage: "Moderate risk or caution thresholds",
    dotClass: "bg-warning",
  },
  {
    tone: "info",
    label: "Info",
    usage: "Informational confidence and relevance",
    dotClass: "bg-info",
  },
  {
    tone: "destructive",
    label: "Destructive",
    usage: "Critical severity or low-score alerts",
    dotClass: "bg-destructive",
  },
  {
    tone: "rose",
    label: "Rose",
    usage: "Favorites, likes, and curated picks",
    dotClass: "bg-rose",
  },
  {
    tone: "orange",
    label: "Orange",
    usage: "Heat, trending, and momentum indicators",
    dotClass: "bg-orange",
  },
  {
    tone: "gold",
    label: "Gold",
    usage: "Premium tiers and top-rated badges",
    dotClass: "bg-gold",
  },
  {
    tone: "olive",
    label: "Olive",
    usage: "Natural, archival, and editorial ratings",
    dotClass: "bg-olive",
  },
  {
    tone: "emerald",
    label: "Emerald",
    usage: "Quality scores, health, and eco ratings",
    dotClass: "bg-emerald",
  },
  {
    tone: "teal",
    label: "Teal",
    usage: "Calm balance and wellness metrics",
    dotClass: "bg-teal",
  },
  {
    tone: "cyan",
    label: "Cyan",
    usage: "Technical precision and speed scores",
    dotClass: "bg-cyan",
  },
  {
    tone: "indigo",
    label: "Indigo",
    usage: "Deep focus and analytical benchmarks",
    dotClass: "bg-indigo",
  },
  {
    tone: "violet",
    label: "Violet",
    usage: "Creative, priority, and highlight tags",
    dotClass: "bg-violet",
  },
  {
    tone: "fuchsia",
    label: "Fuchsia",
    usage: "Expressive, featured, and spotlight picks",
    dotClass: "bg-fuchsia",
  },
];

const ALL_COLORS: ReadonlyArray<RatingColor> = COLOR_ROWS.map(
  (row) => row.tone,
);
const VARIANTS: ReadonlyArray<RatingVariant> = ["solid", "outline", "tinted"];

const SIZES: ReadonlyArray<{
  size: RatingSize;
  px: string;
}> = [
  { size: "xs", px: "16px" },
  { size: "sm", px: "20px" },
  { size: "md", px: "24px" },
  { size: "lg", px: "32px" },
  { size: "xl", px: "40px" },
];

const ALL_SIZES: ReadonlyArray<RatingSize> = SIZES.map((item) => item.size);

function InteractiveStateDemo() {
  const [selected, setSelected] = useState(3.5);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <Card variant="elevated" className="h-full">
      <CardContent className="flex flex-col gap-5 py-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-col gap-0.5">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Interactive hover & active
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle text-xs leading-relaxed"
            >
              Move pointer across stars to preview half-steps, click to commit.
            </Typography>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant={hovered !== null ? "tint" : "surface"}
              color={hovered !== null ? "primary" : "neutral"}
              size="xs"
              className="font-mono"
            >
              {hovered !== null ? `hover: ${hovered}` : "hover: —"}
            </Badge>
            <Badge variant="tint" color="amber" size="xs" className="font-mono">
              active: {selected}
            </Badge>
          </div>
        </div>

        <div className="border-line bg-section flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4">
          <Rating
            value={selected}
            onChange={setSelected}
            onHover={setHovered}
            precision={0.5}
            variant="solid"
            color="amber"
            size="lg"
            name="Interactive rating"
          >
            <RatingItems />
            <RatingValue className="ml-2" />
          </Rating>
          <Typography
            as="span"
            className="text-foreground-subtle font-mono text-xs"
          >
            precision=0.5
          </Typography>
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title("controls", "rating", "Base"),
  component: Rating,
  args: {
    defaultValue: 3.5,
    max: 5,
    precision: 0.5,
    size: "md",
    variant: "solid",
    readOnly: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    color: { control: "select", options: [...ALL_COLORS] },
    size: { control: "select", options: [...ALL_SIZES] },
    precision: { control: "select", options: [1, 0.5] },
    max: { control: { type: "number", min: 3, max: 10 } },
    readOnly: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Rating playground"
      description="Accessible keyboard-navigable star rating group with solid, outline, and tinted variants, five semantic color roles, five sizes, and optional half-star precision."
      specs={[
        "solid / outline / tinted",
        "5 colors",
        "xs–xl",
        "precision 1 / 0.5",
      ]}
      surface="ambient"
      height="medium"
    >
      <Rating {...args} name="Rating">
        <RatingItems />
        <RatingValue />
      </Rating>
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic color × variant matrix"
      title="Solid, outline & tinted rating colors"
      description="Compare solid filled stars, crisp ink-outlined stars, and tinted stars pairing a subtle fill with a supporting colored border."
      specs={[
        "solid: filled glyph",
        "outline: ink stroke",
        "tinted: subtle fill + ink border",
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
            { label: "Outline", hint: "Stroke only" },
            { label: "Tinted", hint: "Subtle + border" },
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

              <div className="flex flex-col gap-1.5 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Solid
                </Typography>
                <Rating
                  defaultValue={4}
                  variant="solid"
                  color={row.tone}
                  name={`${row.label} solid rating`}
                >
                  <RatingItems />
                </Rating>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Outline
                </Typography>
                <Rating
                  defaultValue={4}
                  variant="outline"
                  color={row.tone}
                  name={`${row.label} outline rating`}
                >
                  <RatingItems />
                </Rating>
              </div>

              <div className="flex flex-col gap-1.5 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs md:hidden"
                >
                  Tinted
                </Typography>
                <Rating
                  defaultValue={4}
                  variant="tinted"
                  color={row.tone}
                  name={`${row.label} tinted rating`}
                >
                  <RatingItems />
                </Rating>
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
      subtitle="Proportional icon scale"
      title="Rating sizes"
      description="Five balanced star scales from compact table cells (16px) to prominent review hero blocks (40px)."
      specs={["xs: 16px", "sm: 20px", "md: 24px", "lg: 32px", "xl: 40px"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line mx-auto w-full max-w-4xl divide-y rounded-xl border px-6">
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
            <div className="flex flex-wrap items-center justify-between gap-4 sm:col-span-9">
              <Rating
                defaultValue={4}
                size={size}
                variant="solid"
                color="amber"
                name={`${size} solid rating`}
              >
                <RatingItems />
              </Rating>
              <Rating
                defaultValue={4}
                size={size}
                variant="tinted"
                color="primary"
                name={`${size} tinted rating`}
              >
                <RatingItems />
              </Rating>
            </div>
          </Grid>
        ))}
      </div>
    </Stage>
  ),
});

export const States = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="States"
        subtitle="Live hover & active interaction"
        title="Interactive pointer & keyboard states"
        description="Hover to preview fractional scores, click to commit active values, or navigate with arrow, Home, and End keys."
        specs={["hover preview", "active selection", "keyboard radiogroup"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <InteractiveStateDemo />
      </Stage>

      <Stage
        category="States"
        subtitle="Static, precision & disabled modes"
        title="Composed, read-only & disabled states"
        description="Standardized layout for empty, half-star, labeled, read-only, and disabled states across solid and tinted styles."
        specs={["0 / 5", "half-star", "labeled", "readOnly", "disabled"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols="none" gap="md" className="grid-cols-1 md:grid-cols-2">
          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <div className="flex items-baseline justify-between">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Unrated (empty)
                </Typography>
                <Badge variant="surface" size="xs" className="font-mono">
                  defaultValue=0
                </Badge>
              </div>
              <Rating defaultValue={0} name="Unrated">
                <RatingItems />
                <RatingValue />
              </Rating>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <div className="flex items-baseline justify-between">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Half-star precision
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  precision=0.5
                </Badge>
              </div>
              <Rating
                defaultValue={3.5}
                precision={0.5}
                variant="tinted"
                color="primary"
                name="Half-star rating"
              >
                <RatingItems />
                <RatingValue />
              </Rating>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <div className="flex items-baseline justify-between">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Read-only display
                </Typography>
                <Badge variant="outline" size="xs" className="font-mono">
                  readOnly
                </Badge>
              </div>
              <Rating
                defaultValue={4.5}
                precision={0.5}
                readOnly
                color="emerald"
                name="Read-only rating"
              >
                <RatingLabel>Score</RatingLabel>
                <RatingItems />
                <RatingValue />
              </Rating>
            </CardContent>
          </Card>

          <Card variant="default" className="h-full">
            <CardContent className="flex flex-col gap-3 py-5">
              <div className="flex items-baseline justify-between">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Disabled
                </Typography>
                <Badge variant="outline" size="xs" className="font-mono">
                  disabled
                </Badge>
              </div>
              <Rating defaultValue={2} disabled name="Disabled rating">
                <RatingItems />
                <RatingValue />
              </Rating>
            </CardContent>
          </Card>
        </Grid>
      </Stage>
    </div>
  ),
});
