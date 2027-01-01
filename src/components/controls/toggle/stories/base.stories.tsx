import { Bold, Italic, Underline } from "lucide-react";

import {
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  type ToggleSize,
  type ToggleVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<{
  variant: ToggleVariant;
  label: string;
  usage: string;
}> = [
  {
    variant: "default",
    label: "Default",
    usage: "Minimal transparent button turning highlighted when active",
  },
  {
    variant: "ghost",
    label: "Ghost",
    usage: "Low-noise toolbar toggle with soft inset hover",
  },
  {
    variant: "outline",
    label: "Outline",
    usage: "Bordered control highlighting with primary tint when pressed",
  },
  {
    variant: "subtle",
    label: "Subtle",
    usage: "Inset neutral surface elevating to card when pressed",
  },
  {
    variant: "solid",
    label: "Solid",
    usage: "High-emphasis primary fill when active",
  },
  {
    variant: "tint",
    label: "Tint",
    usage: "Soft primary wash with primary border when active",
  },
  {
    variant: "glass",
    label: "Glass",
    usage: "Translucent chrome for floating toolbars",
  },
  {
    variant: "destructive",
    label: "Destructive",
    usage: "Toggle for mute, lock, or destructive flag states",
  },
];

const TEXT_SIZES: ReadonlyArray<{ size: ToggleSize; label: string }> = [
  { size: "sm", label: "sm (28px)" },
  { size: "default", label: "default (32px)" },
  { size: "lg", label: "lg (40px)" },
];

const ICON_SIZES: ReadonlyArray<{ size: ToggleSize; label: string }> = [
  { size: "icon-sm", label: "icon-sm" },
  { size: "icon", label: "icon" },
  { size: "icon-lg", label: "icon-lg" },
];

const SHAPES = [
  { shape: "square" as const, hint: "rounded-xs" },
  { shape: "default" as const, hint: "rounded-md" },
  { shape: "pill" as const, hint: "rounded-full" },
];

const meta = preview.meta({
  ...title("controls", "toggle", "Base"),
  component: Toggle,
  args: {
    children: "Toggle",
    variant: "outline",
    size: "default",
    shape: "default",
    defaultPressed: false,
    disabled: false,
  },
  argTypes: {
    variant: { control: "select", options: VARIANTS.map((v) => v.variant) },
    size: {
      control: "select",
      options: ["sm", "default", "lg", "icon-sm", "icon", "icon-lg"],
    },
    shape: { control: "select", options: ["default", "pill", "square"] },
    defaultPressed: { control: "boolean" },
    disabled: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Toggle playground"
      description="Two-state pressed button supporting eight treatments, text and icon scales, three shapes, and ToggleGroup bars."
      specs={["8 variants", "6 sizes", "3 shapes", "ToggleGroup"]}
      surface="ambient"
      height="medium"
    >
      <Toggle {...args} />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Unpressed × pressed matrix"
      title="Toggle variants"
      description="Structured reference comparing all eight Toggle treatments side by side in unpressed and pressed states."
      specs={VARIANTS.map((v) => v.variant)}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
        <div className="border-line bg-section hidden items-center gap-4 border-b px-6 py-3 md:grid md:grid-cols-12">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Variant
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-4"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-5"
          >
            Preview (off / on)
          </Typography>
        </div>

        <div className="divide-line divide-y">
          {VARIANTS.map((row) => (
            <Grid
              cols="none"
              gap="none"
              key={row.variant}
              className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-3.5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
            >
              <div className="flex flex-col gap-0.5 md:col-span-3">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {row.label}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  variant=&apos;{row.variant}&apos;
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                {row.usage}
              </Typography>
              <div className="flex items-center gap-2.5 md:col-span-5">
                <Toggle variant={row.variant} size="sm">
                  Off
                </Toggle>
                <Toggle variant={row.variant} size="sm" defaultPressed>
                  On
                </Toggle>
              </div>
            </Grid>
          ))}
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
      subtitle="Text, icon & corner sub-stages"
      title="Toggle sizes and shapes"
      description="Compare text toggle heights, square icon sizes, and corner geometries."
      specs={["sm / default / lg", "icon sizes", "square / default / pill"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-col items-center gap-4">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Text sizes
          </Typography>
          <div className="flex flex-wrap items-end justify-center gap-6">
            {TEXT_SIZES.map(({ size, label }) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <Toggle variant="outline" size={size} defaultPressed>
                  Pin
                </Toggle>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {label}
                </Typography>
              </div>
            ))}
          </div>
        </div>

        <div className="border-line flex flex-col items-center gap-4 border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Icon sizes
          </Typography>
          <div className="flex flex-wrap items-end justify-center gap-6">
            {ICON_SIZES.map(({ size, label }) => (
              <div key={size} className="flex flex-col items-center gap-2">
                <Toggle
                  variant="outline"
                  size={size}
                  defaultPressed
                  aria-label={label}
                >
                  <Bold aria-hidden="true" />
                </Toggle>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {label}
                </Typography>
              </div>
            ))}
          </div>
        </div>

        <div className="border-line flex flex-col items-center gap-4 border-t pt-6">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs"
          >
            Shapes
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {SHAPES.map(({ shape, hint }) => (
              <div key={shape} className="flex flex-col items-center gap-2">
                <Toggle variant="outline" shape={shape} defaultPressed>
                  {shape}
                </Toggle>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {hint}
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Stage>
  ),
});

export const GroupsAndStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="ToggleGroup & disabled states"
      title="Grouped toggles and states"
      description="Compose single-select view switchers and multi-select formatting bars with ToggleGroup."
      specs={["single", "multiple", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-section divide-line mx-auto flex w-full max-w-2xl flex-col divide-y rounded-xl border">
        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex flex-col gap-0.5">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Multiple formatting
            </Typography>
            <Typography as="span" className="text-foreground-muted text-xs">
              ToggleGroup type=&apos;multiple&apos;
            </Typography>
          </div>
          <ToggleGroup type="multiple" defaultValue={["bold"]}>
            <ToggleGroupItem value="bold" variant="outline" aria-label="Bold">
              <Bold aria-hidden="true" className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="italic"
              variant="outline"
              aria-label="Italic"
            >
              <Italic aria-hidden="true" className="size-4" />
            </ToggleGroupItem>
            <ToggleGroupItem
              value="underline"
              variant="outline"
              aria-label="Underline"
            >
              <Underline aria-hidden="true" className="size-4" />
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex flex-col gap-0.5">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Single selection
            </Typography>
            <Typography as="span" className="text-foreground-muted text-xs">
              ToggleGroup type=&apos;single&apos;
            </Typography>
          </div>
          <ToggleGroup type="single" defaultValue="list">
            <ToggleGroupItem value="list" variant="outline">
              List
            </ToggleGroupItem>
            <ToggleGroupItem value="grid" variant="outline">
              Grid
            </ToggleGroupItem>
          </ToggleGroup>
        </div>

        <div className="flex items-center justify-between gap-4 px-5 py-4">
          <div className="flex items-center gap-2">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Disabled states
            </Typography>
            <Badge variant="tint" color="neutral" size="xs">
              Locked
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Toggle variant="outline" size="sm" disabled>
              Off
            </Toggle>
            <Toggle variant="outline" size="sm" disabled defaultPressed>
              On
            </Toggle>
          </div>
        </div>
      </div>
    </Stage>
  ),
});
