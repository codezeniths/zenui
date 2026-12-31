import { expect, userEvent, waitFor, within } from "storybook/test";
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
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import type { ButtonSize } from "../../button.variants";
import { UndoButton } from "../../widgets/undo-button";

const DURATION_OPTIONS = [
  { value: "2000", label: "2s" },
  { value: "4000", label: "4s" },
  { value: "8000", label: "8s" },
] as const;

const SIZE_OPTIONS = [
  { value: "xs", label: "XS" },
  { value: "sm", label: "SM" },
  { value: "md", label: "MD" },
  { value: "lg", label: "LG" },
  { value: "xl", label: "XL" },
] as const satisfies ReadonlyArray<{ value: ButtonSize; label: string }>;

function UndoButtonWorkbench() {
  const [role, setRole] = useState<ColorRole>("primary");
  const [durationChoice, setDurationChoice] = useState<
    "2000" | "4000" | "8000"
  >("4000");
  const [size, setSize] = useState<ButtonSize>("md");
  const [lastEvent, setLastEvent] = useState("Ready");
  const [round, setRound] = useState(0);

  const ringColor =
    role === "secondary" ? "var(--secondary-ink)" : `var(--${role})`;

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-10 sm:p-16"
      controls={
        <>
          <BackgroundEffectRoleSelect<ColorRole>
            label="Ring color"
            value={role}
            onValueChange={setRole}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Duration"
            value={durationChoice}
            options={DURATION_OPTIONS}
            onValueChange={setDurationChoice}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<ButtonSize>
            label="Size"
            value={size}
            options={SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Session">
            <Badge variant="tint" color="info" size="xs">
              {lastEvent}
            </Badge>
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
      <UndoButton
        key={round}
        label="Archive cluster"
        doneLabel="Cluster archived"
        duration={Number(durationChoice)}
        ringColor={ringColor}
        size={size}
        onAction={() => setLastEvent("Pending undo")}
        onCommit={() => setLastEvent("Committed")}
        onUndo={() => setLastEvent("Undone")}
      />
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "button", "Widgets", "undo-button"),
  component: UndoButton,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Undo Button",
  render: () => <UndoButtonWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: "Archive cluster" }),
    );
    await userEvent.click(await canvas.findByRole("button", { name: /Undo/i }));
    await waitFor(async () => {
      await expect(
        canvas.getByRole("button", { name: "Archive cluster" }),
      ).toBeVisible();
    });
  },
});
