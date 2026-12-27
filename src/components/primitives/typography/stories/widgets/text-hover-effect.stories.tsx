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

import {
  TEXT_HOVER_EFFECT_PRESETS,
  TextHoverEffect,
  type TextHoverEffectPreset,
} from "../../widgets/text-hover-effect";

function InteractiveHoverStage() {
  const [preset, setPreset] = useState<TextHoverEffectPreset>("primary");

  return (
    <div className="flex w-full flex-col items-center gap-5">
      <div className="border-line bg-card flex h-56 w-full max-w-3xl items-center justify-center rounded-2xl border px-6">
        <TextHoverEffect text="CRAFT" preset={preset} />
      </div>
      <div className="flex max-w-3xl flex-wrap items-center justify-center gap-1.5">
        {TEXT_HOVER_EFFECT_PRESETS.map((item) => (
          <Button
            key={item}
            size="xs"
            variant={preset === item ? "primary" : "outline"}
            onClick={() => setPreset(item)}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "text-hover-effect"),
  component: TextHoverEffect,
  tags: ["autodocs"],
  args: {
    text: "ZEN",
    preset: "primary",
    strokeColor: "var(--control)",
    duration: 0,
    family: "sans",
  },
  argTypes: {
    text: { control: "text" },
    preset: { control: "select", options: TEXT_HOVER_EFFECT_PRESETS },
    strokeColor: { control: "text" },
    duration: { control: { type: "number", min: 0, max: 1, step: 0.05 } },
    family: { control: "inline-radio", options: ["sans", "serif", "mono"] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Widgets"
      subtitle="TextHoverEffect"
      title="Interactive Playground"
      description="Move your pointer across the SVG lettering to illuminate the radial gradient mask."
      specs={["SVG mask", "17 presets", "sr-only text"]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <div className="border-line bg-card flex h-56 w-full max-w-3xl items-center justify-center rounded-2xl border px-6">
        <TextHoverEffect {...args} />
      </div>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Interactive"
        subtitle="17 role switcher"
        title="Cursor-Tracking Radial Gradient"
        description="Hover across the letterforms to sweep the spotlight reveal mask across any of the 17 palette presets."
        specs={["17 presets", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <InteractiveHoverStage />
      </Stage>

      <Stage
        category="Stroke & Font"
        subtitle="Outline color & font families"
        title="Stroke Token & Family Variants"
        description="Pair sans, serif, or mono display stacks with semantic outline stroke tokens."
        specs={["sans / serif / mono", "strokeColor"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto w-full max-w-5xl">
          <Matrix columns={3}>
            {(
              [
                {
                  family: "sans",
                  label: "Sans + Primary",
                  stroke: "var(--primary)",
                  preset: "primary",
                },
                {
                  family: "serif",
                  label: "Serif + Emerald",
                  stroke: "var(--emerald)",
                  preset: "emerald",
                },
                {
                  family: "mono",
                  label: "Mono + Violet",
                  stroke: "var(--violet)",
                  preset: "violet",
                },
              ] as const
            ).map((item) => (
              <Card key={item.family} className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{item.label}</CardTitle>
                    <Badge variant="subtle" color={item.preset} size="xs">
                      {item.family}
                    </Badge>
                  </div>
                  <CardDescription>Hover to reveal gradient.</CardDescription>
                </CardHeader>
                <CardContent className="h-32 py-2">
                  <TextHoverEffect
                    text="TYPE"
                    family={item.family}
                    strokeColor={item.stroke}
                    preset={item.preset}
                  />
                </CardContent>
              </Card>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
