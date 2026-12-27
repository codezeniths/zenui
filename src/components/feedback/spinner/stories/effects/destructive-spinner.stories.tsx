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
import { Typography } from "#components/primitives/typography";

import { DestructiveSpinner } from "../../effects/destructive-spinner";

const ICONS = ["flame", "trash", "alert"] as const;

const SIZE_LADDER = [
  { token: "xs", className: "size-3.5" },
  { token: "sm", className: "size-4" },
  { token: "md", className: "size-5" },
  { token: "lg", className: "size-7" },
  { token: "xl", className: "size-10" },
] as const;

const CADENCE_STEPS = [
  { label: "Slow", interval: 2600, note: "2600ms step" },
  { label: "Default", interval: 1400, note: "1400ms step" },
  { label: "Fast", interval: 700, note: "700ms step" },
] as const;

const meta = preview.meta({
  ...title("feedback", "spinner", "Effects", "destructive-spinner"),
  component: DestructiveSpinner,
  tags: ["autodocs"],
  args: {
    mode: "inline",
    icon: "flame",
    stepInterval: 1400,
    showSteps: true,
    label: "Destructive operation in progress",
  },
  argTypes: {
    mode: { control: "inline-radio", options: ["inline", "overlay"] },
    icon: { control: "inline-radio", options: [...ICONS] },
    stepInterval: {
      control: { type: "range", min: 400, max: 3500, step: 100 },
    },
    showSteps: { control: "boolean" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="DestructiveSpinner"
      title="Interactive Playground"
      description="Switch between compact inline laser arcs and full overlay purge sequences with cycling progress messages."
      specs={[
        "inline / overlay",
        "flame / trash / alert",
        "destructive tokens",
      ]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <DestructiveSpinner {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default appearance"
        title="Inline & Overlay Destructive Modes"
        description="Compact inline indicator for destructive buttons alongside the expansive overlay sequence for irreversible operations."
        specs={["semantic destructive", "soft halo", "step cycling"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Inline Mode</CardTitle>
              <CardDescription>
                Counter-rotating arcs and pulsing core sized for buttons and
                status rows.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center gap-4 py-10">
              <DestructiveSpinner mode="inline" />
              <Typography
                as="span"
                className="text-destructive-ink text-sm font-medium"
              >
                Deleting record...
              </Typography>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <CardTitle>Overlay Mode</CardTitle>
              <CardDescription>
                Dashed orbit, laser arcs, orbiting particle, and rotating status
                copy.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-4">
              <DestructiveSpinner mode="overlay" icon="trash" />
            </CardContent>
          </Card>
        </Matrix>
      </Stage>

      <Stage
        category="Semantic Context"
        subtitle="Icon treatments"
        title="Purge, Removal & Alert Contexts"
        description="Select flame, trash, or alert iconography to reinforce the severity of irreversible background operations."
        specs={["flame", "trash", "alert"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {ICONS.map((icon) => (
            <Card key={icon} className="h-full">
              <CardContent className="flex flex-col items-center gap-2 py-4">
                <DestructiveSpinner
                  mode="overlay"
                  icon={icon}
                  showSteps={false}
                />
                <Badge variant="tint" color="destructive" size="xs">
                  {icon}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="xs through xl ladder"
        title="Inline Size Ladder"
        description="Override width and height via className to scale the inline destructive indicator from compact badges to hero states."
        specs={["size-3.5", "size-4", "size-5", "size-7", "size-10"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, className }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <DestructiveSpinner mode="inline" className={className} />
                <Badge variant="surface" size="xs" className="font-mono">
                  {token}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Motion"
        subtitle="Step cadence comparison"
        title="Overlay Step Rotation Cadence"
        description="Tune stepInterval in milliseconds to control how quickly overlay purge sequence messages advance."
        specs={["2600ms", "1400ms", "700ms"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {CADENCE_STEPS.map(({ label, interval, note }) => (
            <Card key={label} className="h-full">
              <CardContent className="flex flex-col items-center gap-2 py-4">
                <DestructiveSpinner
                  mode="overlay"
                  icon="alert"
                  stepInterval={interval}
                  steps={[
                    "Revoking tokens...",
                    "Clearing cache...",
                    "Finalizing purge...",
                  ]}
                />
                <Badge variant="tint" color="destructive" size="xs">
                  {label} · {note}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
