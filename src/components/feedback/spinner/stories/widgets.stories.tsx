import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import { StatusSpinner } from "../widgets/status-spinner";

const meta = preview.meta({
  ...title("feedback", "spinner", "Widgets"),
  component: StatusSpinner,
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="1 interactive spinner widget"
      title="Spinner Widgets Gallery"
      description="Stateful morphing status indicator with terminal outcome choreography and optional draining countdown ring. Open Status Spinner in the sidebar for full Controls, variants, timer snapshots, and interactive play verification."
      specs={["4 states", "4 morph variants", "countdown ring"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-4xl">
        <Matrix columns={2}>
          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>StatusSpinner</CardTitle>
                <Badge variant="tint" color="primary" size="sm">
                  morph
                </Badge>
              </div>
              <CardDescription>
                Reactive ring transitioning between loading, success, error, and
                warning with optional perimeter countdown draining.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center gap-6 py-8">
              <StatusSpinner status="loading" size={32} />
              <StatusSpinner status="success" size={32} />
              <StatusSpinner status="error" size={32} />
              <StatusSpinner status="warning" size={32} />
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <CardTitle>Countdown Timer Ring</CardTitle>
                <Badge variant="tint" color="success" size="sm">
                  1.0 → 0.0
                </Badge>
              </div>
              <CardDescription>
                Pass normalized countdownProgress values on resolved states to
                visualize an auto-dismiss timer directly around the glyph.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center gap-5 py-8">
              <StatusSpinner status="success" size={32} countdownProgress={1} />
              <StatusSpinner
                status="success"
                size={32}
                countdownProgress={0.65}
              />
              <StatusSpinner
                status="warning"
                size={32}
                countdownProgress={0.35}
              />
              <StatusSpinner status="error" size={32} countdownProgress={0.1} />
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
