import { expect, userEvent, waitFor, within } from "storybook/test";
import { Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CIRCULAR_PROGRESS_COLOR_ROLES,
  CircularProgressLoader,
  type CircularProgressLoaderSize,
  type CircularProgressLoaderTint,
  type CircularProgressLoaderVariant,
} from "../../widgets/circular-progress-loader";

const ALL_TINTS: readonly Exclude<CircularProgressLoaderTint, "default">[] = [
  ...CIRCULAR_PROGRESS_COLOR_ROLES,
  "neutral",
];

const CIRCULAR_VARIANTS: readonly CircularProgressLoaderVariant[] = [
  "default",
  "glass",
  "glow",
];

const SIZES: readonly CircularProgressLoaderSize[] = ["sm", "md", "lg", "xl"];

function useSmoothRamp(initialValue = 58, durationMs = 3600) {
  const [value, setValue] = useState(initialValue);
  const [rampStart, setRampStart] = useState(initialValue);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;
    let raf = 0;
    const startTime = performance.now();
    const remainingFraction = (100 - rampStart) / 100;
    const totalMs = Math.max(400, durationMs * remainingFraction);

    const frame = (now: number) => {
      const t = Math.min(1, (now - startTime) / totalMs);
      const eased = -(Math.cos(Math.PI * t) - 1) / 2;
      setValue(Math.round(rampStart + (100 - rampStart) * eased));
      if (t < 1) {
        raf = requestAnimationFrame(frame);
      } else {
        setIsRunning(false);
      }
    };

    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [durationMs, isRunning, rampStart]);

  const toggle = () => {
    if (isRunning) {
      setIsRunning(false);
      return;
    }
    const nextStart = value >= 100 ? 0 : value;
    setValue(nextStart);
    setRampStart(nextStart);
    setIsRunning(true);
  };

  const reset = () => {
    setIsRunning(false);
    setValue(0);
  };

  const jumpTo = (target: number) => {
    setIsRunning(false);
    setValue(target);
  };

  return { isRunning, jumpTo, reset, toggle, value };
}

