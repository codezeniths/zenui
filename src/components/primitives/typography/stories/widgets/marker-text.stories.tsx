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
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Button } from "#components/primitives/button";
import type { ColorRole } from "#lib/cn";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "../../typography";

import { Mark, MarkerText, type MarkType } from "../../widgets/marker-text";

type MarkChoice = "mixed" | MarkType;
type ColorChoice = "auto" | ColorRole;

const MARK_OPTIONS = [
  { value: "mixed", label: "Mixed" },
  { value: "highlight", label: "Highlight" },
  { value: "underline", label: "Underline" },
  { value: "circle", label: "Circle" },
  { value: "box", label: "Box" },
  { value: "strike", label: "Strike" },
] as const satisfies ReadonlyArray<{ value: MarkChoice; label: string }>;

const GAP_OPTIONS = [
  { value: "60", label: "Fast (60ms)" },
  { value: "140", label: "Balanced (140ms)" },
  { value: "280", label: "Slow (280ms)" },
] as const;

const STROKE_OPTIONS = [
  { value: "auto", label: "Auto" },
  { value: "2", label: "Thin" },
  { value: "4", label: "Bold" },
] as const;

function MarkerTextWorkbench() {
  const [markChoice, setMarkChoice] = useState<MarkChoice>("mixed");
  const [colorChoice, setColorChoice] = useState<ColorChoice>("auto");
  const [gapChoice, setGapChoice] = useState<"60" | "140" | "280">("140");
  const [strokeChoice, setStrokeChoice] = useState<"auto" | "2" | "4">("auto");
  const [show, setShow] = useState(true);
  const [round, setRound] = useState(0);

  const resolvedColor =
    colorChoice === "auto"
      ? undefined
      : colorChoice === "secondary"
        ? "var(--secondary-ink)"
        : `var(--${colorChoice})`;
  const resolvedStroke =
    strokeChoice === "auto" ? undefined : Number(strokeChoice);

  const singleType: MarkType =
    markChoice === "mixed" ? "highlight" : markChoice;

  const handleReplay = () => {
    setShow(true);
    setRound((prev) => prev + 1);
  };

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-16"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs<MarkChoice>
              label="Mark style"
              value={markChoice}
              options={MARK_OPTIONS}
              onValueChange={(next) => {
                setMarkChoice(next);
                handleReplay();
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectRoleSelect<ColorChoice>
              label="Color role"
              value={colorChoice}
              neutrals={["auto"]}
              onValueChange={(next) => {
                setColorChoice(next);
                handleReplay();
              }}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectTabs
              label="Gap"
              value={gapChoice}
              options={GAP_OPTIONS}
              onValueChange={(next) => {
                setGapChoice(next);
                handleReplay();
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs
              label="Stroke"
              value={strokeChoice}
              options={STROKE_OPTIONS}
              onValueChange={(next) => {
                setStrokeChoice(next);
                handleReplay();
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectField label="Playback">
              <BackgroundEffectToggle pressed={show} onPressedChange={setShow}>
                Drawn
              </BackgroundEffectToggle>
              <Button
                type="button"
                size="xs"
                variant="outline"
                onClick={handleReplay}
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Replay
              </Button>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="border-line bg-card max-w-2xl rounded-2xl border p-8 sm:p-10">
        <MarkerText
          key={`${markChoice}-${colorChoice}-${strokeChoice}-${round}`}
          show={show}
          gap={Number(gapChoice)}
        >
          <Typography variant="lead" color="base" className="leading-relaxed">
            {markChoice === "mixed" ? (
              <>
                Our v3 rollout achieved{" "}
                <Mark
                  type="highlight"
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  zero downtime
                </Mark>{" "}
                across{" "}
                <Mark
                  type="underline"
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  38 edge regions
                </Mark>
                , replacing{" "}
                <Mark
                  type="strike"
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  manual failovers
                </Mark>{" "}
                with{" "}
                <Mark
                  type="box"
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  automated probes
                </Mark>{" "}
                and{" "}
                <Mark
                  type="circle"
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  sub-20ms
                </Mark>{" "}
                median routing.
              </>
            ) : (
              <>
                Our v3 rollout achieved{" "}
                <Mark
                  type={singleType}
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  zero downtime
                </Mark>{" "}
                with{" "}
                <Mark
                  type={singleType}
                  color={resolvedColor}
                  strokeWidth={resolvedStroke}
                >
                  automated canary verification
                </Mark>{" "}
                across every production region.
              </>
            )}
          </Typography>
        </MarkerText>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Widgets", "marker-text"),
  component: MarkerText,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Marker Text",
  render: () => <MarkerTextWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("zero downtime")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", { name: "Circle" }));
    await waitFor(async () => {
      await expect(canvas.getByRole("tab", { name: "Circle" })).toHaveAttribute(
        "aria-selected",
        "true",
      );
    });
  },
});
