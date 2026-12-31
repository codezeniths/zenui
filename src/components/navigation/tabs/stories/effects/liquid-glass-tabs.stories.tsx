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
import { DotPattern } from "../../../../layout/background/effects/dot-pattern";
import { GridPattern } from "../../../../layout/background/effects/grid-pattern";
import preview from "#.storybook/preview";
import { StripedPattern } from "../../../../layout/background/effects/striped-pattern";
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
import { LiquidGlassTabs } from "../../effects/liquid-glass-tabs";
import type { TabsSize } from "../../types";

type LensVariant = "refract" | "neon-lens";
type BackdropChoice = "stripes" | "dots" | "grid" | "none";

const LENS_OPTIONS = [
  { value: "refract", label: "Refract" },
  { value: "neon-lens", label: "Neon Lens" },
] as const satisfies ReadonlyArray<{ value: LensVariant; label: string }>;

const BACKDROP_OPTIONS = [
  { value: "stripes", label: "Stripes" },
  { value: "dots", label: "Dots" },
  { value: "grid", label: "Grid" },
  { value: "none", label: "None" },
] as const satisfies ReadonlyArray<{ value: BackdropChoice; label: string }>;

function LiquidGlassTabsWorkbench() {
  const [tone, setTone] = useState<TabEffectTone>("cyan");
  const [lensVariant, setLensVariant] = useState<LensVariant>("refract");
  const [backdrop, setBackdrop] = useState<BackdropChoice>("stripes");
  const [displayMode, setDisplayMode] = useState<TabEffectDisplayMode>("both");
  const [size, setSize] = useState<TabsSize>("md");
  const [interactiveScrub, setInteractiveScrub] = useState(true);

  const items = getCloudTabItems(false);

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="p-0"
      controls={
        <div className="flex w-full flex-col gap-3">
          <div className="flex flex-wrap items-end gap-3">
            <BackgroundEffectRoleSelect<TabEffectTone>
              label="Color role"
              value={tone}
              onValueChange={setTone}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<LensVariant>
              label="Lens"
              value={lensVariant}
              options={LENS_OPTIONS}
              onValueChange={setLensVariant}
            />
            <BackgroundEffectDivider />
            <BackgroundEffectTabs<BackdropChoice>
              label="Background"
              value={backdrop}
              options={BACKDROP_OPTIONS}
              onValueChange={setBackdrop}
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
            <BackgroundEffectField label="Interaction">
              <BackgroundEffectToggle
                pressed={interactiveScrub}
                onPressedChange={setInteractiveScrub}
              >
                Pointer scrub
              </BackgroundEffectToggle>
            </BackgroundEffectField>
          </div>
        </div>
      }
    >
      <div className="bg-background relative flex min-h-112 w-full flex-1 items-center justify-center overflow-hidden p-8 sm:p-14">
        {backdrop === "stripes" && (
          <StripedPattern variant={tone} width={20} height={20} fade="edges" />
        )}
        {backdrop === "dots" && (
          <DotPattern
            variant={tone}
            width={22}
            height={22}
            cr={1.5}
            fade="radial"
          />
        )}
        {backdrop === "grid" && (
          <GridPattern variant={tone} width={36} height={36} fade="radial" />
        )}

        <div className="z-raised w-full max-w-2xl">
          <LiquidGlassTabs
            tone={tone}
            lensVariant={lensVariant}
            interactiveScrub={interactiveScrub}
            displayMode={displayMode}
            size={size}
            defaultValue="overview"
            items={items}
          />
        </div>
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects", "liquid-glass-tabs"),
  component: LiquidGlassTabs,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Liquid Glass Tabs",
  render: () => <LiquidGlassTabsWorkbench />,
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
