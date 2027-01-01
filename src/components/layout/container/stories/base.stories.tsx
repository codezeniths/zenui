import { Container, type ContainerVariant } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SIZES = [
  "2xs",
  "xs",
  "sm",
  "md",
  "lg",
  "xl",
  "default",
  "2xl",
  "prose",
  "full",
] as const;

const SURFACE_LAYERS: ReadonlyArray<{
  layer: string;
  base: ContainerVariant;
  inset: ContainerVariant;
  hint: string;
}> = [
  {
    layer: "Layer 0 · Page",
    base: "background",
    inset: "inset",
    hint: "bg-background + bg-inset",
  },
  {
    layer: "Layer 1 · Section",
    base: "section",
    inset: "section-inset",
    hint: "bg-section + bg-section-inset",
  },
  {
    layer: "Layer 1 · Sidebar",
    base: "sidebar",
    inset: "sidebar-inset",
    hint: "bg-sidebar + bg-sidebar-inset",
  },
  {
    layer: "Layer 2 · Card",
    base: "card",
    inset: "card-inset",
    hint: "bg-card + bg-card-inset",
  },
  {
    layer: "Layer 3 · Dialog",
    base: "dialog",
    inset: "dialog-inset",
    hint: "bg-dialog + bg-dialog-inset",
  },
  {
    layer: "Layer 4 · Popover",
    base: "popover",
    inset: "popover-inset",
    hint: "bg-popover + bg-popover-inset",
  },
];

const SEMANTIC_VARIANTS: ReadonlyArray<ContainerVariant> = [
  "primary",
  "secondary",
  "success",
  "warning",
  "destructive",
  "info",
];

const ALL_VARIANTS: ReadonlyArray<ContainerVariant> = [
  "default",
  "transparent",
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
  ...SEMANTIC_VARIANTS,
];

const meta = preview.meta({
  ...title("layout", "container", "Base"),
  component: Container,
  args: {
    size: "md",
    gutter: "default",
    paddingY: "compact",
    variant: "card",
    border: "all",
    radius: "lg",
  },
  argTypes: {
    size: { control: "select", options: [...SIZES] },
    gutter: {
      control: "select",
      options: ["none", "tight", "default", "relaxed", "loose"],
    },
    paddingY: {
      control: "select",
      options: ["none", "compact", "default", "section", "spacious"],
    },
    variant: { control: "select", options: [...ALL_VARIANTS] },
    border: {
      control: "select",
      options: ["none", "all", "top", "bottom", "y", "x", "subtle", "strong"],
    },
    radius: {
      control: "select",
      options: ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "full"],
    },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Container playground"
      description="Responsive max-width container aligned to the 5-layer surface & inset token ladder, fluid gutters, vertical padding, borders, and radius steps."
      specs={["size", "gutter", "paddingY", "surface + inset tokens"]}
      surface="flat"
      align="stretch"
      height="medium"
    >
      <Container
        size={args.size}
        gutter={args.gutter}
        paddingY={args.paddingY}
        variant={args.variant}
        border={args.border}
        radius={args.radius}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Typography variant="subtext">
            Container constrained to selected width & surface token.
          </Typography>
          <Badge variant="surface" size="xs" className="font-mono">
            {args.variant ?? "card"}
          </Badge>
        </div>
      </Container>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Width constraints"
      title="Container size ladder"
      description="Compare reading widths (prose), compact dialog shells, and full-bleed bands."
      specs={["2xs–2xl", "prose", "full"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3">
        {SIZES.map((size) => (
          <Container
            key={size}
            size={size}
            variant="card"
            border="all"
            radius="md"
            paddingY="compact"
          >
            <div className="flex items-center justify-between gap-2">
              <Typography variant="fineprint" family="mono" color="muted">
                size=&apos;{size}&apos;
              </Typography>
              <Typography variant="fineprint" family="mono" color="subtle">
                max-w-{size === "default" ? "xl" : size}
              </Typography>
            </div>
          </Container>
        ))}
      </div>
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
        title="Surface hierarchy layers"
        description="Every elevation layer pairs a primary surface token with its recessed inset token, plus glass and transparent utilities."
        specs={["Layer 0–4", "paired insets", "glass"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex flex-col gap-4">
          {SURFACE_LAYERS.map(({ layer, base, inset, hint }) => (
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
                  {hint}
                </Typography>
              </div>
              <Grid cols={2} gap="none" className="gap-3">
                <Container
                  variant={base}
                  border="all"
                  radius="lg"
                  paddingY="compact"
                  className="w-full"
                >
                  <Typography variant="fineprint" family="mono">
                    variant=&apos;{base}&apos;
                  </Typography>
                </Container>
                <Container
                  variant={inset}
                  border="all"
                  radius="lg"
                  paddingY="compact"
                  className="w-full"
                >
                  <Typography variant="fineprint" family="mono">
                    variant=&apos;{inset}&apos;
                  </Typography>
                </Container>
              </Grid>
            </div>
          ))}
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Semantic & glass containers"
        title="Semantic subtle roles"
        description="Soft semantic surface containers paired with matching ink contrast and subtle role borders."
        specs={[...SEMANTIC_VARIANTS, "glass"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="md"
          className="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        >
          {([...SEMANTIC_VARIANTS, "glass"] as const).map((variant) => (
            <Container
              key={variant}
              variant={variant}
              border="all"
              radius="lg"
              paddingY="compact"
              className="w-full"
            >
              <Typography variant="fineprint" family="mono">
                variant=&apos;{variant}&apos;
              </Typography>
            </Container>
          ))}
        </Grid>
      </Stage>
    </div>
  ),
});