function CircularRampShowcase() {
  const { isRunning, jumpTo, reset, toggle, value } = useSmoothRamp(58, 3600);
  const [variant, setVariant] =
    useState<CircularProgressLoaderVariant>("default");

  return (
    <Card variant="elevated" className="mx-auto w-full max-w-4xl">
      <CardContent className="flex flex-col items-center gap-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-10">
          <div className="flex flex-col items-center gap-2">
            <CircularProgressLoader
              value={value}
              size="lg"
              tint={value >= 100 ? "emerald" : "primary"}
              variant={variant}
              label="Active ring"
            />
            <Typography variant="caption" color="muted">
              Interactive ({variant})
            </Typography>
          </div>

          <div className="flex flex-col items-center gap-2">
            <CircularProgressLoader
              value={value}
              size="lg"
              tint="secondary"
              variant="glass"
              label="Syncing"
            />
            <Typography variant="caption" color="muted">
              Glass core
            </Typography>
          </div>

          <div className="flex flex-col items-center gap-2">
            <CircularProgressLoader
              value={value}
              size="lg"
              tint="emerald"
              variant="glow"
              label={value >= 100 ? "Verified" : "Building"}
            />
            <Typography variant="caption" color="muted">
              Ambient glow
            </Typography>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" variant="primary" size="sm" onClick={toggle}>
            <Play aria-hidden="true" className="size-3.5" />
            <Typography as="span">
              {isRunning ? "Pause" : "Animate 100%"}
            </Typography>
          </Button>
          {[20, 58, 86].map((preset) => (
            <Button
              key={preset}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => jumpTo(preset)}
            >
              {preset}%
            </Button>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            aria-label="Reset circular progress"
            onClick={reset}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            <Typography as="span">Reset</Typography>
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {CIRCULAR_VARIANTS.map((item) => (
            <Button
              key={item}
              type="button"
              size="xs"
              variant={variant === item ? "secondary" : "ghost"}
              onClick={() => setVariant(item)}
            >
              {item}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title(
    "feedback",
    "progress-loader",
    "Widgets",
    "circular-progress-loader",
  ),
  component: CircularProgressLoader,
  tags: ["autodocs"],
  args: {
    value: 64,
    size: "lg",
    tint: "primary",
    variant: "default",
    showValue: true,
    showTipGlow: true,
    indeterminate: false,
    unit: "%",
    label: "Uploading",
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    size: { control: "inline-radio", options: [...SIZES] },
    tint: { control: "select", options: [...ALL_TINTS, "default"] },
    variant: { control: "inline-radio", options: [...CIRCULAR_VARIANTS] },
    showValue: { control: "boolean" },
    showTipGlow: { control: "boolean" },
    indeterminate: { control: "boolean" },
    unit: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="CircularProgressLoader"
      title="Interactive Playground"
      description="Tune progress value, ring treatment, scale preset, semantic tint, leading tip glow, and indeterminate sweep."
      specs={["default | glass | glow", "sm | md | lg | xl", "indeterminate"]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <CircularProgressLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Motion"
        subtitle="Interactive smooth ramp"
        title="Default, Glass & Glow Variants"
        description="Jump between 20%, 58%, and 86%, switch ring treatment, or animate smoothly to 100% with the spring-coupled blur counter."
        specs={["default | glass | glow", "20% | 58% | 86%", "Animate 100%"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <CircularRampShowcase />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Full 17-role palette + indeterminate"
        title="All Semantic & Categorical Tints"
        description="Every semantic and categorical palette role plus neutral and an indeterminate spinning sweep state."
        specs={["17 color roles", "neutral", "indeterminate"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {ALL_TINTS.map((tint, idx) => (
              <Card key={tint} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <CircularProgressLoader
                    value={40 + ((idx * 13) % 55)}
                    size="sm"
                    tint={tint}
                    label={`${tint} ring`}
                  />
                  <Badge variant="tint" color={tint} size="xs">
                    {tint}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    var(--{tint === "neutral" ? "foreground-muted" : tint})
                  </Typography>
                </CardContent>
              </Card>
            ))}
            <Card variant="default" className="h-full">
              <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                <CircularProgressLoader
                  indeterminate
                  size="sm"
                  tint="primary"
                  label="Waiting"
                />
                <Badge variant="surface" size="xs">
                  indeterminate
                </Badge>
                <Typography variant="fineprint" family="mono" color="muted">
                  indeterminate=true
                </Typography>
              </CardContent>
            </Card>
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Dimensional ladder"
        title="Sizes (sm – xl)"
        description="Fluid scale hierarchy from compact indicators (sm) to hero telemetry rings (xl)."
        specs={["sm | md | lg | xl"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card variant="default" className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-center gap-8 py-8">
            <CircularProgressLoader
              value={48}
              size="sm"
              tint="amber"
              label="sm"
            />
            <CircularProgressLoader
              value={64}
              size="md"
              tint="teal"
              label="md"
            />
            <CircularProgressLoader
              value={78}
              size="lg"
              tint="violet"
              variant="glow"
              label="lg"
            />
            <CircularProgressLoader
              value={90}
              size="xl"
              tint="rose"
              variant="glass"
              label="xl"
            />
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bar = canvas.getByRole("progressbar", { name: "Active ring" });
    await expect(bar).toHaveAttribute("aria-valuenow", "58");

    await userEvent.click(canvas.getByRole("button", { name: "86%" }));
    await waitFor(async () => {
      await expect(bar).toHaveAttribute("aria-valuenow", "86");
    });

    await userEvent.click(canvas.getByRole("button", { name: "glow" }));
    await waitFor(async () => {
      await expect(bar).toHaveAttribute("data-variant", "glow");
    });
  },
});
