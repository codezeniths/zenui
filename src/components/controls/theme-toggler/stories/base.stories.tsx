import { Card, CardContent } from "#components/panels/card";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Separator } from "#components/primitives/separator";
import { Stage } from "../../../../storybook/kit";
import { ThemeToggler } from "../index";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS = ["ghost", "outline", "glass", "subtle"] as const;
const SIZES = ["sm", "md", "lg", "icon"] as const;
const LABEL_SIZES = ["sm", "md", "lg"] as const;

const TRANSITION_SPEEDS = [
  {
    name: "Fast",
    duration: 150,
    badge: "150ms",
    tone: "Snappy response",
    description:
      "Crisp, near-instant ripple suited for compact toolbars and frequent switching.",
  },
  {
    name: "Default",
    duration: 400,
    badge: "400ms",
    tone: "Balanced motion",
    description:
      "Smooth circular reveal that feels deliberate without slowing down navigation.",
  },
  {
    name: "Slow",
    duration: 1200,
    badge: "1200ms",
    tone: "Dramatic sweep",
    description:
      "Extended radial View Transition ideal for hero showcases and theme demos.",
  },
] as const;

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Base"),
  component: ThemeToggler,
  args: {
    variant: "outline",
    size: "icon",
    shape: "rounded",
    showLabel: false,
    duration: 400,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: [...SIZES] },
    shape: { control: "select", options: ["rounded", "circle"] },
    showLabel: { control: "boolean" },
    duration: { control: { type: "range", min: 100, max: 1500, step: 50 } },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="ThemeToggler playground"
      description="Accessible light/dark switcher using View Transitions when supported and integrating seamlessly with ThemeProvider."
      specs={[
        "ghost / outline / glass / subtle",
        "rounded / circle",
        "showLabel",
        "duration",
      ]}
      surface="ambient"
      height="medium"
    >
      <ThemeToggler {...args} />
    </Stage>
  ),
});

export const VariantsAndSizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Variants"
        subtitle="Button surfaces × shapes"
        title="Theme toggler variants"
        description="Compare ghost, outline, glass, and subtle button surfaces across icon-only frames and labeled pills."
        specs={["ghost", "outline", "glass", "subtle"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid
          cols="none"
          gap="md"
          className="grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
        >
          {VARIANTS.map((variant) => (
            <Card key={variant} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <div className="flex items-center gap-2.5">
                  <ThemeToggler variant={variant} shape="rounded" />
                  <ThemeToggler variant={variant} shape="circle" />
                </div>
                <ThemeToggler
                  variant={variant}
                  size="sm"
                  shape="circle"
                  showLabel
                />
                <Badge variant="surface" size="xs" className="font-mono">
                  {variant}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Grid>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="Scale & label mode"
        title="Sizes and labeled switchers"
        description="Align ThemeToggler across compact toolbars (sm) through full labeled settings pills (showLabel)."
        specs={["sm", "md", "lg", "icon", "showLabel"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="border-line bg-card flex flex-col gap-6 rounded-xl border px-8 py-6">
          <div className="flex flex-wrap items-center justify-around gap-6">
            {SIZES.map((size) => (
              <div key={size} className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2">
                  <ThemeToggler variant="outline" size={size} shape="rounded" />
                  <ThemeToggler variant="outline" size={size} shape="circle" />
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {size}
                </Typography>
              </div>
            ))}
          </div>

          <Separator />

          <div className="flex flex-wrap items-center justify-around gap-6">
            {LABEL_SIZES.map((size) => (
              <div key={size} className="flex flex-col items-center gap-2.5">
                <div className="flex items-center gap-2.5">
                  <ThemeToggler
                    variant="subtle"
                    size={size}
                    shape="rounded"
                    showLabel
                  />
                  <ThemeToggler
                    variant="outline"
                    size={size}
                    shape="circle"
                    showLabel
                  />
                </div>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  {size} + showLabel
                </Typography>
              </div>
            ))}
          </div>
        </div>
      </Stage>
    </div>
  ),
});

export const TransitionSpeeds = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Motion"
      subtitle="View Transition duration"
      title="Transition speeds"
      description="Click any switcher to preview the circular View Transition ripple at fast (150ms), default (400ms), or slow (1200ms) speeds."
      specs={["150ms fast", "400ms default", "1200ms slow"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid cols={3} gap="md" className="mx-auto max-w-5xl">
        {TRANSITION_SPEEDS.map((preset) => (
          <Card key={preset.name} variant="default" className="h-full">
            <CardContent className="flex h-full flex-col justify-between gap-6 py-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <Typography
                    as="span"
                    className="text-foreground-emphasis text-base font-semibold"
                  >
                    {preset.name}
                  </Typography>
                  <Badge variant="surface" size="xs" className="font-mono">
                    {preset.badge}
                  </Badge>
                </div>
                <Typography
                  as="span"
                  className="text-foreground-muted text-xs font-medium"
                >
                  {preset.tone}
                </Typography>
                <Typography
                  as="p"
                  className="text-foreground-muted text-xs leading-relaxed"
                >
                  {preset.description}
                </Typography>
              </div>

              <div className="border-line bg-inset flex items-center justify-between rounded-lg border px-4 py-3">
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  duration={preset.duration}
                </Typography>
                <ThemeToggler
                  variant="outline"
                  size="sm"
                  shape="circle"
                  duration={preset.duration}
                  showLabel
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Stage>
  ),
});
