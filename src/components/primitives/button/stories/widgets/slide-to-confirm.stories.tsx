import { expect, userEvent, waitFor, within } from "storybook/test";
import { RotateCcw } from "lucide-react";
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
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { SlideToConfirm } from "../../widgets/slide-to-confirm";

type ResetMode = "1500" | "2600" | "never";
type OutcomeChoice = "instant" | "async" | "reject";

const RESET_OPTIONS = [
  { value: "1500", label: "1.5s" },
  { value: "2600", label: "2.6s" },
  { value: "never", label: "Stay done" },
] as const satisfies ReadonlyArray<{ value: ResetMode; label: string }>;

const OUTCOME_OPTIONS = [
  { value: "instant", label: "Instant" },
  { value: "async", label: "Async (1s)" },
  { value: "reject", label: "Reject" },
] as const satisfies ReadonlyArray<{ value: OutcomeChoice; label: string }>;

function SlideToConfirmWorkbench() {
  const [resetMode, setResetMode] = useState<ResetMode>("2600");
  const [outcome, setOutcome] = useState<OutcomeChoice>("instant");
  const [disabled, setDisabled] = useState(false);
  const [lastEvent, setLastEvent] = useState("Ready");
  const [round, setRound] = useState(0);

  const resetAfter = resetMode === "never" ? null : Number(resetMode);

  const handleConfirm = async () => {
    if (outcome === "async") {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } else if (outcome === "reject") {
      await new Promise((resolve) => setTimeout(resolve, 400));
      setLastEvent("Rejected — returned");
      throw new Error("Simulated failure");
    }
    setLastEvent("Cache flushed");
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectTabs<ResetMode>
            label="Reset delay"
            value={resetMode}
            options={RESET_OPTIONS}
            onValueChange={setResetMode}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<OutcomeChoice>
            label="Outcome"
            value={outcome}
            options={OUTCOME_OPTIONS}
            onValueChange={setOutcome}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Options">
            <BackgroundEffectToggle
              pressed={disabled}
              onPressedChange={setDisabled}
            >
              Disabled
            </BackgroundEffectToggle>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => {
                setLastEvent("Ready");
                setRound((prev) => prev + 1);
              }}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-sm flex-col items-center gap-4">
        <SlideToConfirm
          key={round}
          label="Slide to flush cache"
          confirmingLabel="Flushing..."
          doneLabel="Cache flushed"
          resetAfter={resetAfter}
          disabled={disabled}
          onConfirm={handleConfirm}
        />
        <div className="flex items-center gap-2">
          <Badge variant="tint" color="info" size="xs">
            {lastEvent}
          </Badge>
          <Typography as="span" variant="fineprint" color="muted">
            Drag past 90%, flick, or press Enter
          </Typography>
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "slide-to-confirm"),
  component: SlideToConfirm,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Slide To Confirm",
  render: () => <SlideToConfirmWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handle = canvas.getByRole("button", {
      name: /Slide to flush cache/i,
    });
    handle.focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(async () => {
      const root = canvasElement.querySelector(
        '[data-slot="slide-to-confirm"]',
      );
      await expect(root).toHaveAttribute("data-phase", "confirming");
    });
  },
});
