import { Card, CardContent } from "#components/panels/card";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import { DeployLoader } from "../effects/deploy-loader";
import { DestructiveLoader } from "../effects/destructive-loader";
import { IsometricLoader } from "../effects/isometric-loader";
import { MigrationLoader } from "../effects/migration-loader";

const meta = preview.meta({
  ...title("feedback", "loader", "Effects"),
  parameters: { controls: { disable: true } },
});

export default meta;

export const Gallery = meta.story({
  tags: ["!test"],
  render: () => (
    <Stage
      category="Effects"
      subtitle="4 drop-in loader treatments"
      title="Loader effects gallery"
      description="Workflow-specific deployment, migration radar, destructive purge, and pure CSS 3D isometric cube loaders built with semantic tokens and reduced-motion support. Open any individual effect in the sidebar for full Controls and multi-stage showcases."
      specs={["4 effects", "CSS-driven", "17 color roles"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto w-full max-w-6xl">
        <Matrix columns={2}>
          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
              <DeployLoader mode="overlay" className="py-2" />
              <Badge
                variant="tint"
                color="success"
                size="xs"
                className="font-mono"
              >
                deploy-loader
              </Badge>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
              <MigrationLoader mode="overlay" className="py-2" />
              <Badge
                variant="tint"
                color="warning"
                size="xs"
                className="font-mono"
              >
                migration-loader
              </Badge>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center gap-3 py-6 text-center">
              <DestructiveLoader mode="overlay" className="py-2" />
              <Badge
                variant="tint"
                color="destructive"
                size="xs"
                className="font-mono"
              >
                destructive-loader
              </Badge>
            </CardContent>
          </Card>

          <Card variant="elevated" className="h-full">
            <CardContent className="flex flex-col items-center justify-between gap-4 py-6 text-center">
              <div className="flex flex-1 items-center justify-center py-6">
                <IsometricLoader size="md" />
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Typography
                  variant="label"
                  className="text-foreground-emphasis text-base font-semibold"
                >
                  Isometric Lattice
                </Typography>
                <Badge
                  variant="tint"
                  color="primary"
                  size="xs"
                  className="font-mono"
                >
                  isometric-loader
                </Badge>
              </div>
            </CardContent>
          </Card>
        </Matrix>
      </div>
    </Stage>
  ),
});
