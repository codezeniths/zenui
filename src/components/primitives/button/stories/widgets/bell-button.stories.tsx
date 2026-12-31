import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { BellButton } from "../../widgets/bell-button";

type DisplayVariant = "default" | "compact" | "icon";

const VARIANT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "compact", label: "Compact" },
  { value: "icon", label: "Icon" },
] as const satisfies ReadonlyArray<{ value: DisplayVariant; label: string }>;

const COUNT_OPTIONS = [
  { value: "99", label: "99" },
  { value: "1284", label: "1,284" },
  { value: "12400", label: "12,400" },
] as const;

function BellButtonWorkbench() {
  const [displayVariant, setDisplayVariant] =
    useState<DisplayVariant>("default");
  const [countChoice, setCountChoice] = useState<"99" | "1284" | "12400">(
    "1284",
  );
  const [subscribed, setSubscribed] = useState(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectTabs<DisplayVariant>
            label="Variant"
            value={displayVariant}
            options={VARIANT_OPTIONS}
            onValueChange={setDisplayVariant}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Base count"
            value={countChoice}
            options={COUNT_OPTIONS}
            onValueChange={setCountChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="State">
            <BackgroundEffectToggle
              pressed={subscribed}
              onPressedChange={setSubscribed}
            >
              Subscribed
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <BellButton
          displayVariant={displayVariant}
          count={Number(countChoice)}
          subscribed={subscribed}
          onSubscribedChange={setSubscribed}
          label="Watch incident"
          subscribedLabel="Watching"
        />
        <Typography as="span" variant="fineprint" color="muted">
          Click to toggle subscription and trigger pendulum bell physics
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "bell-button"),
  component: BellButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Bell Button",
  render: () => <BellButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const bell = canvas.getByRole("button", { name: /Watch incident/i });
    await expect(bell).toHaveAttribute("aria-pressed", "false");
    await userEvent.click(bell);
    await waitFor(async () => {
      await expect(bell).toHaveAttribute("aria-pressed", "true");
    });
  },
});
