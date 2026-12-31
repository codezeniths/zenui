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

import { SaveButton } from "../../widgets/save-button";

type InitialState = "unsaved" | "saved";

const INITIAL_OPTIONS = [
  { value: "unsaved", label: "Unsaved" },
  { value: "saved", label: "Pre-saved" },
] as const satisfies ReadonlyArray<{ value: InitialState; label: string }>;

function SaveButtonWorkbench() {
  const [initialState, setInitialState] = useState<InitialState>("unsaved");
  const [round, setRound] = useState(0);
  const [eventLog, setEventLog] = useState("Ready");

  const handleReset = (next: InitialState = initialState) => {
    setInitialState(next);
    setRound((prev) => prev + 1);
    setEventLog("Ready");
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 items-start pt-16 sm:pt-20"
      controls={
        <>
          <BackgroundEffectTabs<InitialState>
            label="Initial state"
            value={initialState}
            options={INITIAL_OPTIONS}
            onValueChange={(next) => handleReset(next)}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Session">
            <Badge variant="tint" color="info" size="xs">
              {eventLog}
            </Badge>
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={() => handleReset()}
            >
              <RotateCcw aria-hidden="true" className="size-3.5" />
              Reset
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <SaveButton
          key={`${initialState}-${round}`}
          defaultSaved={initialState === "saved"}
          defaultCollection="favorites"
          onSave={(id) => setEventLog(`Saved to ${id}`)}
          onMove={(id) => setEventLog(`Moved to ${id}`)}
          onRemove={() => setEventLog("Removed")}
        />
        <Typography as="span" variant="fineprint" color="muted">
          Click Save, then Change to move collections or create a new one inline
        </Typography>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "save-button"),
  component: SaveButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Save Button",
  render: () => <SaveButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save" }));
    await waitFor(async () => {
      await expect(canvas.getByText("Saved to favorites")).toBeVisible();
    });
  },
});
