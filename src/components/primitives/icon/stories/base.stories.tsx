import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Crown,
  Droplets,
  Flame,
  Gem,
  Heart,
  Info,
  Layers,
  Leaf,
  Orbit,
  ShieldAlert,
  Sparkles,
  Sprout,
  Star,
  Sun,
  Wand2,
  Waves,
} from "lucide-react";

import { Icon, type IconColor, type IconFrame, type IconSize } from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES: ReadonlyArray<{ size: IconSize; px: string; framedPx: string }> = [
  { size: "xs", px: "14px", framedPx: "24px" },
  { size: "sm", px: "16px", framedPx: "32px" },
  { size: "md", px: "20px", framedPx: "40px" },
  { size: "lg", px: "24px", framedPx: "48px" },
  { size: "xl", px: "32px", framedPx: "56px" },
];

const FRAMES: ReadonlyArray<{ frame: IconFrame; hint: string }> = [
  { frame: "plain", hint: "Glyph only" },
  { frame: "circle", hint: "Rounded full" },
  { frame: "square", hint: "Rounded xl" },
  { frame: "tinted", hint: "Soft role tint" },
];

const ALL_COLORS: ReadonlyArray<IconColor> = [
  "inherit",
  "base",
  "muted",
  "primary",
  "secondary",
  "success",
  "warning",
  "destructive",
  "info",
  "rose",
  "orange",
  "amber",
  "gold",
  "olive",
  "emerald",
  "teal",
  "cyan",
  "indigo",
  "violet",
  "fuchsia",
];

const COLOR_GROUPS: ReadonlyArray<{
  label: string;
  caption: string;
  items: ReadonlyArray<{
    tone: IconColor;
    glyph: React.ReactNode;
    note: string;
  }>;
}> = [
  {
    label: "Neutral",
    caption: "Inherits context or matches the neutral foreground ladder",
    items: [
      {
        tone: "inherit",
        glyph: <Layers aria-hidden="true" />,
        note: "currentColor",
      },
      {
        tone: "base",
        glyph: <Layers aria-hidden="true" />,
        note: "foreground",
      },
      {
        tone: "muted",
        glyph: <Layers aria-hidden="true" />,
        note: "foreground-muted",
      },
    ],
  },
  {
    label: "Brand & Status",
    caption: "Hierarchy and semantic feedback roles with role-tinted frames",
    items: [
      {
        tone: "primary",
        glyph: <Sparkles aria-hidden="true" />,
        note: "primary-ink",
      },
      {
        tone: "secondary",
        glyph: <Compass aria-hidden="true" />,
        note: "secondary-ink",
      },
      {
        tone: "success",
        glyph: <CheckCircle2 aria-hidden="true" />,
        note: "success-ink",
      },
      {
        tone: "warning",
        glyph: <AlertTriangle aria-hidden="true" />,
        note: "warning-ink",
      },
      {
        tone: "destructive",
        glyph: <ShieldAlert aria-hidden="true" />,
        note: "destructive-ink",
      },
      { tone: "info", glyph: <Info aria-hidden="true" />, note: "info-ink" },
    ],
  },
  {
    label: "Categorical Hues",
    caption: "Distinctive accents for tags, categories, and data series",
    items: [
      { tone: "rose", glyph: <Heart aria-hidden="true" />, note: "rose-ink" },
      {
        tone: "orange",
        glyph: <Flame aria-hidden="true" />,
        note: "orange-ink",
      },
      { tone: "amber", glyph: <Sun aria-hidden="true" />, note: "amber-ink" },
      { tone: "gold", glyph: <Crown aria-hidden="true" />, note: "gold-ink" },
      { tone: "olive", glyph: <Leaf aria-hidden="true" />, note: "olive-ink" },
      {
        tone: "emerald",
        glyph: <Sprout aria-hidden="true" />,
        note: "emerald-ink",
      },
      {
        tone: "teal",
        glyph: <Droplets aria-hidden="true" />,
        note: "teal-ink",
      },
      { tone: "cyan", glyph: <Waves aria-hidden="true" />, note: "cyan-ink" },
      {
        tone: "indigo",
        glyph: <Orbit aria-hidden="true" />,
        note: "indigo-ink",
      },
      { tone: "violet", glyph: <Gem aria-hidden="true" />, note: "violet-ink" },
      {
        tone: "fuchsia",
        glyph: <Wand2 aria-hidden="true" />,
        note: "fuchsia-ink",
      },
    ],
  },
];

function CustomOutlineMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polygon points="12 2 20.5 7 20.5 17 12 22 3.5 17 3.5 7 12 2" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

function CustomDuotoneMark() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M12 7.5L16.5 12L12 16.5L7.5 12L12 7.5Z" />
    </svg>
  );
}

