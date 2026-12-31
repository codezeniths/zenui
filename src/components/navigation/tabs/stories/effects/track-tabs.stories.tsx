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
import type { TabsSize } from "../../types";
import { TrackTabs } from "../../effects/track-tabs";

type NodeStyle = "capsule" | "ring";
type Orientation = "horizontal" | "vertical";

const NODE_OPTIONS = [
  { value: "capsule", label: "Capsule" },
  { value: "ring", label: "Ring" },
] as const satisfies ReadonlyArray<{ value: NodeStyle; label: string }>;

const ORIENTATION_OPTIONS = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const satisfies ReadonlyArray<{ value: Orientation; label: string }>;

function TrackTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("indigo");
  const [nodeStyle, setNodeStyle] = useState<NodeStyle>("capsule");
  const [orientation, setOrientation] = useState<Orientation>("horizontal");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [includeDisabled, setIncludeDisabled] = useState(false);

  const items = getCloudTabItems(includeDisabled);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-8 sm:p-14"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<TabEffectTone>
              label="Color role"
              value={tone}
              onValueChange={setTone}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<NodeStyle>
              label="Node style"
              value={nodeStyle}
              options={NODE_OPTIONS}
              onValueChange={setNodeStyle}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<Orientation>
              label="Orientation"
              value={orientation}
              options={ORIENTATION_OPTIONS}
              onValueChange={setOrientation}
            />
          </div>

          <div className="flex flex-wrap items-end gap-3">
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
          </div>
        </div>
      }
    >
      <div className="w-full max-w-2xl">
        <TrackTabs
          tone={tone}
          nodeStyle={nodeStyle}
          orientation={orientation}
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
  ...title("navigation", "tabs", "Effects", "track-tabs"),
  component: TrackTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Track Tabs",
  render: () => <TrackTabsWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const dataTab = canvas.getByRole("tab", { name: "Databases" });
    await userEvent.click(dataTab);
    await waitFor(async () => {
      await expect(dataTab).toHaveAttribute("data-state", "active");
      await expect(canvas.getByText("aurora-orders-primary")).toBeVisible();
    });

    await userEvent.click(canvas.getByRole("tab", { name: "Vertical" }));
    await waitFor(async () => {
      const rail = canvasElement.querySelector('[data-slot="track-tabs-rail"]');
      const vehicle = canvasElement.querySelector(
        '[data-slot="track-tabs-vehicle"]',
      );
      await expect(rail).not.toBeNull();
      await expect(vehicle).not.toBeNull();
      const railRect = rail!.getBoundingClientRect();
      const vehicleRect = vehicle!.getBoundingClientRect();
      const tabRect = dataTab.getBoundingClientRect();
      const railCenterX = railRect.left + railRect.width / 2;
      const vehicleCenterX = vehicleRect.left + vehicleRect.width / 2;
      await expect(Math.abs(vehicleCenterX - railCenterX)).toBeLessThan(2);
      await expect(vehicleRect.right).toBeLessThanOrEqual(tabRect.left);
    });
  },
});
