import { expect, userEvent, waitFor, within } from "storybook/test";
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
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import type {
  ButtonRadius,
  ButtonSize,
  ButtonVariant,
} from "../../button.variants";
import { InteractiveHoverButton } from "../../effects/interactive-hover-button";

const ROLE_TOKENS: Record<
  ColorRole,
  { dotColor: string; hoverColor: string; hoverTextColor: string }
> = {
  primary: {
    dotColor: "var(--primary)",
    hoverColor: "var(--primary)",
    hoverTextColor: "var(--primary-foreground)",
  },
  secondary: {
    dotColor: "var(--secondary-ink)",
    hoverColor: "var(--secondary-ink)",
    hoverTextColor: "var(--secondary-foreground)",
  },
  success: {
    dotColor: "var(--success)",
    hoverColor: "var(--success)",
    hoverTextColor: "var(--success-foreground)",
  },
  warning: {
    dotColor: "var(--warning)",
    hoverColor: "var(--warning)",
    hoverTextColor: "var(--warning-foreground)",
  },
  info: {
    dotColor: "var(--info)",
    hoverColor: "var(--info)",
    hoverTextColor: "var(--info-foreground)",
  },
  destructive: {
    dotColor: "var(--destructive)",
    hoverColor: "var(--destructive)",
    hoverTextColor: "var(--destructive-foreground)",
  },
  rose: {
    dotColor: "var(--rose)",
    hoverColor: "var(--rose)",
    hoverTextColor: "var(--rose-foreground)",
  },
  orange: {
    dotColor: "var(--orange)",
    hoverColor: "var(--orange)",
    hoverTextColor: "var(--orange-foreground)",
  },
  amber: {
    dotColor: "var(--amber)",
    hoverColor: "var(--amber)",
    hoverTextColor: "var(--amber-foreground)",
  },
  gold: {
    dotColor: "var(--gold)",
    hoverColor: "var(--gold)",
    hoverTextColor: "var(--gold-foreground)",
  },
  olive: {
    dotColor: "var(--olive)",
    hoverColor: "var(--olive)",
    hoverTextColor: "var(--olive-foreground)",
  },
  emerald: {
    dotColor: "var(--emerald)",
    hoverColor: "var(--emerald)",
    hoverTextColor: "var(--emerald-foreground)",
  },
  teal: {
    dotColor: "var(--teal)",
    hoverColor: "var(--teal)",
    hoverTextColor: "var(--teal-foreground)",
  },
  cyan: {
    dotColor: "var(--cyan)",
    hoverColor: "var(--cyan)",
    hoverTextColor: "var(--cyan-foreground)",
  },
  indigo: {
    dotColor: "var(--indigo)",
    hoverColor: "var(--indigo)",
    hoverTextColor: "var(--indigo-foreground)",
  },
  violet: {
    dotColor: "var(--violet)",
    hoverColor: "var(--violet)",
    hoverTextColor: "var(--violet-foreground)",
  },
  fuchsia: {
    dotColor: "var(--fuchsia)",
    hoverColor: "var(--fuchsia)",
    hoverTextColor: "var(--fuchsia-foreground)",
  },
};

type VariantChoice = "subtle" | "outline" | "primary";

const VARIANT_OPTIONS = [
  { value: "subtle", label: "Subtle" },
  { value: "outline", label: "Outline" },
  { value: "primary", label: "Solid" },
] as const satisfies ReadonlyArray<{ value: VariantChoice; label: string }>;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

const RADIUS_OPTIONS = [
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "xl", label: "XL" },
  { value: "full", label: "Pill" },
] as const satisfies ReadonlyArray<{ value: ButtonRadius; label: string }>;

function InteractiveHoverButtonWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [variant, setVariant] = useState<VariantChoice>("subtle");
  const [size, setSize] = useState<ButtonSize>("md");
  const [radius, setRadius] = useState<ButtonRadius>("full");
  const [isLoading, setIsLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);

  const tokens = ROLE_TOKENS[role];
  const resolvedVariant: ButtonVariant = variant;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<ColorRole>
              label="Color role"
              value={role}
              onValueChange={setRole}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<VariantChoice>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={setVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<ButtonSize>
              label="Size"
              value={size}
              options={SIZE_OPTIONS}
              onValueChange={setSize}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<ButtonRadius>
              label="Radius"
              value={radius}
              options={RADIUS_OPTIONS}
              onValueChange={setRadius}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="States">
              <BackgroundEffectToggle
                pressed={isLoading}
                onPressedChange={setIsLoading}
              >
                Loading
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
      <div className="flex flex-col items-center gap-4">
        <InteractiveHoverButton
          variant={resolvedVariant}
          size={size}
          radius={radius}
          dotColor={tokens.dotColor}
          hoverColor={tokens.hoverColor}
          hoverTextColor={tokens.hoverTextColor}
          isLoading={isLoading}
          disabled={disabled}
        >
          Scale fleet
        </InteractiveHoverButton>
        <Typography as="span" variant="fineprint" color="muted">
          Hover or focus to expand the dot flood and slide in the arrow label
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Effects", "interactive-hover-button"),
  component: InteractiveHoverButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Interactive Hover Button",
  render: () => <InteractiveHoverButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole("button", { name: "Scale fleet" }),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Outline" }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("tab", { name: "Outline" }),
      ).toHaveAttribute("aria-selected", "true");
    });
  },
});
