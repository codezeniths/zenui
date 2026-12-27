import { CardDescription, CardTitle } from "../index";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { fixtures } from "#storybook/fixtures";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  Expandable,
  ExpandableCard,
  ExpandableCardContent,
  ExpandableCardFooter,
  ExpandableCardHeader,
  ExpandableContent,
  ExpandableTrigger,
} from "../widgets/expandable-card";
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
      subtitle="2 interactive containers"
      title="Card Widgets Gallery"
      description="Standalone interactive card widgets with physics flip inertia, stacked edge depth, and stateful expand/collapse trays. Open each individual widget entry in the sidebar for Controls, multi-stage showcases, and interaction tests."
      specs={["data-slot", "keyboard flows", "prefers-reduced-motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-5xl">
        <Matrix columns={2}>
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

          <div className="flex items-center justify-center">
            <Expandable className="w-full max-w-md" defaultExpanded>
              {({ isExpanded }) => (
                <ExpandableCard>
                  <ExpandableCardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle>ExpandableCard</CardTitle>
                      <Badge
                        variant="tint"
                        color={isExpanded ? "success" : "primary"}
                        size="sm"
                      >
                        {isExpanded ? "Expanded" : "Compact"}
                      </Badge>
                    </div>
                    <CardDescription>
                      Stateful expansion tray with AnimatePresence.
                    </CardDescription>
                  </ExpandableCardHeader>
                  <ExpandableCardContent>
                    <Typography variant="subtext" color="muted">
                      Compact summary card that reveals detail sections
                      smoothly.
                    </Typography>
                    <ExpandableContent className="mt-3">
                      <div className="border-line bg-card-inset rounded-md border p-3">
                        <Typography variant="fineprint" color="muted">
                          Supports controlled/uncontrolled state and preset
                          reveal directions.
                        </Typography>
                      </div>
                    </ExpandableContent>
                  </ExpandableCardContent>
                  <ExpandableCardFooter className="justify-end">
                    <ExpandableTrigger size="sm" variant="secondary">
                      {isExpanded ? "Collapse" : "Expand"}
                    </ExpandableTrigger>
                  </ExpandableCardFooter>
                </ExpandableCard>
              )}
            </Expandable>
          </div>
        </Matrix>
      </div>
    </Stage>
  ),
});
