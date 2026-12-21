import { Card, CardContent } from "#components/panels/card";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { ThemeToggler } from "../index";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const VARIANTS = ["ghost", "outline", "glass", "subtle"] as const;
const SIZES = ["sm", "md", "lg", "icon"] as const;

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Base"),
  component: ThemeToggler,
  args: {
    variant: "outline",
    size: "icon",
    shape: "rounded",
    showLabel: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: "select", options: [...SIZES] },
    shape: { control: "select", options: ["rounded", "circle"] },
    showLabel: { control: "boolean" },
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
        description="Compare ghost, outline, glass, and subtle button surfaces across rounded and circular frames."
        specs={["ghost", "outline", "glass", "subtle"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {VARIANTS.map((variant) => (
            <Card key={variant} variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6">
                <div className="flex items-center gap-2.5">
                  <ThemeToggler variant={variant} shape="rounded" />
                  <ThemeToggler variant={variant} shape="circle" />
                </div>
                <Badge variant="surface" size="xs" className="font-mono">
                  {variant}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </div>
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
        <div className="border-line bg-card flex flex-wrap items-center justify-between gap-6 rounded-xl border px-8 py-6">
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
          <div className="flex flex-col items-center gap-2.5">
            <ThemeToggler variant="subtle" size="md" showLabel />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              showLabel
            </Typography>
          </div>
        </div>
      </Stage>
    </div>
  ),
});
