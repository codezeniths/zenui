import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  TextAnimate,
  type TextAnimateType,
  type TextAnimateVariant,
} from "../../effects/text-animate";
import type { TypographyFamily } from "../../typography.variants";

type TextColorChoice = "heading" | ColorRole;
type VariantChoice = "display" | "h1" | "h3" | "lead" | "paragraph";

const ANIMATION_OPTIONS = [
  { value: "fadeIn", label: "Fade In" },
  { value: "blurIn", label: "Blur In" },
  { value: "blurInUp", label: "Blur In Up" },
  { value: "blurInDown", label: "Blur In Down" },
  { value: "slideUp", label: "Slide Up" },
  { value: "slideDown", label: "Slide Down" },
  { value: "slideLeft", label: "Slide Left" },
  { value: "slideRight", label: "Slide Right" },
  { value: "scaleUp", label: "Scale Up" },
  { value: "scaleDown", label: "Scale Down" },
] as const satisfies ReadonlyArray<{
  value: TextAnimateVariant;
  label: string;
}>;

const BY_OPTIONS = [
  { value: "text", label: "Text" },
  { value: "word", label: "Word" },
  { value: "character", label: "Character" },
  { value: "line", label: "Line" },
] as const satisfies ReadonlyArray<{ value: TextAnimateType; label: string }>;

const DURATION_OPTIONS = [
  { value: "0.15", label: "Fast (0.15s)" },
  { value: "0.3", label: "Balanced (0.3s)" },
  { value: "0.8", label: "Slow (0.8s)" },
] as const;

const VARIANT_OPTIONS = [
  { value: "display", label: "Display" },
  { value: "h1", label: "H1" },
  { value: "h3", label: "H3" },
  { value: "lead", label: "Lead" },
  { value: "paragraph", label: "Body" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

function TextAnimateWorkbench() {
  const [animation, setAnimation] = useState<TextAnimateVariant>("blurInUp");
  const [by, setBy] = useState<TextAnimateType>("word");
  const [durationChoice, setDurationChoice] = useState<"0.15" | "0.3" | "0.8">(
    "0.3",
  );
  const [color, setColor] = useState<TextColorChoice>("heading");
  const [variant, setVariant] = useState<VariantChoice>("h1");
  const [family, setFamily] = useState<TypographyFamily>("sans");
  const [round, setRound] = useState(0);

  const sampleText =
    by === "line"
      ? "Deploy with confidence\nScale across regions\nRecover in milliseconds"
      : "Predictable rollouts built for high-availability teams";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectSelect<TextAnimateVariant>
              label="Animation"
              value={animation}
              options={ANIMATION_OPTIONS}
              onValueChange={(next) => {
                setAnimation(next);
                setRound((prev) => prev + 1);
              }}
              triggerClassName="w-40"
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<TextAnimateType>
              label="Segment by"
              value={by}
              options={BY_OPTIONS}
              onValueChange={(next) => {
                setBy(next);
                setRound((prev) => prev + 1);
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Stagger"
              value={durationChoice}
              options={DURATION_OPTIONS}
              onValueChange={(next) => {
                setDurationChoice(next);
                setRound((prev) => prev + 1);
              }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<TextColorChoice>
              label="Color role"
              value={color}
              neutrals={["heading"]}
              onValueChange={setColor}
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
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={() => setRound((prev) => prev + 1)}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Replay
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="max-w-3xl text-center">
        <TextAnimate
          key={`${animation}-${by}-${round}`}
          animation={animation}
          by={by}
          duration={Number(durationChoice)}
          color={color}
          variant={variant}
          family={family}
          weight="semibold"
        >
          {sampleText}
        </TextAnimate>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "text-animate"),
  component: TextAnimate,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Text Animate",
  render: () => <TextAnimateWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("tab", { name: "Character" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Character" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
