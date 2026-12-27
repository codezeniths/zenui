import { Bell, Compass, Home, PlusCircle } from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { ExpandingTabs } from "../effects/expanding-tabs";
import { FloatingNotchTabs } from "../effects/floating-notch-tabs";
import { GlueyTabs } from "../effects/gluey-tabs";
import { GooeyTabs } from "../effects/gooey-tabs";
import { LiquidGlassTabs } from "../effects/liquid-glass-tabs";
import { NeonWaveTabs } from "../effects/neon-wave-tabs";
import { RippleHopTabs } from "../effects/ripple-hop-tabs";
import { SpotlightTabs } from "../effects/spotlight-tabs";
import { StickerTabs } from "../effects/sticker-tabs";
import { SwipeTabs } from "../effects/swipe-tabs";
import type { TabEffectItem } from "../effects/_shared/shared";
import { TrackTabs } from "../effects/track-tabs";

const ICON_ITEMS: TabEffectItem[] = [
  { id: "home", title: "Home", icon: <Home className="size-4" /> },
  { id: "explore", title: "Explore", icon: <Compass className="size-4" /> },
  { id: "create", title: "Create", icon: <PlusCircle className="size-4" /> },
  { id: "alerts", title: "Alerts", icon: <Bell className="size-4" /> },
];

const meta = preview.meta({
  ...title("navigation", "tabs", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="11 drop-in animated tab indicators"
      title="Tabs effects gallery"
      description="Motion-enhanced tab wrappers built directly on the Radix-backed Tabs base with full keyboard switching, 17 semantic tones, and reduced-motion support. Open any individual effect in the sidebar for full Controls and multi-stage showcases."
      specs={[
        "11 effects",
        "17 colors",
        "icon / text / both",
        "reduced-motion",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Matrix columns={2}>
        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                ExpandingTabs
              </Typography>
              <Badge variant="tint" color="info" size="xs">
                expanding-tabs
              </Badge>
            </div>
            <ExpandingTabs
              defaultValue="create"
              tone="info"
              pillStyle="solid"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                FloatingNotchTabs
              </Typography>
              <Badge variant="tint" color="rose" size="xs">
                floating-notch-tabs
              </Badge>
            </div>
            <FloatingNotchTabs
              defaultValue="create"
              tone="rose"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                GlueyTabs
              </Typography>
              <Badge variant="tint" color="fuchsia" size="xs">
                gluey-tabs
              </Badge>
            </div>
            <GlueyTabs
              defaultValue="explore"
              tone="fuchsia"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                GooeyTabs
              </Typography>
              <Badge variant="tint" color="violet" size="xs">
                gooey-tabs
              </Badge>
            </div>
            <GooeyTabs defaultValue="create" tone="violet" items={ICON_ITEMS} />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                LiquidGlassTabs
              </Typography>
              <Badge variant="tint" color="cyan" size="xs">
                liquid-glass-tabs
              </Badge>
            </div>
            <LiquidGlassTabs
              defaultValue="explore"
              tone="cyan"
              lensVariant="refract"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                NeonWaveTabs
              </Typography>
              <Badge variant="tint" color="teal" size="xs">
                neon-wave-tabs
              </Badge>
            </div>
            <NeonWaveTabs
              defaultValue="explore"
              tone="teal"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                RippleHopTabs
              </Typography>
              <Badge variant="tint" color="emerald" size="xs">
                ripple-hop-tabs
              </Badge>
            </div>
            <RippleHopTabs
              defaultValue="create"
              tone="emerald"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                SpotlightTabs
              </Typography>
              <Badge variant="tint" color="amber" size="xs">
                spotlight-tabs
              </Badge>
            </div>
            <SpotlightTabs
              defaultValue="explore"
              tone="amber"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                StickerTabs
              </Typography>
              <Badge variant="tint" color="orange" size="xs">
                sticker-tabs
              </Badge>
            </div>
            <StickerTabs
              defaultValue="explore"
              tone="orange"
              items={ICON_ITEMS}
            />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                SwipeTabs
              </Typography>
              <Badge variant="tint" color="primary" size="xs">
                swipe-tabs
              </Badge>
            </div>
            <SwipeTabs defaultValue="explore" items={ICON_ITEMS} />
          </CardContent>
        </Card>

        <Card variant="elevated">
          <CardContent className="flex flex-col gap-4 py-6">
            <div className="flex items-center justify-between gap-2">
              <Typography variant="label" color="heading" weight="semibold">
                TrackTabs
              </Typography>
              <Badge variant="tint" color="indigo" size="xs">
                track-tabs
              </Badge>
            </div>
            <TrackTabs defaultValue="alerts" tone="indigo" items={ICON_ITEMS} />
          </CardContent>
        </Card>
      </Matrix>
    </Stage>
  ),
});
