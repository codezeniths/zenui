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
import { GlueyTabs } from "../../effects/gluey-tabs";
import type { TabsSize } from "../../types";

type Viscosity = "light" | "medium" | "heavy";

const VISCOSITY_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "medium", label: "Medium" },
  { value: "heavy", label: "Heavy" },
] as const satisfies ReadonlyArray<{ value: Viscosity; label: string }>;

function GlueyTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("fuchsia");
  const [viscosity, setViscosity] = useState<Viscosity>("medium");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const items = getCloudTabItems(includeDisabled);

  const handleViscosityChange = (next: Viscosity) => {
    setViscosity(next);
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
          <BackgroundEffectTabs<Viscosity>
            label="Viscosity"
            value={viscosity}
            options={VISCOSITY_OPTIONS}
            onValueChange={handleViscosityChange}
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
        <GlueyTabs
          tone={tone}
          viscosity={viscosity}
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
  ...title("navigation", "tabs", "Effects", "gluey-tabs"),
  component: GlueyTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Gluey Tabs",
  render: () => <GlueyTabsWorkbench />,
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
