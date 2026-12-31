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
import { SpotlightTabs } from "../../effects/spotlight-tabs";
import type { TabsSize } from "../../types";

function SpotlightTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("amber");
  const [showBeam, setShowBeam] = useState(true);
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);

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
              pressed={showBeam}
              onPressedChange={setShowBeam}
            >
              Show beam
            </BackgroundEffectToggle>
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
        <SpotlightTabs
          tone={tone}
          showBeam={showBeam}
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
  ...title("navigation", "tabs", "Effects", "spotlight-tabs"),
  component: SpotlightTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Spotlight Tabs",
  render: () => <SpotlightTabsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const settingsTab = canvas.getByRole("tab", { name: "Settings" });
    await userEvent.click(settingsTab);
    await waitFor(async () => {
      await expect(settingsTab).toHaveAttribute("data-state", "active");
      await expect(canvas.getByText("Rollout policy")).toBeVisible();
    });
  },
});