const meta = preview.meta({
  ...title("primitives", "icon", "Base"),
  component: Icon,
  args: {
    size: "md",
    frame: "plain",
    "aria-hidden": true,
  },
  argTypes: {
    size: {
      control: "select",
      options: SIZES.map((s) => s.size),
    },
    color: {
      control: "select",
      options: [...ALL_COLORS],
    },
    frame: {
      control: "select",
      options: FRAMES.map((f) => f.frame),
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Icon playground"
      description="Reusable icon wrapper enforcing balanced glyph sizing, proportional frames, and semantic ink colors across themes."
      specs={["xs–xl", "4 frames", "20 color roles"]}
      surface="ambient"
      height="medium"
    >
      <Icon {...args}>
        <Sparkles aria-hidden="true" />
      </Icon>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Horizontal ladder"
      title="Icon sizes"
      description="Five simple proportional steps align icons cleanly next to labels, badges, inputs, and headings."
      specs={["xs: 14px", "sm: 16px", "md: 20px", "lg: 24px", "xl: 32px"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-end justify-center gap-10">
        {SIZES.map(({ size, px }) => (
          <div key={size} className="flex flex-col items-center gap-2.5">
            <Icon size={size} color="primary" aria-hidden>
              <Star aria-hidden="true" />
            </Icon>
            <div className="flex flex-col items-center gap-0.5">
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-medium"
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
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Frames = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Framing"
      subtitle="Proportional containers"
      title="Icon frames"
      description="Framed containers scale outward around the glyph instead of shrinking it with padding, keeping every icon crisp and optically centered."
      specs={["plain", "circle", "square", "tinted"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-center gap-10">
          {FRAMES.map(({ frame, hint }) => (
            <div key={frame} className="flex flex-col items-center gap-2.5">
              <Icon size="lg" frame={frame} color="primary" aria-hidden>
                <Sparkles aria-hidden="true" />
              </Icon>
              <div className="flex flex-col items-center gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground font-mono text-xs font-medium"
                >
                  {frame}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  {hint}
                </Typography>
              </div>
            </div>
          ))}
        </div>

        <div className="border-line border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted mb-4 block text-center font-mono text-xs"
          >
            Framed size scale (tinted · xs to xl)
          </Typography>
          <div className="flex flex-wrap items-end justify-center gap-6">
            {SIZES.map(({ size, framedPx }) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <Icon size={size} frame="tinted" color="primary" aria-hidden>
                  <Sparkles aria-hidden="true" />
                </Icon>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {size} · {framedPx}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  ),
});

export const CustomSources = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Any icon source"
      title="Wrapping Lucide, custom SVGs, and glyphs"
      description="Icon imposes consistent sizing, alignment, frames, and currentColor inheritance over Lucide icons, hand-authored SVGs, duotone marks, or typographic symbols."
      specs={["Lucide", "inline SVG", "duotone mark", "glyph"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-start justify-center gap-10">
        {[
          {
            label: "Lucide icon",
            hint: "lucide-react",
            node: <Sparkles aria-hidden="true" />,
          },
          {
            label: "Custom outline SVG",
            hint: "stroke='currentColor'",
            node: <CustomOutlineMark />,
          },
          {
            label: "Custom duotone SVG",
            hint: "fill='currentColor'",
            node: <CustomDuotoneMark />,
          },
          {
            label: "Typographic glyph",
            hint: "Unicode symbol",
            node: (
              <Typography
                as="span"
                variant="unstyled"
                color="inherit"
                className="text-lg leading-none"
              >
                ⌘
              </Typography>
            ),
          },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-2.5">
            <Icon size="lg" frame="tinted" color="primary" aria-hidden>
              {item.node}
            </Icon>
            <div className="flex flex-col items-center gap-0.5">
              <Typography
                as="span"
                className="text-foreground text-xs font-medium"
              >
                {item.label}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {item.hint}
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Colors"
      subtitle="Semantic & categorical inks"
      title="Icon color tokens"
      description="Organized across neutral, brand/status, and categorical hues using controlled, meaning-matched glyphs inside soft role-tinted frames."
      specs={["3 neutral", "6 brand & status", "11 categorical hues"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6">
        {COLOR_GROUPS.map(({ label, caption, items }) => (
          <div
            key={label}
            className="border-line bg-card overflow-hidden rounded-xl border"
          >
            <div className="border-line bg-section flex flex-wrap items-baseline justify-between gap-2 border-b px-5 py-3">
              <Typography
                as="span"
                className="text-foreground text-xs font-semibold"
              >
                {label}
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {caption}
              </Typography>
            </div>
            <Grid
              cols="none"
              gap="sm"
              className="grid-cols-1 p-4 sm:grid-cols-2 md:grid-cols-3"
            >
              {items.map((item) => (
                <div
                  key={item.tone}
                  className="hover:bg-highlight flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors"
                >
                  <Icon size="md" frame="tinted" color={item.tone} aria-hidden>
                    {item.glyph}
                  </Icon>
                  <div className="flex min-w-0 flex-col">
                    <Typography
                      as="span"
                      className="text-foreground truncate text-xs font-medium capitalize"
                    >
                      {item.tone}
                    </Typography>
                    <Typography
                      as="span"
                      className="text-foreground-subtle truncate font-mono text-xs"
                    >
                      {item.note}
                    </Typography>
                  </div>
                </div>
              ))}
            </Grid>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Inherited = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="currentColor alignment"
      title="Inherited color inside text"
      description="Using color='inherit' keeps icons optically locked to surrounding Typography ink."
      specs={["color='inherit'", "flex inline"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        <div className="flex items-center gap-2">
          <Typography variant="label" color="info-ink">
            <Icon size="sm" color="inherit" aria-hidden>
              <Info aria-hidden="true" />
            </Icon>
          </Typography>
          <Typography variant="subtext" color="info-ink">
            Token synchronized across themes
          </Typography>
        </div>
        <div className="flex items-center gap-2">
          <Typography variant="label" color="success-ink">
            <Icon size="sm" color="inherit" aria-hidden>
              <CheckCircle2 aria-hidden="true" />
            </Icon>
          </Typography>
          <Typography variant="subtext" color="success-ink">
            Contrast verification passed
          </Typography>
        </div>
      </div>
    </Stage>
  ),
});
