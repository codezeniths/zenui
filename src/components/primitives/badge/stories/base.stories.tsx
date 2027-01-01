import * as React from "react";
import { Sparkles, Tag } from "lucide-react";

import {
  Badge,
  BADGE_COLORS,
  type BadgeColor,
  BadgeDot,
  type BadgeShape,
  type BadgeSize,
  type BadgeVariant,
  TopicBadge,
} from "../index";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES: ReadonlyArray<BadgeSize> = ["xs", "sm", "md", "lg"];
const SHAPES: ReadonlyArray<BadgeShape> = ["pill", "rounded", "square"];
const VARIANTS: ReadonlyArray<BadgeVariant> = [
  "tint",
  "solid",
  "muted",
  "outline",
  "surface",
  "glass",
];

const INITIAL_FILTER_TAGS: ReadonlyArray<{
  id: string;
  label: string;
  tone: BadgeColor;
}> = [
  { id: "1", label: "React 19", tone: "primary" },
  { id: "2", label: "TypeScript", tone: "secondary" },
  { id: "3", label: "Tailwind v4", tone: "teal" },
  { id: "4", label: "Design Tokens", tone: "violet" },
];

const PAIRING_COLUMNS: ReadonlyArray<{
  variant: Extract<BadgeVariant, "solid" | "tint" | "muted">;
  label: string;
  hint: string;
}> = [
  {
    variant: "solid",
    label: "Solid",
    hint: "fill + foreground",
  },
  {
    variant: "tint",
    label: "Tint",
    hint: "subtle + ink + 30% border",
  },
  {
    variant: "muted",
    label: "Muted Tint",
    hint: "muted + ink-muted + 30% border",
  },
];

const ROLE_GROUP_MAP: Record<BadgeColor, string> = {
  primary: "brand",
  secondary: "brand",
  success: "status",
  warning: "status",
  destructive: "status",
  info: "status",
  neutral: "neutral",
  gold: "hue",
  cyan: "hue",
  indigo: "hue",
  violet: "hue",
  amber: "hue",
  emerald: "hue",
  fuchsia: "hue",
  rose: "hue",
  orange: "hue",
  olive: "hue",
  teal: "hue",
};

const meta = preview.meta({
  ...title("primitives", "badge", "Base"),
  component: Badge,
  args: {
    variant: "tint",
    size: "md",
    shape: "pill",
    dot: false,
    pulse: false,
    removable: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: [...VARIANTS],
      description: "Visual container style and role",
    },
    color: {
      control: "select",
      options: [...BADGE_COLORS],
      description: "Semantic or categorical palette family",
    },
    size: {
      control: "radio",
      options: [...SIZES],
      description: "Dimensional scale and text sizing",
    },
    shape: {
      control: "radio",
      options: [...SHAPES],
      description: "Border radius geometry",
    },
    dot: {
      control: "boolean",
      description: "Include micro status dot indicator",
    },
    pulse: {
      control: "boolean",
      description: "Animate ping glow on the status dot",
    },
    removable: {
      control: "boolean",
      description: "Render interactive dismiss button",
    },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => {
    const color = args.color ?? "primary";
    const variant = args.variant ?? "tint";
    const size = args.size ?? "md";
    const shape = args.shape ?? "pill";

    return (
      <Stage
        category="Interactive"
        subtitle="Base preview"
        title="Interactive Badge Playground"
        description="Configure variants, colors, shapes, and micro-anatomy options using the Storybook controls below."
        specs={[
          `variant='${variant}'`,
          `color='${color}'`,
          `size='${size}'`,
          `shape='${shape}'`,
        ]}
        surface="ambient"
        height="medium"
      >
        <Badge
          variant={variant}
          color={color}
          size={size}
          shape={shape}
          dot={args.dot}
          pulse={args.pulse}
          removable={args.removable}
        >
          {color} badge
        </Badge>
      </Stage>
    );
  },
});

