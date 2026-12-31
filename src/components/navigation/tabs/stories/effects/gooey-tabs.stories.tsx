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
import { GooeyTabs } from "../../effects/gooey-tabs";
import type { TabsSize } from "../../types";

const BLUR_OPTIONS = [
  { value: "4", label: "4px" },
  { value: "7", label: "7px" },
  { value: "10", label: "10px" },
  { value: "13", label: "13px" },
] as const;

function GooeyTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("violet");
  const [blurChoice, setBlurChoice] = useState<"4" | "7" | "10" | "13">("7");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const items = getCloudTabItems(includeDisabled);

  const handleBlurChange = (next: "4" | "7" | "10" | "13") => {
    setBlurChoice(next);
    const enabled = items.filter((item) => !item.disabled);
    const idx = enabled.findIndex((item) => item.id === activeTab);
    const nextItem = enabled[(idx + 1) % enabled.length];
    if (nextItem) setActiveTab(nextItem.id);
  };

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
            label="Blur"
            value={blurChoice}
            options={BLUR_OPTIONS}
            onValueChange={handleBlurChange}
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
        <GooeyTabs
          tone={tone}
          blurAmount={Number(blurChoice)}
          displayMode={displayMode}
          size={size}
          value={activeTab}
          onValueChange={setActiveTab}
          items={items}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "gooey-tabs"),
  component: GooeyTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gooey Tabs",
  render: () => <GooeyTabsWorkbench />,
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
