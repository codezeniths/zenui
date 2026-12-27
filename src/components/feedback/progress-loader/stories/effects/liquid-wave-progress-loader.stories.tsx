import { CloudUpload, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  LiquidWaveProgressLoader,
  type ProgressLoaderEffectSize,
} from "../../effects/liquid-wave-progress-loader";
import {
  PROGRESS_LOADER_COLOR_ROLES,
  type ProgressLoaderEffectTint,
} from "../../effects/_shared/tint-colors";

const ALL_TINTS: readonly Exclude<ProgressLoaderEffectTint, "default">[] = [
  ...PROGRESS_LOADER_COLOR_ROLES,
  "neutral",
];

const SIZES: readonly ProgressLoaderEffectSize[] = ["sm", "md", "lg", "xl"];

function useSmoothRamp(initialValue = 58, durationMs = 5200) {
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
      const next = Math.round(rampStart + (100 - rampStart) * eased);
      setValue(next);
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

function LiquidWaveRampShowcase() {
  const { isRunning, jumpTo, reset, toggle, value } = useSmoothRamp(58, 5200);

  return (
    <Card variant="elevated" className="mx-auto w-full max-w-4xl">
      <CardContent className="flex flex-col items-center gap-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-10">
          <div className="flex flex-col items-center gap-2">
            <LiquidWaveProgressLoader
              value={value}
              size="lg"
              tint="primary"
              variant="liquid-glass"
              shape="circle"
              label="Model Sync"
            />
            <Typography variant="caption" color="muted">
              Liquid glass circle
            </Typography>
          </div>

          <div className="flex flex-col items-center gap-2">
            <LiquidWaveProgressLoader
              value={value}
              size="lg"
              tint="secondary"
              variant="liquid-glass"
              shape="rounded"
              label="Storage"
            />
            <Typography variant="caption" color="muted">
              Liquid glass rounded
            </Typography>
          </div>

          <div className="flex flex-col items-center gap-2">
            <LiquidWaveProgressLoader
              value={value}
              size="lg"
              tint="emerald"
              variant="default"
              shape="circle"
              label={value >= 100 ? "Complete" : "Hydrating"}
            />
            <Typography variant="caption" color="muted">
              Default crisp vector
            </Typography>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <Button type="button" variant="primary" size="sm" onClick={toggle}>
            <CloudUpload aria-hidden="true" className="size-3.5" />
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
            aria-label="Reset liquid wave progress"
            onClick={reset}
          >
            <RotateCcw aria-hidden="true" className="size-3.5" />
            <Typography as="span">Reset</Typography>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const meta = preview.meta({
  ...title(
    "feedback",
    "progress-loader",
    "Effects",
    "liquid-wave-progress-loader",
  ),
  component: LiquidWaveProgressLoader,
  tags: ["autodocs"],
  args: {
    value: 58,
    size: "lg",
    tint: "primary",
    variant: "liquid-glass",
    shape: "circle",
    showValue: true,
    showBubbles: true,
    unit: "%",
    label: "Hydrating",
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    size: { control: "inline-radio", options: [...SIZES] },
    tint: { control: "select", options: [...ALL_TINTS, "default"] },
    variant: { control: "inline-radio", options: ["liquid-glass", "default"] },
    shape: { control: "inline-radio", options: ["circle", "rounded"] },
    showValue: { control: "boolean" },
    showBubbles: { control: "boolean" },
    unit: { control: "text" },
    label: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="LiquidWaveProgressLoader"
      title="Interactive Playground"
      description="Tune fill level, vessel geometry, frosted dome treatment, size, semantic tint, and rising bubbles."
      specs={[
        "dual Bezier waves",
        "circle | rounded",
        "liquid-glass | default",
      ]}
      surface="ambient"
      align="center"
      height="medium"
    >
      <LiquidWaveProgressLoader {...args} />
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Motion"
        subtitle="Interactive smooth ramp"
        title="Circle vs Rounded & Liquid Glass vs Default"
        description="Jump to 20%, 58%, or 86%, or run a smooth continuous ramp to 100% to observe dual out-of-phase Bezier waves, rising bubbles, and wave-clipped adaptive text."
        specs={["circle | rounded", "liquid-glass | default", "Animate 100%"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <LiquidWaveRampShowcase />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Full 17-role palette + neutral"
        title="All Semantic & Categorical Tints"
        description="Every tint pairs its semantic wave fill with its contrast-safe submerged foreground ink across both light and dark modes."
        specs={["17 color roles", "neutral"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-6xl">
          <Matrix columns={4}>
            {ALL_TINTS.map((tint, idx) => (
              <Card key={tint} variant="default" className="h-full">
                <CardContent className="flex flex-col items-center gap-3 py-5 text-center">
                  <LiquidWaveProgressLoader
                    value={38 + ((idx * 13) % 52)}
                    size="sm"
                    tint={tint}
                    label={tint}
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
          </Matrix>
        </div>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Dimensional ladder"
        title="Sizes (sm – xl)"
        description="Consistent vessel proportions, stroke weight, and readout typography from compact indicators (sm) to hero telemetry vessels (xl)."
        specs={["sm | md | lg | xl"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <Card variant="default" className="mx-auto w-full max-w-4xl">
          <CardContent className="flex flex-wrap items-end justify-center gap-8 py-8">
            <LiquidWaveProgressLoader
              value={42}
              size="sm"
              tint="cyan"
              label="sm"
            />
            <LiquidWaveProgressLoader
              value={58}
              size="md"
              tint="amber"
              shape="rounded"
              label="md"
            />
            <LiquidWaveProgressLoader
              value={74}
              size="lg"
              tint="violet"
              variant="default"
              label="lg"
            />
            <LiquidWaveProgressLoader
              value={100}
              size="xl"
              tint="emerald"
              label="xl"
            />
          </CardContent>
        </Card>
      </Stage>
    </div>
  ),
});
