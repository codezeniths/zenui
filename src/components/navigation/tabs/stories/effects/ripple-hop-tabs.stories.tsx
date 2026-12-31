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
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  getCloudTabItems,
  TAB_DISPLAY_OPTIONS,
  TAB_SIZE_OPTIONS,
} from "../_shared/cloud-tabs";
import type {
  TabEffectDisplayMode,
  TabEffectTone,
} from "../../effects/_shared/shared";
import { RippleHopTabs } from "../../effects/ripple-hop-tabs";
import type { TabsSize } from "../../types";

const HOP_OPTIONS = [
  { value: "6", label: "6px" },
  { value: "12", label: "12px" },
  { value: "18", label: "18px" },
  { value: "24", label: "24px" },
] as const;

function RippleHopTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("emerald");
  const [hopChoice, setHopChoice] = useState<"6" | "12" | "18" | "24">("12");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);
  const [round, setRound] = useState(0);

  const items = getCloudTabItems(includeDisabled);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectRoleSelect<TabEffectTone>
            label="Color role"
            value={tone}
            onValueChange={setTone}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs
            label="Hop height"
            value={hopChoice}
            options={HOP_OPTIONS}
            onValueChange={(next) => {
              setHopChoice(next);
              setRound((prev) => prev + 1);
            }}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<TabEffectDisplayMode>
            label="Display"
            value={displayMode}
            options={TAB_DISPLAY_OPTIONS}
            onValueChange={setDisplayMode}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectTabs<TabsSize>
            label="Size"
            value={size}
            options={TAB_SIZE_OPTIONS}
            onValueChange={setSize}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Options">
            <BackgroundEffectToggle
              pressed={includeDisabled}
              onPressedChange={setIncludeDisabled}
            >
              Disabled tab
            </BackgroundEffectToggle>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="w-full max-w-2xl">
        <RippleHopTabs
          key={round}
          tone={tone}
          hopHeight={Number(hopChoice)}
          displayMode={displayMode}
          size={size}
          defaultValue="overview"
          items={items}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "ripple-hop-tabs"),
  component: RippleHopTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Ripple Hop Tabs",
  render: () => <RippleHopTabsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const streamsTab = canvas.getByRole("tab", { name: "Streams" });
    await userEvent.click(streamsTab);
    await waitFor(async () => {
      await expect(streamsTab).toHaveAttribute("data-state", "active");
      await expect(canvas.getByText("events-ingestion-bus")).toBeVisible();
    });
  },
});
