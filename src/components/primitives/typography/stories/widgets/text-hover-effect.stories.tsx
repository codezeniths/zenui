import { expect, fireEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import {
  TextHoverEffect,
  type TextHoverEffectPreset,
} from "../../widgets/text-hover-effect";
import type { TypographyFamily } from "../../typography.variants";

const WORD_OPTIONS = [
  { value: "CLOUD", label: "CLOUD" },
  { value: "EDGE", label: "EDGE" },
  { value: "MESH", label: "MESH" },
] as const;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

const DURATION_OPTIONS = [
  { value: "0", label: "Instant (0s)" },
  { value: "0.15", label: "Smooth (0.15s)" },
  { value: "0.4", label: "Trailing (0.4s)" },
] as const;

function TextHoverEffectWorkbench() {
  const [preset, setPreset] = useState<TextHoverEffectPreset>("primary");
  const [text, setText] = useState<"CLOUD" | "EDGE" | "MESH">("CLOUD");
  const [family, setFamily] = useState<TypographyFamily>("sans");
  const [durationChoice, setDurationChoice] = useState<"0" | "0.15" | "0.4">(
    "0.15",
  );
  const [round, setRound] = useState(0);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-6 sm:p-12"
      controls={
        <>
          <BackgroundEffectRoleSelect<TextHoverEffectPreset>
            label="Color role"
            value={preset}
            onValueChange={setPreset}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Word"
            value={text}
            options={WORD_OPTIONS}
            onValueChange={setText}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<TypographyFamily>
            label="Font"
            value={family}
            options={FAMILY_OPTIONS}
            onValueChange={setFamily}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Tracking"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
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
              Replay draw
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-4xl flex-col items-center gap-4">
        <div className="h-56 w-full sm:h-72">
          <TextHoverEffect
            key={`${text}-${family}-${round}`}
            text={text}
            preset={preset}
            family={family}
            duration={Number(durationChoice)}
          />
        </div>
        <Typography as="span" variant="fineprint" color="muted">
          Move your pointer across the outline lettering to illuminate the
          gradient mask
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "text-hover-effect"),
  component: TextHoverEffect,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Text Hover Effect",
  render: () => <TextHoverEffectWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const svg = canvasElement.querySelector("svg");
    await expect(svg).not.toBeNull();
    if (svg) {
      await fireEvent.mouseEnter(svg);
      await fireEvent.mouseMove(svg, { clientX: 200, clientY: 200 });
    }
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "CLOUD" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
