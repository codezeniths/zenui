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
import { StickerTabs } from "../../effects/sticker-tabs";
import type { TabsSize } from "../../types";

const ANGLE_OPTIONS = [
  { value: "-12", label: "-12°" },
  { value: "-6", label: "-6°" },
  { value: "0", label: "0°" },
  { value: "6", label: "6°" },
  { value: "12", label: "12°" },
] as const;

function StickerTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("amber");
  const [angleChoice, setAngleChoice] = useState<
    "-12" | "-6" | "0" | "6" | "12"
  >("-6");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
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
            label="Peel angle"
            value={angleChoice}
            options={ANGLE_OPTIONS}
            onValueChange={(next) => {
              setAngleChoice(next);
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
      <div className="border-line bg-card w-full max-w-2xl rounded-2xl border p-6">
        <StickerTabs
          key={round}
          tone={tone}
          peelAngle={Number(angleChoice)}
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
  ...title("navigation", "tabs", "Effects", "sticker-tabs"),
  component: StickerTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Sticker Tabs",
  render: () => <StickerTabsWorkbench />,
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
