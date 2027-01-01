import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "#components/panels/card";
import { Loader, type LoaderColor, type LoaderSize } from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const COLORS: ReadonlyArray<{
  tone: LoaderColor;
  label: string;
  caption: string;
}> = [
  { tone: "primary", label: "Primary", caption: "Default brand arc" },
  { tone: "secondary", label: "Secondary", caption: "Supporting hierarchy" },
  { tone: "success", label: "Success", caption: "Deploy & healthy ops" },
  { tone: "warning", label: "Warning", caption: "Migration & caution" },
  { tone: "destructive", label: "Destructive", caption: "Purge & erasure" },
  { tone: "info", label: "Info", caption: "Sync & telemetry" },
  { tone: "rose", label: "Rose", caption: "Curation & favorites" },
  { tone: "orange", label: "Orange", caption: "Build & pipeline" },
  { tone: "amber", label: "Amber", caption: "Warm indexing" },
  { tone: "gold", label: "Gold", caption: "Premium assets" },
  { tone: "olive", label: "Olive", caption: "Archive tasks" },
  { tone: "emerald", label: "Emerald", caption: "Verification" },
  { tone: "teal", label: "Teal", caption: "Environment sync" },
  { tone: "cyan", label: "Cyan", caption: "Stream & cache" },
  { tone: "indigo", label: "Indigo", caption: "Analytics compute" },
  { tone: "violet", label: "Violet", caption: "Auxiliary tasks" },
  { tone: "fuchsia", label: "Fuchsia", caption: "Media processing" },
  { tone: "neutral", label: "Neutral", caption: "Subtle resting state" },
];

const ALL_COLORS: ReadonlyArray<LoaderColor> = COLORS.map((item) => item.tone);

const SIZES: ReadonlyArray<{
  size: LoaderSize;
  label: string;
  px: string;
}> = [
  { size: "sm", label: "Small", px: "80px ring · panel" },
  { size: "md", label: "Medium", px: "128px ring · modal" },
  { size: "lg", label: "Large", px: "160px ring · page" },
];

const meta = preview.meta({
  ...title("feedback", "loader", "Base"),
  component: Loader,
  args: {
    size: "md",
    title: "Preparing workspace",
    subtitle: "Synchronizing tokens and components",
  },
  argTypes: {
    size: { control: "select", options: ["sm", "md", "lg"] },
    color: { control: "select", options: [...ALL_COLORS] },
    speed: { control: { type: "range", min: 0.5, max: 4, step: 0.25 } },
    title: { control: "text" },
    subtitle: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Loader playground"
      description="Pure SVG concentric arc loader with semantic color tokens, proportional typography, reduced-motion support, and configurable spin speed."
      specs={["sm / md / lg", "7 semantic colors", "pure SVG"]}
      surface="ambient"
      height="medium"
    >
      <Loader {...args} />
    </Stage>
  ),
});

export const Colors = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Semantic ring tokens"
      title="Loader semantic colors"
      description="Status-matched concentric loaders adapt cleanly across every palette and light/dark mode without custom CSS overrides."
      specs={[...ALL_COLORS]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols={4} gap="md" className="mx-auto max-w-5xl">
        {COLORS.map(({ tone, label, caption }) => (
          <Card key={tone} variant="default" className="h-full">
            <CardContent className="flex flex-col items-center justify-center py-4">
              <Loader
                size="sm"
                color={tone}
                title={label}
                subtitle={caption}
                className="p-2"
              />
            </CardContent>
          </Card>
        ))}
      </Grid>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Sizes"
      subtitle="Horizontal optical scale"
      title="Loader sizes"
      description="Compare sm (80px), md (128px), and lg (160px) loaders aligned horizontally with matching heading and caption proportions."
      specs={["sm: 80px", "md: 128px", "lg: 160px"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-5xl rounded-xl border px-6 py-8">
        <Grid cols={3} gap="xl" className="items-end">
          {SIZES.map(({ size, label, px }) => (
            <div key={size} className="flex flex-col items-center">
              <Loader size={size} title={label} subtitle={px} className="p-2" />
            </div>
          ))}
        </Grid>
      </div>
    </Stage>
  ),
});

export const CopyVariations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Label combinations"
      title="Loader copy layouts"
      description="Display full status context, a concise headline only, or a pure visual graphic with aria-label for assistive technology."
      specs={["title + subtitle", "title only", "graphic only"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols={3} gap="md" className="mx-auto max-w-5xl">
        <Card variant="section" className="h-full">
          <CardContent className="flex h-full flex-col items-center justify-between gap-4 py-6">
            <Loader
              size="sm"
              title="Loading records"
              subtitle="Please wait a moment"
              className="p-2"
            />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              Full context
            </Typography>
          </CardContent>
        </Card>

        <Card variant="section" className="h-full">
          <CardContent className="flex h-full flex-col items-center justify-between gap-4 py-6">
            <Loader size="sm" title="Processing" subtitle="" className="p-2" />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              Title only
            </Typography>
          </CardContent>
        </Card>

        <Card variant="section" className="h-full">
          <CardContent className="flex h-full flex-col items-center justify-between gap-4 py-6">
            <Loader
              size="sm"
              title=""
              subtitle=""
              aria-label="Loading"
              className="p-2"
            />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              Graphic only
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Stage>
  ),
});

export const SurfaceIntegration = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Card & panel context"
      title="In-surface loading states"
      description="Embed base loaders cleanly inside elevated cards, recessed wells, and compact status panels."
      specs={["Card elevated", "inset well", "status panels"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-5xl grid-cols-1 lg:grid-cols-2"
      >
        <Card variant="elevated" className="h-full">
          <CardHeader>
            <CardTitle>Index Synchronization</CardTitle>
            <CardDescription>
              Rebuilding search manifests across active regions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="border-line bg-inset flex flex-col items-center justify-center rounded-xl border py-6">
              <Loader
                size="sm"
                color="primary"
                title="Warming edge caches"
                subtitle="Prefetching active asset manifests..."
                className="p-2"
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card variant="section">
            <CardContent className="flex items-center justify-between gap-4 py-4">
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Cluster provisioning
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  Allocating subnets and control nodes
                </Typography>
              </div>
              <Loader
                size="sm"
                color="success"
                title=""
                subtitle=""
                aria-label="Provisioning"
                className="p-0"
              />
            </CardContent>
          </Card>

          <Card variant="section">
            <CardContent className="flex items-center justify-between gap-4 py-4">
              <div className="flex flex-col gap-0.5">
                <Typography
                  as="span"
                  className="text-foreground text-sm font-medium"
                >
                  Schema verification
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle text-xs"
                >
                  Validating table constraints before cutover
                </Typography>
              </div>
              <Loader
                size="sm"
                color="warning"
                title=""
                subtitle=""
                aria-label="Verifying"
                className="p-0"
              />
            </CardContent>
          </Card>
        </div>
      </Grid>
    </Stage>
  ),
});
