import { Sparkles, Star, Zap } from "lucide-react";

import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { GlowToggle } from "../effects/glow-toggle";

const meta = preview.meta({
  ...title("controls", "toggle", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="1 drop-in toggle effect"
      title="Toggle effects gallery"
      description="Drop-in ambient glow decorator rendered directly on the base Toggle element with zero extra wrapper nodes, full asChild support, 17 semantic color roles, and configurable intensity. Open Glow Toggle in the sidebar for full Controls and multi-stage showcases."
      specs={["glow-toggle", "17 colors", "3 intensities", "asChild safe"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-4xl">
        <Matrix columns={3}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 py-8">
              <GlowToggle color="primary" defaultPressed>
                <Sparkles aria-hidden="true" className="size-4" />
                <Typography as="span" color="inherit">
                  Starlight
                </Typography>
              </GlowToggle>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Glow Toggle
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  glow-toggle
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 py-8">
              <GlowToggle
                color="teal"
                variant="solid"
                glowIntensity="strong"
                defaultPressed
              >
                <Zap aria-hidden="true" className="size-4" />
                <Typography as="span" color="inherit">
                  Boost
                </Typography>
              </GlowToggle>
              <Badge
                variant="tint"
                color="teal"
                size="xs"
                className="font-mono"
              >
                teal · strong
              </Badge>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-4 py-8">
              <GlowToggle
                color="amber"
                variant="glass"
                shape="pill"
                defaultPressed
              >
                <Star aria-hidden="true" className="size-4" />
                <Typography as="span" color="inherit">
                  Favorite
                </Typography>
              </GlowToggle>
              <Badge
                variant="tint"
                color="amber"
                size="xs"
                className="font-mono"
              >
                amber · glass · pill
              </Badge>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
