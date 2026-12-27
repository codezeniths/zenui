import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { HelpfulRating } from "../widgets/helpful-rating";

const meta = preview.meta({
  ...title("controls", "rating", "Widgets"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Widgets"
      subtitle="1 rating widget"
      title="Rating widgets gallery"
      description="Expressive feedback widgets built on Motion springs, semantic rating colors, and accessible radio groups. Open Helpful Rating in the sidebar for full Controls and multi-stage interactive flows."
      specs={["helpful-rating", "5 levels", "reason chips", "reduced motion"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-4xl">
        <Matrix columns={2}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex w-full items-center justify-center">
                <HelpfulRating />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Docs Helpfulness
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  helpful-rating
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-5 py-8 text-center">
              <div className="flex w-full items-center justify-center">
                <HelpfulRating
                  question="How was this release?"
                  subtext="Share a quick pulse check"
                  lowReasons={["Regression", "Slow build", "Breaking change"]}
                  highReasons={["Faster startup", "Clean API", "Great docs"]}
                  successTitle="Pulse recorded"
                  successSubtext="Shared with the release team."
                />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis font-semibold"
                >
                  Custom Prompts
                </Typography>
                <Badge
                  variant="tint"
                  color="success"
                  size="xs"
                  className="font-mono"
                >
                  helpful-rating
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
