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
import { FloatingNotchTabs } from "../../effects/floating-notch-tabs";
import type { TabsSize } from "../../types";

type NotchStyle = "notch" | "bubble";

const NOTCH_OPTIONS = [
  { value: "notch", label: "Notch" },
  { value: "bubble", label: "Bubble" },
] as const satisfies ReadonlyArray<{ value: NotchStyle; label: string }>;

function FloatingNotchTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("rose");
  const [notchStyle, setNotchStyle] = useState<NotchStyle>("notch");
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
          <BackgroundEffectTabs<NotchStyle>
            label="Notch style"
            value={notchStyle}
            options={NOTCH_OPTIONS}
            onValueChange={setNotchStyle}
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
      <div className="border-line bg-card w-full max-w-2xl rounded-2xl border px-6 pt-12 pb-6">
        <FloatingNotchTabs
          tone={tone}
          notchStyle={notchStyle}
          displayMode={displayMode}
          size={size}
          defaultValue="clusters"
          items={items}
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "floating-notch-tabs"),
  component: FloatingNotchTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Floating Notch Tabs",
  render: () => <FloatingNotchTabsWorkbench />,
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
