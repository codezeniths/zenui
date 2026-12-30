import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { CardFlip } from "../widgets/card-flip";

const meta = preview.meta({
  ...title("panels", "card", "Widgets"),
  component: CardFlip,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="1 interactive container"
      title="Card Widgets Gallery"
      description="Standalone interactive card widget with physics flip inertia, stacked edge depth, and keyboard toggling. Open the Card Flip entry in the sidebar for the interactive workbench and controls."
      specs={["data-slot", "keyboard flows", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-2xl">
        <Matrix columns={1}>
          <div className="flex flex-col items-center gap-3">
            <CardFlip
              className="h-72 w-full max-w-sm"
              label="Gallery preview pass"
              front={
                <div className="flex size-full flex-col justify-between p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="tint" color="primary" size="sm">
                      CardFlip
                    </Badge>
                    <Typography variant="fineprint" color="muted">
                      Drag or press Enter
                    </Typography>
                  </div>
                  <div className="space-y-1">
                    <Typography variant="h5">
                      {fixtures.report.title}
                    </Typography>
                    <Typography variant="subtext" color="muted">
                      3D physics flip with stacked edge slices and light sweeps.
                    </Typography>
                  </div>
                </div>
              }
              back={
                <div className="bg-card-inset flex size-full flex-col justify-between p-6">
                  <Badge variant="tint" color="emerald" size="sm">
                    Back face
                  </Badge>
                  <Typography variant="subtext" color="muted">
                    {fixtures.report.count} checks verified with zero alerts.
                  </Typography>
                </div>
              }
            />
          </div>
        </Matrix>
      </div>
    </Stage>
  ),
});
