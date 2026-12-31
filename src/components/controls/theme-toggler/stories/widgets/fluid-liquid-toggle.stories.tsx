import { Droplets, Moon, Sun } from "lucide-react";
import { expect, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectRoleSelect,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  FluidLiquidToggle,
  type FluidLiquidToggleAccent,
  type FluidLiquidToggleSize,
  type FluidLiquidToggleVariant,
  useFluidThemeTransition,
} from "../../widgets/fluid-theme-toggle";

const VARIANT_OPTIONS = [
  { value: "monochrome", label: "Monochrome" },
  { value: "chromatic", label: "Chromatic" },
] as const satisfies ReadonlyArray<{
  value: FluidLiquidToggleVariant;
  label: string;
}>;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{
  value: FluidLiquidToggleSize;
  label: string;
}>;

const DURATION_OPTIONS = [
  { value: "350", label: "Fast (350ms)" },
  { value: "750", label: "Balanced (750ms)" },
  { value: "1200", label: "Slow (1200ms)" },
] as const;

function FluidLiquidToggleWorkbench() {
  const { isDark, themeKey } = useFluidThemeTransition();
  const [variant, setVariant] = useState<FluidLiquidToggleVariant>("chromatic");
  const [size, setSize] = useState<FluidLiquidToggleSize>("lg");
  const [accent, setAccent] = useState<FluidLiquidToggleAccent>("primary");
  const [durationChoice, setDurationChoice] = useState<"350" | "750" | "1200">(
    "750",
  );
  const [viewTransition, setViewTransition] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>("Ready");

  const resolvedMode = isDark ? "dark" : "light";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<FluidLiquidToggleVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<FluidLiquidToggleSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
            {variant === "chromatic" && (
              <>
                <BackgroundEffectDivider />
                <BackgroundEffectRoleSelect<FluidLiquidToggleAccent>
                  label="Color role"
                  value={accent}
                  onValueChange={setAccent}
                />
              </>
            )}
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Wave duration"
              value={durationChoice}
              options={DURATION_OPTIONS}
              onValueChange={setDurationChoice}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Options">
              <BackgroundEffectToggle
                pressed={viewTransition}
                onPressedChange={setViewTransition}
              >
                View transition
              </BackgroundEffectToggle>
              <BackgroundEffectToggle
                pressed={disabled}
                onPressedChange={setDisabled}
              >
                Disabled
              </BackgroundEffectToggle>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="flex w-full max-w-lg flex-col items-center gap-6">
        <div className="border-line bg-card flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-primary-subtle border-primary-muted text-primary-ink flex size-8 items-center justify-center rounded-lg border">
              <Droplets aria-hidden="true" className="size-4" />
            </div>
            <div className="flex flex-col">
              <Typography
                as="span"
                variant="caption"
                weight="semibold"
                className="text-card-foreground"
              >
                SVG Fluid Relief
              </Typography>
              <Typography as="span" variant="fineprint" color="muted">
                {variant === "chromatic"
                  ? `Chromatic · ${accent} · ${themeKey}`
                  : `Monochrome ink & pearl · ${themeKey}`}
              </Typography>
            </div>
          </div>
          <Badge variant="tint" color={isDark ? "indigo" : "amber"} size="xs">
            {isDark ? (
              <Moon aria-hidden="true" className="size-3" />
            ) : (
              <Sun aria-hidden="true" className="size-3" />
            )}
            {resolvedMode}
          </Badge>
        </div>

        <div className="flex min-h-36 items-center justify-center">
          <FluidLiquidToggle
            variant={variant}
            size={size}
            accent={accent}
            viewTransition={viewTransition}
            transitionDuration={Number(durationChoice)}
            disabled={disabled}
            onThemeToggle={(nextDark) =>
              setLastEvent(`Poured ${nextDark ? "dark" : "light"} mode`)
            }
          />
        </div>

        <div className="flex flex-col items-center gap-1 text-center">
          <Typography as="span" variant="caption" family="mono" color="muted">
            {lastEvent}
          </Typography>
          <Typography as="span" variant="fineprint" color="muted">
            Clicking toggles the live Storybook theme and stays synced with the
            toolbar palette and mode. Chromatic mode supports all 17 color roles
            across both light and dark modes.
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Widgets", "fluid-liquid-toggle"),
  component: FluidLiquidToggle,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Fluid Liquid Toggle",
  render: () => <FluidLiquidToggleWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("switch", { name: "Toggle theme" }),
    ).toBeVisible();
  },
});
