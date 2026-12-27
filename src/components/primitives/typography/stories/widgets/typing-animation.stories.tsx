import { expect, within } from "storybook/test";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { TypingAnimation } from "../../widgets/typing-animation";

const VARIANTS = [
  "display",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "lead",
  "paragraph",
  "subtext",
  "label",
  "caption",
] as const;

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "typing-animation"),
  component: TypingAnimation,
  tags: ["autodocs"],
  args: {
    words: ["Accessible", "Composable", "Predictable"],
    cursorStyle: "line",
    typeSpeed: 90,
    deleteSpeed: 45,
    pauseDelay: 1000,
    delay: 0,
    loop: true,
    showCursor: true,
    blinkCursor: true,
    startOnView: false,
    variant: "h3",
    family: "sans",
  },
  argTypes: {
    children: { control: "text" },
    words: { control: "object" },
    cursorStyle: {
      control: "inline-radio",
      options: ["line", "block", "underscore"],
    },
    typeSpeed: { control: { type: "number", min: 20, max: 300, step: 10 } },
    deleteSpeed: { control: { type: "number", min: 15, max: 200, step: 5 } },
    pauseDelay: { control: { type: "number", min: 200, max: 3000, step: 100 } },
    delay: { control: { type: "number", min: 0, max: 2000, step: 100 } },
    loop: { control: "boolean" },
    showCursor: { control: "boolean" },
    blinkCursor: { control: "boolean" },
    startOnView: { control: "boolean" },
    variant: { control: "select", options: VARIANTS },
    family: { control: "inline-radio", options: ["sans", "serif", "mono"] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="TypingAnimation"
      title="Interactive Playground"
      description="Configure rotating word sequences, typing/deletion speeds, pause cadence, cursor style, and CSS blinking behavior."
      specs={["CSS blink-cursor", "word loop", "timer cleanup"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <TypingAnimation {...args} weight="semibold" />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Cursors"
        subtitle="Three cursor styles"
        title="Line, Block & Underscore Cursors"
        description="Uses the lightweight CSS blink-cursor keyframe from typography.css and cleans up all timers on unmount."
        specs={["line", "block", "underscore"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-4xl">
          <Matrix columns={3}>
            {(
              [
                {
                  style: "line",
                  label: "Line cursor",
                  words: ["Accessible", "Composable", "Predictable"],
                },
                {
                  style: "block",
                  label: "Block cursor",
                  words: ["bun run verify", "bun run format"],
                },
                {
                  style: "underscore",
                  label: "Underscore cursor",
                  words: ["Ready", "Verified", "Deployed"],
                },
              ] as const
            ).map((item) => (
              <Card key={item.style} className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{item.label}</CardTitle>
                    <Badge variant="subtle" color="primary" size="xs">
                      {item.style}
                    </Badge>
                  </div>
                  <CardDescription>
                    Looping typewriter sequence.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex min-h-20 items-center">
                  <TypingAnimation
                    variant="h5"
                    family={item.style === "block" ? "mono" : "sans"}
                    weight="semibold"
                    cursorStyle={item.style}
                    words={[...item.words]}
                    loop
                    startOnView={false}
                  />
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Pacing"
        subtitle="Speed & static cursor states"
        title="Typing Speeds & Word Loops"
        description="Tune typeSpeed and deleteSpeed independently or disable blinkCursor for a steady caret."
        specs={["typeSpeed", "deleteSpeed", "blinkCursor"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-col gap-3 py-6">
            <div className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3">
              <Typography variant="fineprint" family="mono" color="subtle">
                Fast (45ms)
              </Typography>
              <TypingAnimation
                variant="label"
                family="mono"
                weight="semibold"
                typeSpeed={45}
                deleteSpeed={25}
                words={["Compiling tokens...", "Checking styles..."]}
                loop
                startOnView={false}
              />
            </div>
            <div className="border-line bg-inset flex items-center justify-between gap-4 rounded-lg border px-4 py-3">
              <Typography variant="fineprint" family="mono" color="subtle">
                Steady caret
              </Typography>
              <TypingAnimation
                variant="label"
                weight="semibold"
                typeSpeed={100}
                blinkCursor={false}
                cursorStyle="underscore"
                words={["No blink animation", "Calm reading rhythm"]}
                loop
                startOnView={false}
              />
            </div>
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Line cursor")).toBeVisible();
    await expect(canvas.getByText("Block cursor")).toBeVisible();
    await expect(canvas.getByText("Underscore cursor")).toBeVisible();
  },
});
