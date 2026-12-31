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
import { SwipeTabs } from "../../effects/swipe-tabs";
import type { TabsSize } from "../../types";

type SwipeVariant = "pills" | "line" | "vertical";
type Orientation = "horizontal" | "vertical";

const VARIANT_OPTIONS = [
  { value: "pills", label: "Pills" },
  { value: "line", label: "Line" },
  { value: "vertical", label: "Vertical" },
] as const satisfies ReadonlyArray<{ value: SwipeVariant; label: string }>;

const ORIENTATION_OPTIONS = [
  { value: "horizontal", label: "Horizontal" },
  { value: "vertical", label: "Vertical" },
] as const satisfies ReadonlyArray<{ value: Orientation; label: string }>;

function SwipeTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("primary");
  const [variant, setVariant] = useState<SwipeVariant>("pills");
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
            <BackgroundEffectTabs<SwipeVariant>
              label="Variant"
              value={variant}
              options={VARIANT_OPTIONS}
              onValueChange={(next) => {
                setVariant(next);
                if (next === "vertical") setOrientation("vertical");
                else if (orientation === "vertical")
                  setOrientation("horizontal");
              }}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<Orientation>
              label="Orientation"
              value={orientation}
              options={ORIENTATION_OPTIONS}
              onValueChange={(next) => {
                setOrientation(next);
                if (next === "vertical") setVariant("vertical");
                else if (variant === "vertical") setVariant("pills");
              }}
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
        <SwipeTabs
          tone={tone}
          variant={variant}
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
  ...title("navigation", "tabs", "Effects", "swipe-tabs"),
  component: SwipeTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Swipe Tabs",
  render: () => <SwipeTabsWorkbench />,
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
