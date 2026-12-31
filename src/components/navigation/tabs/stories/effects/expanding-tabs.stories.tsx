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
import { ExpandingTabs } from "../../effects/expanding-tabs";
import type { TabsSize } from "../../types";

type PillStyle = "tint" | "solid" | "surface";

const PILL_OPTIONS = [
  { value: "tint", label: "Tint" },
  { value: "solid", label: "Solid" },
  { value: "surface", label: "Surface" },
] as const satisfies ReadonlyArray<{ value: PillStyle; label: string }>;

function ExpandingTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("primary");
  const [pillStyle, setPillStyle] = useState<PillStyle>("tint");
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
          <BackgroundEffectTabs<PillStyle>
            label="Pill style"
            value={pillStyle}
            options={PILL_OPTIONS}
            onValueChange={setPillStyle}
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
        <ExpandingTabs
          tone={tone}
          pillStyle={pillStyle}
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
  ...title("navigation", "tabs", "Effects", "expanding-tabs"),
  component: ExpandingTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Expanding Tabs",
  render: () => <ExpandingTabsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const clustersTab = canvas.getByRole("tab", { name: "Clusters" });
    await userEvent.click(clustersTab);
    await waitFor(async () => {
      await expect(clustersTab).toHaveAttribute("data-state", "active");
      await expect(canvas.getByText("Kubernetes pools")).toBeVisible();
    });
  },
});
