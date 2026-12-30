import { Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { BlurProgressCount } from "../../effects/blur-progress-count";
import { PROGRESS_LOADER_COLOR_ROLES } from "../../_shared/tint-colors";
import { ProgressBar } from "../../progress-bar";
import type { ProgressLoaderTint } from "../../types";

const ALL_TINTS: readonly Exclude<ProgressLoaderTint, "default">[] = [
  ...PROGRESS_LOADER_COLOR_ROLES,
  "neutral",
];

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

function BlurCountRampShowcase() {
  const { isRunning, jumpTo, reset, toggle, value } = useSmoothRamp(58, 3600);

  return (
    <Card variant="elevated" className="mx-auto w-full max-w-4xl">
      <CardContent className="flex flex-col items-center gap-8 py-8">
        <div className="flex flex-wrap items-center justify-center gap-12">
          <div className="flex flex-col items-center gap-2">
            <BlurProgressCount
              value={value}
              className="text-5xl"
              unitClassName="text-xl"
            />
            <Typography variant="caption" color="muted">
              Optical blur (default)
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-2">
            <BlurProgressCount
              value={value}
              blur={false}
              tint="success"
              className="text-5xl"
              unitClassName="text-xl"
            />
            <Typography variant="caption" color="muted">
              Crisp static (blur=false)
            </Typography>
          </div>
          <div className="flex flex-col items-center gap-2">
            <BlurProgressCount
              value={value}
              unit=" MB"
              tint="info"
              formatValue={(v) => String(v * 4)}
              className="text-5xl"
              unitClassName="text-xl"
            />
            <Typography variant="caption" color="muted">
              Custom formatter &amp; unit
            </Typography>
          </div>
        </div>

        {/* Combined with both base ProgressBar variants */}
        <div className="border-line flex w-full max-w-2xl flex-col gap-5 border-t pt-6">
          <div className="flex flex-col gap-1.5">
            <Typography variant="caption" color="muted" family="mono">
              ProgressBar (linear · solid) + BlurProgressCount
            </Typography>
            <ProgressBar
              value={value}
              variant="linear"
              appearance="solid"
              tint="primary"
              showValue
              aria-label="Linear progress with blur counter"
              renderValue={(val) => (
                <BlurProgressCount
                  value={val}
                  className="shrink-0 font-mono text-xs font-medium"
                  unitClassName="text-xs"
                />
              )}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Typography variant="caption" color="muted" family="mono">
              ProgressBar (linear · tinted) + BlurProgressCount
            </Typography>
            <ProgressBar
              value={value}
              variant="linear"
              appearance="tinted"
              tint="info"
              showValue
              aria-label="Tinted linear progress with blur counter"
              renderValue={(val) => (
                <BlurProgressCount
                  value={val}
                  tint="info"
                  unit=" MB"
                  formatValue={(v) => String(v * 2)}
                  className="shrink-0 font-mono text-xs font-medium"
                  unitClassName="text-xs"
                />
              )}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <Typography variant="caption" color="muted" family="mono">
              ProgressBar (blocks · gradient) + BlurProgressCount
            </Typography>
            <ProgressBar
              value={value}
              variant="blocks"
              appearance="gradient"
              tint="teal"
              blockSpacing="tight"
              showValue
              aria-label="Blocks progress with blur counter"
              renderValue={(val) => (
                <BlurProgressCount
                  value={val}
                  tint="teal"
                  className="shrink-0 font-mono text-xs font-medium"
                  unitClassName="text-xs"
                />
              )}
            />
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
            aria-label="Reset progress"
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
  ...title("feedback", "progress-loader", "Effects", "blur-progress-count"),
  component: BlurProgressCount,
  tags: ["!autodocs"],
  args: {
    value: 64,
    unit: "%",
    blur: true,
    tint: "primary",
    inheritColor: false,
    decorative: false,
  },
  argTypes: {
    value: { control: { type: "range", min: 0, max: 100, step: 1 } },
    unit: { control: "text" },
    blur: { control: "boolean" },
    tint: { control: "select", options: [...ALL_TINTS, "default"] },
    inheritColor: { control: "boolean" },
    decorative: { control: "boolean" },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Blur Progress Count",
  render: (args) => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="BlurProgressCount"
        title="Interactive Playground"
        description="Tune target value, unit suffix, optical velocity blur, semantic color tint, and accessibility flags."
        specs={["motion/react spring", "velocity blur", "17 color roles"]}
        surface="ambient"
        align="center"
        height="medium"
      >
        <BlurProgressCount
          {...args}
          className="text-6xl"
          unitClassName="text-2xl"
        />
      </Stage>

      <Stage
        category="Combinations"
        subtitle="Standalone + Linear & Blocks bars"
        title="Optical Blur Readout With Both ProgressBar Variants"
        description="Jump between presets or animate to 100% to see BlurProgressCount standalone and driving the numeric readout inside both linear and segmented blocks ProgressBar variants."
        specs={["standalone", "linear", "blocks", "Animate 100%"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <BlurCountRampShowcase />
      </Stage>

      <Stage
        category="Palettes"
        subtitle="Full 17-role palette + neutral"
        title="All Semantic & Categorical Tints"
        description="Every palette role maps directly to its contrast-safe ink token on neutral surfaces in both light and dark modes."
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
                  <BlurProgressCount
                    value={36 + ((idx * 11) % 60)}
                    tint={tint}
                    blur={false}
                    className="text-3xl"
                    unitClassName="text-sm"
                  />
                  <Badge variant="tint" color={tint} size="xs">
                    {tint}
                  </Badge>
                  <Typography variant="fineprint" family="mono" color="muted">
                    text-{tint === "neutral" ? "foreground" : `${tint}-ink`}
                  </Typography>
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
