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
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  DIA_TEXT_REVEAL_NAV_PRESETS,
  DiaTextReveal,
  type DiaTextRevealPreset,
} from "../../effects/dia-text-reveal";
import type { TypographyFamily } from "../../typography.variants";

type NavPresetChoice = "role" | (typeof DIA_TEXT_REVEAL_NAV_PRESETS)[number];
type VariantChoice = "display" | "h1" | "h2" | "lead";
type ModeChoice = "single" | "cycle";

const NAV_OPTIONS = [
  { value: "role", label: "Single color role" },
  ...DIA_TEXT_REVEAL_NAV_PRESETS.map((preset) => ({
    value: preset,
    label: preset.charAt(0).toUpperCase() + preset.slice(1),
  })),
] as const satisfies ReadonlyArray<{ value: NavPresetChoice; label: string }>;

const DURATION_OPTIONS = [
  { value: "0.8", label: "Fast (0.8s)" },
  { value: "1.5", label: "Balanced (1.5s)" },
  { value: "2.5", label: "Slow (2.5s)" },
] as const;

const VARIANT_OPTIONS = [
  { value: "display", label: "Display" },
  { value: "h1", label: "H1" },
  { value: "h2", label: "H2" },
  { value: "lead", label: "Lead" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const FAMILY_OPTIONS = [
  { value: "sans", label: "Sans" },
  { value: "serif", label: "Serif" },
  { value: "mono", label: "Mono" },
] as const satisfies ReadonlyArray<{ value: TypographyFamily; label: string }>;

const MODE_OPTIONS = [
  { value: "single", label: "Single phrase" },
  { value: "cycle", label: "Cycling phrases" },
] as const satisfies ReadonlyArray<{ value: ModeChoice; label: string }>;

const CYCLING_PHRASES = [
  "Multi-AZ compute fleets",
  "Sub-millisecond edge cache",
  "Zero-trust secret rotation",
];

function DiaTextRevealWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [navPreset, setNavPreset] = useState<NavPresetChoice>("twilight");
  const [durationChoice, setDurationChoice] = useState<"0.8" | "1.5" | "2.5">(
    "1.5",
  );
  const [variant, setVariant] = useState<VariantChoice>("h1");
  const [family, setFamily] = useState<TypographyFamily>("sans");
  const [mode, setMode] = useState<ModeChoice>("single");
  const [repeat, setRepeat] = useState(false);
  const [fixedWidth, setFixedWidth] = useState(false);
  const [round, setRound] = useState(0);

  const preset: DiaTextRevealPreset = navPreset === "role" ? role : navPreset;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectSelect<NavPresetChoice>
              label="Palette"
              value={navPreset}
              options={NAV_OPTIONS}
              onValueChange={setNavPreset}
              triggerClassName="w-44"
            />
            {navPreset === "role" && (
              <>
                <BackgroundEffectDivider />
                <BackgroundEffectRoleSelect<ColorRole>
                  label="Color role"
                  value={role}
                  onValueChange={setRole}
                />
              </>
            )}
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Duration"
              value={durationChoice}
              options={DURATION_OPTIONS}
              onValueChange={setDurationChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ModeChoice>
              label="Copy"
              value={mode}
              options={MODE_OPTIONS}
              onValueChange={(next) => {
                setMode(next);
                if (next === "cycle") setRepeat(true);
                setRound((prev) => prev + 1);
              }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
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
              <BackgroundEffectToggle
                pressed={repeat}
                onPressedChange={setRepeat}
              >
                Repeat
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={fixedWidth}
                onPressedChange={setFixedWidth}
              >
                Fixed width
              </BackgroundEffectToggle>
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
        <DiaTextReveal
          key={`${mode}-${repeat}-${durationChoice}-${navPreset}-${role}-${variant}-${family}-${round}`}
          text={
            mode === "cycle"
              ? CYCLING_PHRASES
              : "Orchestrate every cluster smoothly"
          }
          preset={preset}
          duration={Number(durationChoice)}
          repeat={repeat}
          fixedWidth={fixedWidth}
          variant={variant}
          family={family}
          weight="bold"
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Effects", "dia-text-reveal"),
  component: DiaTextReveal,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Dia Text Reveal",
  render: () => <DiaTextRevealWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("Orchestrate every cluster smoothly"),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Replay" }));
    await waitFor(async () => {
      await expect(
        canvas.getByText("Orchestrate every cluster smoothly"),
      ).toBeVisible();
    });
  },
});
