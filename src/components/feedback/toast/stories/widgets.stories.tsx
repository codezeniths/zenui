import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { MorphToast } from "../widgets/morph-toast";

const meta = preview.meta({
  ...title("feedback", "toast", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="1 toast widget"
      title="Toast widgets gallery"
      description="Physics-driven gooey SVG morphing notifications built on Motion springs with all five surface tiers, eighteen semantic and categorical colors, and six viewport anchors. Open Morph Toast in the sidebar for full Controls and interactive stages."
      specs={["morph-toast", "5 variants", "18 colors", "6 anchors"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Matrix columns={3}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-28 w-full items-center justify-center">
                <MorphToast
                  id="gallery-morph-subtle"
                  title="Subtle Pill"
                  description="Clean popover float with crisp role accents."
                  variant="subtle"
                  color="success"
                  position="top-center"
                  autopilot={false}
                  closeButton={false}
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Subtle Surface
                </Typography>
                <Badge
                  variant="tint"
                  color="success"
                  size="xs"
                  className="font-mono"
                >
                  morph-toast
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-28 w-full items-center justify-center">
                <MorphToast
                  id="gallery-morph-tint"
                  title="Tinted Wash"
                  description="14% role wash inside the gooey silhouette."
                  variant="tint"
                  color="primary"
                  position="top-center"
                  autopilot={false}
                  closeButton={false}
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Tinted Surface
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  morph-toast
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex min-h-28 w-full items-center justify-center">
                <MorphToast
                  id="gallery-morph-glass"
                  title="Glass Glow"
                  description="Diagonal gradient fill with ambient role halo."
                  variant="glass"
                  color="violet"
                  position="top-center"
                  autopilot={false}
                  closeButton={false}
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Glass Surface
                </Typography>
                <Badge
                  variant="tint"
                  color="violet"
                  size="xs"
                  className="font-mono"
                >
                  morph-toast
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
