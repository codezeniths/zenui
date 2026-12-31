import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { TearButton } from "../../widgets/tear-button";

type CopyPreset = "promo" | "invite" | "event";

const COPY_OPTIONS = [
  { value: "promo", label: "Promo pass" },
  { value: "invite", label: "API invite" },
  { value: "event", label: "Event ticket" },
] as const satisfies ReadonlyArray<{ value: CopyPreset; label: string }>;

const BODY_WIDTH_OPTIONS = [
  { value: "200", label: "200px" },
  { value: "240", label: "240px" },
  { value: "290", label: "290px" },
] as const;

const STUB_WIDTH_OPTIONS = [
  { value: "60", label: "60px" },
  { value: "72", label: "72px" },
  { value: "88", label: "88px" },
] as const;

const COPY_PRESETS: Record<
  CopyPreset,
  { label: string; stubLabel: string; couponCode: string }
> = {
  promo: {
    label: "CLOUD CREDITS • 20% OFF",
    stubLabel: "TEAR",
    couponCode: "SAVE20-DEMO",
  },
  invite: {
    label: "BETA CLUSTER ACCESS",
    stubLabel: "OPEN",
    couponCode: "GPU-4092-XK",
  },
  event: {
    label: "SUMMIT 2026 • VIP",
    stubLabel: "PULL",
    couponCode: "KEY-8814-Q2",
  },
};

function TearButtonWorkbench() {
  const [presetKey, setPresetKey] = useState<CopyPreset>("promo");
  const [bodyWidthChoice, setBodyWidthChoice] = useState<"200" | "240" | "290">(
    "240",
  );
  const [stubWidthChoice, setStubWidthChoice] = useState<"60" | "72" | "88">(
    "72",
  );
  const [torn, setTorn] = useState(false);
  const [round, setRound] = useState(0);

  const preset = COPY_PRESETS[presetKey];

  const handleReset = () => {
    setTorn(false);
    setRound((prev) => prev + 1);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectTabs<CopyPreset>
            label="Ticket"
            value={presetKey}
            options={COPY_OPTIONS}
            onValueChange={(next) => {
              setPresetKey(next);
              handleReset();
            }}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Body width"
            value={bodyWidthChoice}
            options={BODY_WIDTH_OPTIONS}
            onValueChange={setBodyWidthChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Stub width"
            value={stubWidthChoice}
            options={STUB_WIDTH_OPTIONS}
            onValueChange={setStubWidthChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Session">
            <Badge
              variant="tint"
              color={torn ? "success" : "neutral"}
              size="xs"
            >
              {torn ? "torn" : "intact"}
            </Badge>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={handleReset}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset ticket
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex flex-col items-center gap-6">
        <TearButton
          key={`${presetKey}-${round}`}
          label={preset.label}
          stubLabel={preset.stubLabel}
          couponCode={preset.couponCode}
          bodyWidth={Number(bodyWidthChoice)}
          stubWidth={Number(stubWidthChoice)}
          onTear={() => setTorn(true)}
        />
        <Typography as="span" variant="fineprint" color="muted">
          Drag the stub downward or focus it and press Enter/Space to tear
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "tear-button"),
  component: TearButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Tear Button",
  render: () => <TearButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const stub = canvas.getByRole("button", { name: "TEAR stub" });
    stub.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => {
      await expect(canvas.getByText("CODE: SAVE20-DEMO")).toBeVisible();
    });
  },
});
