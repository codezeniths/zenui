import { Background, type BackgroundVariant } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const LAYER_PAIRS: ReadonlyArray<{
  layer: string;
  surface: BackgroundVariant;
  inset: BackgroundVariant;
  tokens: string;
}> = [
  {
    layer: "Layer 0 · Page",
    surface: "background",
    inset: "inset",
    tokens: "bg-background · bg-inset",
  },
  {
    layer: "Layer 1 · Section",
    surface: "section",
    inset: "section-inset",
    tokens: "bg-section · bg-section-inset",
  },
  {
    layer: "Layer 1 · Sidebar",
    surface: "sidebar",
    inset: "sidebar-inset",
    tokens: "bg-sidebar · bg-sidebar-inset",
  },
  {
    layer: "Layer 2 · Card",
    surface: "card",
    inset: "card-inset",
    tokens: "bg-card · bg-card-inset",
  },
  {
    layer: "Layer 3 · Dialog",
    surface: "dialog",
    inset: "dialog-inset",
    tokens: "bg-dialog · bg-dialog-inset",
  },
  {
    layer: "Layer 4 · Popover",
    surface: "popover",
    inset: "popover-inset",
    tokens: "bg-popover · bg-popover-inset",
  },
];

const ALL_VARIANTS: ReadonlyArray<BackgroundVariant> = [
  "background",
  "inset",
  "section",
  "section-inset",
  "sidebar",
  "sidebar-inset",
  "card",
  "card-inset",
  "dialog",
  "dialog-inset",
  "popover",
  "popover-inset",
  "glass",
  "transparent",
];

const meta = preview.meta({
  ...title("layout", "background", "Base"),
  component: Background,
  args: {
    variant: "card",
    vignette: false,
  },
  argTypes: {
    variant: { control: "select", options: [...ALL_VARIANTS] },
    vignette: { control: "boolean" },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Background playground"
      description="Token-mapped surface depth wrapper aligned to Layer 0–4 surfaces and recessed insets, with optional perimeter vignette."
      specs={["14 surface presets", "vignette", "asChild"]}
      surface="flat"
      height="medium"
    >
      <Background
        {...args}
        className="border-line flex h-36 w-full max-w-md items-center justify-center rounded-xl border"
      >
        <div className="flex flex-col items-center gap-1.5">
          <Typography variant="label">
            {args.variant ?? "background"}
          </Typography>
          <Badge variant="surface" size="xs" className="font-mono">
            vignette={String(Boolean(args.vignette))}
          </Badge>
        </div>
      </Background>
    </Stage>
  ),
});

export const SurfaceVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Surfaces & paired insets"
        title="Elevation surface ladder"
        description="Compare every elevation layer alongside its paired recessed inset token across light and dark modes."
        specs={["Layer 0–4", "paired insets"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-4">
          {LAYER_PAIRS.map(({ layer, surface, inset, tokens }) => (
            <div
              key={layer}
              className="border-line bg-card rounded-xl border p-4"
            >
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  {layer}
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {tokens}
                </Typography>
              </div>
              <Grid cols={2} gap="none" className="gap-3">
                <Background
                  variant={surface}
                  className="border-line flex h-20 items-center justify-center rounded-lg border"
                >
                  <Typography variant="fineprint" family="mono">
                    {surface}
                  </Typography>
                </Background>
                <Background
                  variant={inset}
                  className="border-line flex h-20 items-center justify-center rounded-lg border"
                >
                  <Typography variant="fineprint" family="mono">
                    {inset}
                  </Typography>
                </Background>
              </Grid>
            </div>
          ))}
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Glass, transparent & vignette"
        title="Special surfaces & vignette"
        description="Opt-in frosted glass, transparent wrappers, and ambient perimeter vignette."
        specs={["glass", "transparent", "vignette"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Grid cols={3} gap="md">
          <Background
            variant="glass"
            className="border-line flex h-24 items-center justify-center rounded-xl border"
          >
            <Typography variant="fineprint" family="mono">
              glass
            </Typography>
          </Background>
          <Background
            variant="transparent"
            className="border-line flex h-24 items-center justify-center rounded-xl border"
          >
            <Typography variant="fineprint" family="mono">
              transparent
            </Typography>
          </Background>
          <Background
            variant="card"
            vignette
            className="border-line flex h-24 items-center justify-center rounded-xl border"
          >
            <Typography variant="fineprint" family="mono">
              card + vignette
            </Typography>
          </Background>
        </Grid>
      </Stage>
    </div>
  ),
});
