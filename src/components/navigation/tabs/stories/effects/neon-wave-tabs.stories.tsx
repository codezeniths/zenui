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
import { NeonWaveTabs } from "../../effects/neon-wave-tabs";
import type { TabsSize } from "../../types";

const WAVE_OPTIONS = [
  { value: "8", label: "8px" },
  { value: "14", label: "14px" },
  { value: "20", label: "20px" },
  { value: "24", label: "24px" },
] as const;

function NeonWaveTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("teal");
  const [waveChoice, setWaveChoice] = useState<"8" | "14" | "20" | "24">("14");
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
          <BackgroundEffectTabs
            label="Wave height"
            value={waveChoice}
            options={WAVE_OPTIONS}
            onValueChange={setWaveChoice}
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
        <NeonWaveTabs
          tone={tone}
          waveHeight={Number(waveChoice)}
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
  ...title("navigation", "tabs", "Effects", "neon-wave-tabs"),
  component: NeonWaveTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Neon Wave Tabs",
  render: () => <NeonWaveTabsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dataTab = canvas.getByRole("tab", { name: "Databases" });
    await userEvent.click(dataTab);
    await waitFor(async () => {
      await expect(dataTab).toHaveAttribute("data-state", "active");
      await expect(canvas.getByText("aurora-orders-primary")).toBeVisible();
    });
  },
});