export const ColorPairingVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => {
    const gridStyle = {
      gridTemplateColumns: "minmax(0, 1.25fr) repeat(3, minmax(0, 1fr))",
    };

    return (
      <Stage
        category="Token Pairing Grammar"
        subtitle="Color × variant matrix"
        title="Color Pairing Law: Solid, Tint & Muted Tint"
        description="Aligned side-by-side reference across every semantic and categorical role comparing solid fills, translucent tints, and muted tints with soft 30% role-matched borders."
        specs={[
          "solid: fill + foreground",
          "tint: subtle + ink + 30% border",
          "muted: muted + ink-muted + 30% border",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
          <Grid
            cols="none"
            gap="none"
            className="border-line bg-section items-center gap-3 border-b px-4 py-3 sm:px-6"
            style={gridStyle}
          >
            <div className="flex min-w-0 flex-col gap-0.5">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-semibold"
              >
                Color Role
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                18 tokens
              </Typography>
            </div>
            {PAIRING_COLUMNS.map(({ variant, label, hint }) => (
              <div key={variant} className="flex min-w-0 flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-semibold"
                >
                  {label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle hidden font-mono text-xs sm:block"
                >
                  {hint}
                </Typography>
              </div>
            ))}
          </Grid>

          <div className="divide-line divide-y">
            {BADGE_COLORS.map((color) => (
              <Grid
                cols="none"
                gap="none"
                key={color}
                className="hover:bg-highlight items-center gap-3 px-4 py-3 transition-colors sm:px-6"
                style={gridStyle}
              >
                <div className="flex min-w-0 items-center gap-2">
                  <BadgeDot color={color} />
                  <Typography
                    as="span"
                    className="text-foreground truncate font-mono text-xs font-medium capitalize"
                  >
                    {color}
                  </Typography>
                  <Typography
                    as="span"
                    className="text-foreground-subtle hidden font-mono text-xs md:inline"
                  >
                    {ROLE_GROUP_MAP[color]}
                  </Typography>
                </div>
                {PAIRING_COLUMNS.map(({ variant }) => (
                  <div
                    key={`${color}-${variant}`}
                    className="flex min-w-0 items-center justify-start"
                  >
                    <Badge variant={variant} color={color} size="sm">
                      {color}
                    </Badge>
                  </div>
                ))}
              </Grid>
            ))}
          </div>
        </div>
      </Stage>
    );
  },
});

export const AlternativeVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variant Styles"
      subtitle="Outline, surface & glass"
      title="Outline, Surface Chip, and Frosted Glass"
      description="Delineated outline tags, neutral surface chips for metadata, and translucent frosted glass badges."
      specs={["variant='outline'", "variant='surface'", "variant='glass'"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        <div className="flex flex-col gap-2.5">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Outline:
          </Typography>
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="outline" color="primary">
              Primary
            </Badge>
            <Badge variant="outline" color="emerald">
              Success
            </Badge>
            <Badge variant="outline" color="amber">
              Warning
            </Badge>
            <Badge variant="outline" color="rose">
              Critical
            </Badge>
            <Badge variant="outline" color="violet">
              Feature
            </Badge>
            <Badge variant="outline" color="neutral">
              Neutral
            </Badge>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Surface &amp; Glass:
          </Typography>
          <div className="flex flex-wrap gap-2.5">
            <Badge variant="surface" size="md">
              Filter Chip
            </Badge>
            <Badge
              variant="surface"
              size="md"
              leftIcon={<Tag aria-hidden="true" className="size-3" />}
            >
              v2.4.0
            </Badge>
            <Badge variant="glass" size="md">
              Crystalline Glass
            </Badge>
            <Badge
              variant="glass"
              size="md"
              leftIcon={<Sparkles aria-hidden="true" className="size-3" />}
            >
              AI Luminescent
            </Badge>
          </div>
        </div>
      </div>
    </Stage>
  ),
});

export const SizesAndShapes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Density & geometry"
      title="Dimensional Scales & Geometric Shapes"
      description="Consistent sizing from micro code tags (xs) to prominent header pills (lg) across pill, rounded, and square shapes."
      specs={["xs: h-5", "sm: h-6", "md: h-7", "lg: h-8"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        {SHAPES.map((shape) => (
          <div key={shape} className="flex flex-col gap-2.5">
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs uppercase"
            >
              Shape: {shape}
            </Typography>
            <div className="flex flex-wrap items-center gap-3">
              {SIZES.map((size) => (
                <Badge
                  key={`${shape}-${size}`}
                  size={size}
                  shape={shape}
                  color="primary"
                  variant="tint"
                >
                  {size} badge
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const StatusIndicators = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Status Monitoring"
      subtitle="Dots & pulse"
      title="Live Status Dots & Pulse Indicators"
      description="Badges equipped with micro status dots and optional animated ping glows for real-time infrastructure and service health."
      specs={["dot=true", "pulse=true"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Badge dot pulse color="emerald" variant="tint">
          Systems Operational
        </Badge>
        <Badge dot pulse color="amber" variant="tint">
          High Memory Pressure
        </Badge>
        <Badge dot pulse color="rose" variant="tint">
          Cluster Degraded
        </Badge>
        <Badge dot color="secondary" variant="tint">
          Syncing Ledger
        </Badge>
        <Badge dot color="neutral" variant="tint">
          Node Standby
        </Badge>
      </div>
    </Stage>
  ),
});

function RemovableFilterTagsDemo() {
  const [tags, setTags] = React.useState(INITIAL_FILTER_TAGS);

  const handleRemove = (id: string) => {
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <Stage
      category="Interactive Filters"
      subtitle="Dismissible tags"
      title="Interactive Removable Filter Tags"
      description="Click the dismiss button to trigger the onRemove event and update dynamic filter states."
      specs={["removable=true", "onRemove={() => void}"]}
      surface="ambient"
      height="fit"
      actions={
        tags.length < INITIAL_FILTER_TAGS.length ? (
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={() => setTags(INITIAL_FILTER_TAGS)}
          >
            Reset Tags
          </Button>
        ) : undefined
      }
    >
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {tags.map((tag) => (
          <Badge
            key={tag.id}
            removable
            color={tag.tone}
            variant="tint"
            onRemove={() => handleRemove(tag.id)}
          >
            {tag.label}
          </Badge>
        ))}
        {tags.length === 0 ? (
          <Typography as="span" className="text-foreground-muted text-xs">
            All tags dismissed
          </Typography>
        ) : null}
      </div>
    </Stage>
  );
}

export const RemovableFilterTags = meta.story({
  parameters: { controls: { disable: true } },
  render: () => <RemovableFilterTagsDemo />,
});

export const TopicBadges = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Compound Modules"
      subtitle="Solved count pairs"
      title="Topic Badges with Numerical Counters"
      description="Pairs categorical tags symmetrically with an × separator and tabular numeric count for search facets and topic frequencies."
      specs={["<TopicBadge label='...' count={...} />"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-5">
        <TopicBadge label="Machine Learning" count={128} color="primary" />
        <TopicBadge label="Distributed Systems" count={64} color="secondary" />
        <TopicBadge label="Vector Indexing" count={32} color="emerald" />
        <TopicBadge label="WebAssembly" count={16} color="amber" />
      </div>
    </Stage>
  ),
});
