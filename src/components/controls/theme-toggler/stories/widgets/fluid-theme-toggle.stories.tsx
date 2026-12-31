import { expect, within } from "storybook/test";
import { Moon, Radio, Sun } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  FluidThemeToggle,
  type FluidThemeToggleSize,
  useFluidThemeTransition,
} from "../../widgets/fluid-theme-toggle";

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{
  value: FluidThemeToggleSize;
  label: string;
}>;

const SIZE_HINT: Record<FluidThemeToggleSize, string> = {
  xs: "6px em · compact bar",
  sm: "8px em · toolbar",
  md: "12px em · default",
  lg: "18px em · feature",
  xl: "27px em · hero",
};

function FluidThemeToggleWorkbench() {
  const { isDark, themeKey } = useFluidThemeTransition();
  const [size, setSize] = useState<FluidThemeToggleSize>("lg");
  const [disabled, setDisabled] = useState(false);
  const [lastEvent, setLastEvent] = useState<string>("Ready");

  const resolvedMode = isDark ? "dark" : "light";

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectTabs<FluidThemeToggleSize>
            label="Size"
            value={size}
            options={SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="State">
            <BackgroundEffectToggle
              pressed={disabled}
              onPressedChange={setDisabled}
            >
              Disabled
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-lg flex-col items-center gap-6">
        <div className="border-line bg-card flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-primary-subtle border-primary-muted text-primary-ink flex size-8 items-center justify-center rounded-lg border">
              <Radio aria-hidden="true" className="size-4" />
            </div>
            <div className="flex flex-col">
              <Typography
                as="span"
                variant="caption"
                weight="semibold"
                className="text-card-foreground"
              >
                Cloud Console
              </Typography>
              <Typography as="span" variant="fineprint" color="muted">
                {SIZE_HINT[size]} · {themeKey}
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
          <FluidThemeToggle
            size={size}
            disabled={disabled}
            onThemeToggle={(nextDark) =>
              setLastEvent(`Switched to ${nextDark ? "dark" : "light"} mode`)
            }
          />
        </div>

        <div className="flex flex-col items-center gap-1 text-center">
          <Typography as="span" variant="caption" family="mono" color="muted">
            {lastEvent}
          </Typography>
          <Typography as="span" variant="fineprint" color="muted">
            Hover near the switch to draw SDF fluid tendrils. Clicking toggles
            the live Storybook theme.
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("controls", "theme-toggler", "Widgets", "fluid-theme-toggle"),
  component: FluidThemeToggle,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Fluid Theme Toggle",
  render: () => <FluidThemeToggleWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("switch", { name: "Toggle theme" }),
    ).toBeVisible();
  },
});
