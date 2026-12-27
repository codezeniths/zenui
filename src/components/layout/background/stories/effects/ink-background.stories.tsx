import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { InkBackground } from "../../effects/ink-background";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "ink-background"),
  component: InkBackground,
  tags: ["autodocs"],
  args: {
    text: "Write freely.",
    interactive: true,
  },
  argTypes: {
    text: { control: "text" },
    accent: { control: "text" },
    interactive: { control: "boolean" },
    children: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  tags: ["!test"],
  render: (args) => (
    <div className="border-line overflow-hidden rounded-xl border">
      <InkBackground {...args} className="h-96 min-h-0" />
    </div>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="WebGL2 fluid ink simulation"
        title="InkBackground hero stage"
        description="Display copy is rendered into an offscreen mask texture, allowing users to stir and drop ink accents before the headline gathers back together. Falls back cleanly to static typography when WebGL2 is unavailable."
        specs={["WebGL2", "fluid simulation", "static fallback"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <InkBackground className="h-96 min-h-0" text="Write freely." />
        </div>
      </Stage>

      <Stage
        category="Presets"
        subtitle="Custom copy, accent & static mode"
        title="Interactive vs still ink backdrops"
        description="Compare an interactive fluid stage against a calm still backdrop."
        specs={["text", "accent", "interactive"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="border-line overflow-hidden rounded-lg border">
            <InkBackground
              className="h-72 min-h-0"
              text="Stir ink"
              accent="var(--primary)"
              interactive
            >
              <Typography variant="subtext" color="muted">
                Swipe or click to release a droplet
              </Typography>
            </InkBackground>
          </div>
          <div className="border-line overflow-hidden rounded-lg border">
            <InkBackground
              className="h-72 min-h-0"
              text="Still ink"
              interactive={false}
            >
              <Badge variant="outline" size="xs">
                interactive: false
              </Badge>
            </InkBackground>
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
