import { expect, userEvent, within } from "storybook/test";
import { useState } from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  StatusSpinner,
  type StatusSpinnerState,
  type StatusSpinnerVariant,
} from "../../widgets/status-spinner";

const STATES: readonly StatusSpinnerState[] = [
  "loading",
  "success",
  "error",
  "warning",
];

const VARIANTS: readonly StatusSpinnerVariant[] = [
  "morph",
  "pathDraw",
  "elasticPop",
  "flipStamp",
];

const SIZE_LADDER = [
  { token: "xs", size: 16 },
  { token: "sm", size: 20 },
  { token: "md", size: 28 },
  { token: "lg", size: 36 },
  { token: "xl", size: 48 },
] as const;

const COUNTDOWN_STEPS = [1, 0.75, 0.5, 0.25, 0] as const;

function InteractiveStatusCycle() {
  const [status, setStatus] = useState<StatusSpinnerState>("loading");
  const [variant, setVariant] = useState<StatusSpinnerVariant>("morph");

  return (
    <div
      data-flow="status-spinner-cycle"
      className="flex flex-col items-center gap-6"
    >
      <div className="border-line bg-inset flex size-24 items-center justify-center rounded-2xl border">
        <StatusSpinner
          status={status}
          variant={variant}
          size={44}
          label={`Status: ${status}`}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {STATES.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={status === item ? "primary" : "outline"}
            onClick={() => setStatus(item)}
          >
            {item}
          </Button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {VARIANTS.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={variant === item ? "secondary" : "ghost"}
            onClick={() => setVariant(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("feedback", "spinner", "Widgets", "status-spinner"),
  component: StatusSpinner,
  tags: ["autodocs"],
  args: {
    status: "loading",
    variant: "morph",
    size: 32,
  },
  argTypes: {
    status: { control: "select", options: [...STATES] },
    variant: { control: "select", options: [...VARIANTS] },
    size: { control: { type: "range", min: 16, max: 64, step: 2 } },
    countdownProgress: {
      control: { type: "range", min: 0, max: 1, step: 0.05 },
    },
    color: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="StatusSpinner"
      title="Interactive Playground"
      description="Switch reactive status, morph choreography variant, optical diameter, countdown ring progress, and accessible announcement."
      specs={["4 states", "4 morph variants", "countdown ring"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <StatusSpinner {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="State machine"
        subtitle="Live transition cycle"
        title="Loading → Success / Error / Warning Morph"
        description="Switch between reactive states or toggle morph variants to inspect ring closure and glyph drawing choreography."
        specs={["loading → success", "error shake", "warning pulse"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-xl">
          <CardHeader>
            <CardTitle>Interactive Transition Cycle</CardTitle>
            <CardDescription>
              Use the state and variant controls below to preview every
              transition live.
            </CardDescription>
          </CardHeader>
          <CardContent className="py-6">
            <InteractiveStatusCycle />
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Transition choreography"
        title="Morph, PathDraw, ElasticPop & FlipStamp"
        description="Compare all four motion profiles side by side across resolved outcome states."
        specs={["morph", "pathDraw", "elasticPop", "flipStamp"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={4}>
          {VARIANTS.map((variant) => (
            <Card key={variant} className="h-full">
              <CardContent className="flex flex-col items-center gap-4 py-6 text-center">
                <div className="flex items-center gap-3">
                  <StatusSpinner status="success" variant={variant} size={28} />
                  <StatusSpinner status="error" variant={variant} size={28} />
                  <StatusSpinner status="warning" variant={variant} size={28} />
                </div>
                <Badge variant="surface" size="xs" className="font-mono">
                  {variant}
                </Badge>
              </CardContent>
            </Card>
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Timer"
        subtitle="Draining perimeter ring"
        title="Countdown Ring Progress"
        description="Pass countdownProgress between 1.0 and 0.0 on terminal states to render a visual reset timer around the glyph."
        specs={["1.0 → 0.0", "CIRCUMFERENCE 56.55"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-center justify-around gap-6 py-8">
            {COUNTDOWN_STEPS.map((progress) => (
              <div key={progress} className="flex flex-col items-center gap-3">
                <StatusSpinner
                  status="success"
                  size={36}
                  countdownProgress={progress}
                  label={`Success ${Math.round(progress * 100)}% remaining`}
                />
                <Typography
                  as="span"
                  className="text-foreground-muted font-mono text-xs"
                >
                  {Math.round(progress * 100)}%
                </Typography>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>

      <Stage
        category="Sizes"
        subtitle="xs through xl ladder"
        title="Optical Size Ladder"
        description="Stroke geometry and glyph alignment stay crisp from compact button badges up to standalone modal feedback."
        specs={["16px", "20px", "28px", "36px", "48px"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Card className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-around gap-8 py-8">
            {SIZE_LADDER.map(({ token, size }) => (
              <div key={token} className="flex flex-col items-center gap-3">
                <div className="flex items-center gap-2">
                  <StatusSpinner status="loading" size={size} />
                  <StatusSpinner status="success" size={size} />
                </div>
                <Badge variant="surface" size="xs" className="font-mono">
                  {token} ({size}px)
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const scope = canvasElement.querySelector<HTMLElement>(
      '[data-flow="status-spinner-cycle"]',
    );
    await expect(scope).not.toBeNull();
    const region = within(scope as HTMLElement);
    const indicator = region.getByRole("status");
    await expect(indicator).toHaveAttribute("data-status", "loading");

    await userEvent.click(region.getByRole("button", { name: "success" }));
    await expect(indicator).toHaveAttribute("data-status", "success");

    await userEvent.click(region.getByRole("button", { name: "error" }));
    await expect(indicator).toHaveAttribute("data-status", "error");

    await userEvent.click(region.getByRole("button", { name: "warning" }));
    await expect(indicator).toHaveAttribute("data-status", "warning");

    await userEvent.click(region.getByRole("button", { name: "flipStamp" }));
    await expect(indicator).toHaveAttribute("data-variant", "flipStamp");
  },
});
