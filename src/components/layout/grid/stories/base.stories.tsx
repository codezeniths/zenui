import { BentoCard, Grid, GridBento, GridItem } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "grid", "Base"),
  component: Grid,
  args: {
    cols: 3,
    gap: "md",
  },
  argTypes: {
    cols: { control: "select", options: [1, 2, 3, 4, 5, 6, 12] },
    gap: { control: "select", options: ["none", "xs", "sm", "md", "lg", "xl"] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Grid playground"
      description="Composable CSS Grid layout system with responsive column presets, span helpers, gap scale, and bento card templates."
      specs={["Grid", "GridItem", "GridBento", "BentoCard"]}
      surface="flat"
      align="stretch"
      height="medium"
    >
      <Grid {...args} className="mx-auto w-full max-w-4xl">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div
            key={n}
            className="border-line bg-card flex h-16 items-center justify-center rounded-xl border"
          >
            <Typography variant="fineprint" family="mono" color="muted">
              Cell {n}
            </Typography>
          </div>
        ))}
      </Grid>
    </Stage>
  ),
});

export const SpansAndBento = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <Stage
        category="Composition"
        subtitle="Column & row spans"
        title="GridItem spans"
        description="Combine colSpan and rowSpan utilities on GridItem to build proportional multi-column layouts."
        specs={["colSpan=2", "colSpan=1", "4-column grid"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Grid cols={4} gap="sm">
          <GridItem colSpan={2}>
            <div className="border-line bg-card flex items-center justify-between rounded-xl border p-4">
              <Typography variant="label">Primary span</Typography>
              <Badge variant="surface" size="xs" className="font-mono">
                colSpan=2
              </Badge>
            </div>
          </GridItem>
          <GridItem colSpan={1}>
            <div className="border-line bg-card flex items-center justify-between rounded-xl border p-4">
              <Typography variant="fineprint" family="mono">
                colSpan=1
              </Typography>
            </div>
          </GridItem>
          <GridItem colSpan={1}>
            <div className="border-line bg-card flex items-center justify-between rounded-xl border p-4">
              <Typography variant="fineprint" family="mono">
                colSpan=1
              </Typography>
            </div>
          </GridItem>
        </Grid>
      </Stage>

      <Stage
        category="Composition"
        subtitle="Asymmetric bento layout"
        title="GridBento & BentoCard"
        description="Built-in bento cards with featured, wide, and default span presets."
        specs={["featured", "wide", "default"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <GridBento className="w-full">
          <BentoCard bento="featured" className="flex flex-col justify-between">
            <Badge variant="tint" color="primary" size="xs" className="w-fit">
              featured
            </Badge>
            <div className="flex flex-col gap-1">
              <Typography variant="label">Featured span</Typography>
              <Typography variant="caption" color="muted">
                2×2 highlight tile for primary metrics or previews.
              </Typography>
            </div>
          </BentoCard>
          <BentoCard bento="default" className="flex flex-col justify-between">
            <Badge variant="surface" size="xs" className="w-fit font-mono">
              default
            </Badge>
            <Typography variant="label">Standard cell</Typography>
          </BentoCard>
          <BentoCard bento="wide" className="flex flex-col justify-between">
            <Badge variant="surface" size="xs" className="w-fit font-mono">
              wide
            </Badge>
            <Typography variant="label">Wide horizontal strip</Typography>
          </BentoCard>
        </GridBento>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="Spacing rhythm"
        title="Grid gap scale"
        description="Compare tight (xs), balanced (md), and airy (xl) grid gutters."
        specs={["xs", "md", "xl"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(["xs", "md", "xl"] as const).map((gap) => (
            <div
              key={gap}
              className="border-line bg-card flex flex-col gap-3 rounded-xl border p-4"
            >
              <Typography
                as="span"
                className="text-foreground font-mono text-xs font-medium"
              >
                gap=&apos;{gap}&apos;
              </Typography>
              <Grid cols={3} gap={gap} className="w-full">
                {[1, 2, 3].map((n) => (
                  <div
                    key={n}
                    className="border-line bg-section h-8 rounded-md border"
                  />
                ))}
              </Grid>
            </div>
          ))}
        </div>
      </Stage>
    </div>
  ),
});
