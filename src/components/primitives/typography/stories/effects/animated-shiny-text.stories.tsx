import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  AnimatedShinyText,
  type AnimatedShinyTextPreset,
} from "../../effects/animated-shiny-text";
import type { TypographyFamily } from "../../typography.variants";

type VariantChoice = "display" | "h2" | "lead" | "paragraph" | "caption";

const DURATION_OPTIONS = [
  { value: "3", label: "Fast (3s)" },
  { value: "6", label: "Balanced (6s)" },
  { value: "12", label: "Slow (12s)" },
] as const;

const VARIANT_OPTIONS = [
  { value: "display", label: "Display" },
  { value: "h2", label: "H2" },
  { value: "lead", label: "Lead" },
  { value: "paragraph", label: "Body" },
  { value: "caption", label: "Caption" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

function AnimatedShinyTextWorkbench() {
  const [preset, setPreset] = useState<AnimatedShinyTextPreset>("primary");
  const [durationChoice, setDurationChoice] = useState<"3" | "6" | "12">("6");
  const [variant, setVariant] = useState<VariantChoice>("h2");
  const [family, setFamily] = useState<TypographyFamily>("sans");

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<AnimatedShinyTextPreset>
            label="Color role"
            value={preset}
            onValueChange={setPreset}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Duration"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<VariantChoice>
            label="Scale"
            value={variant}
            options={VARIANT_OPTIONS}
            onValueChange={setVariant}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<TypographyFamily>
            label="Font"
            value={family}
            options={FAMILY_OPTIONS}
            onValueChange={setFamily}
          />
        </>
      }
    >
      <div className="max-w-2xl text-center">
        <AnimatedShinyText
          key={durationChoice}
          preset={preset}
          duration={Number(durationChoice)}
          variant={variant}
          family={family}
          weight="semibold"
        >
          Edge routing v3.2 is now live
        </AnimatedShinyText>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "animated-shiny-text"),
  component: AnimatedShinyText,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Animated Shiny Text",
  render: () => <AnimatedShinyTextWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("Edge routing v3.2 is now live"),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Mono" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Mono" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
