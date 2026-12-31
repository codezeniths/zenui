import { expect, userEvent, waitFor, within } from "storybook/test";
import { useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
} from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { MorphPopover } from "../../widgets/morph-popover";

type AlignChoice = "start" | "end";
type OutcomeChoice = "instant" | "async" | "reject";

const ALIGN_OPTIONS = [
  { value: "start", label: "Start" },
  { value: "end", label: "End" },
] as const satisfies ReadonlyArray<{ value: AlignChoice; label: string }>;

const WIDTH_OPTIONS = [
  { value: "280", label: "280px" },
  { value: "340", label: "340px" },
  { value: "420", label: "420px" },
] as const;

const OUTCOME_OPTIONS = [
  { value: "instant", label: "Instant" },
  { value: "async", label: "Async (0.8s)" },
  { value: "reject", label: "Reject" },
] as const satisfies ReadonlyArray<{ value: OutcomeChoice; label: string }>;

function MorphPopoverWorkbench() {
  const [align, setAlign] = useState<AlignChoice>("start");
  const [widthChoice, setWidthChoice] = useState<"280" | "340" | "420">("340");
  const [outcome, setOutcome] = useState<OutcomeChoice>("instant");
  const [lastMessage, setLastMessage] = useState("None");

  const handleSubmit = async (value: string) => {
    if (outcome === "async") {
      await new Promise((resolve) => setTimeout(resolve, 800));
    } else if (outcome === "reject") {
      await new Promise((resolve) => setTimeout(resolve, 400));
      setLastMessage("Submit rejected");
      throw new Error("Simulated failure");
    }
    setLastMessage(value.trim() || "(empty)");
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 items-start pt-16 sm:pt-20"
      controls={
        <>
          <BackgroundEffectTabs<AlignChoice>
            label="Align"
            value={align}
            options={ALIGN_OPTIONS}
            onValueChange={setAlign}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Width"
            value={widthChoice}
            options={WIDTH_OPTIONS}
            onValueChange={setWidthChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<OutcomeChoice>
            label="Submit behavior"
            value={outcome}
            options={OUTCOME_OPTIONS}
            onValueChange={setOutcome}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Last submit">
            <Badge variant="tint" color="info" size="xs">
              {lastMessage}
            </Badge>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <MorphPopover
          align={align}
          width={Number(widthChoice)}
          label="Feedback"
          placeholder="Report an incident note or suggestion..."
          sentLabel="Received"
          onSubmit={handleSubmit}
        />
        <Typography as="span" variant="fineprint" color="muted">
          Click to morph open; press Ctrl/⌘+Enter to submit or Escape to close
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "morph-popover"),
  component: MorphPopover,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Morph Popover",
  render: () => <MorphPopoverWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Feedback" }));
    const textbox = await waitFor(() => canvas.getByRole("textbox"));
    await userEvent.type(textbox, "Great latency readout");
    await userEvent.click(canvas.getByRole("button", { name: /Send/i }));
    await waitFor(async () => {
      await expect(canvas.getByRole("status")).toHaveTextContent("Received");
    });
  },
});
