import {
  Tabs,
  TabsContent,
  TabsList,
  type TabsSize,
  TabsTrigger,
  type TabsVariant,
} from "../index";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const SIZES: ReadonlyArray<TabsSize> = ["sm", "md", "lg"];

function TabsDemo({
  variant,
  size = "md",
}: {
  variant: TabsVariant;
  size?: TabsSize;
}) {
  const isVertical = variant === "vertical";

  return (
    <Card className="border-line bg-card w-full border p-5">
      <Tabs
        defaultValue="overview"
        variant={variant}
        size={size}
        orientation={isVertical ? "vertical" : "horizontal"}
        className={isVertical ? "flex flex-col gap-5 sm:flex-row" : "w-full"}
      >
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="members">Members</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
          <TabsTrigger value="locked" disabled>
            Archived
          </TabsTrigger>
        </TabsList>

        <div className={isVertical ? "flex-1" : "pt-4"}>
          <TabsContent value="overview">
            <Typography variant="label" className="text-foreground-emphasis">
              Project overview
            </Typography>
            <Typography
              variant="caption"
              className="text-foreground-muted mt-1 block"
            >
              Summary of active documents, milestones, and recent updates.
            </Typography>
          </TabsContent>
          <TabsContent value="members">
            <Typography variant="label" className="text-foreground-emphasis">
              Team members
            </Typography>
            <Typography
              variant="caption"
              className="text-foreground-muted mt-1 block"
            >
              Manage workspace roles, invites, and access permissions.
            </Typography>
          </TabsContent>
          <TabsContent value="settings">
            <Typography variant="label" className="text-foreground-emphasis">
              Workspace settings
            </Typography>
            <Typography
              variant="caption"
              className="text-foreground-muted mt-1 block"
            >
              Adjust naming, default visibility, and notification preferences.
            </Typography>
          </TabsContent>
        </div>
      </Tabs>
    </Card>
  );
}

const meta = preview.meta({
  ...title("navigation", "tabs", "Base"),
  component: Tabs,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default line tabs"
      title="Tabs playground"
      description="Accessible tabbed navigation built on Radix UI Tabs supporting line, pills, and vertical layouts with keyboard arrow switching."
      specs={["line", "pills", "vertical", "sm / md / lg"]}
      surface="ambient"
      align="stretch"
      height="medium"
    >
      <div className="mx-auto w-full max-w-2xl">
        <TabsDemo variant="line" />
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Underline indicator"
        title="Line Tabs"
        description="Minimal bottom-ruled tabs suited for full-width page headers and detail views."
        specs={["variant='line'", "disabled tab"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <TabsDemo variant="line" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Segmented inset pills"
        title="Pills Tabs"
        description="Compact inset track elevating the active tab on a crisp card surface."
        specs={["variant='pills'", "bg-inset track"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <TabsDemo variant="pills" />
      </Stage>

      <Stage
        category="Variants"
        subtitle="Sidebar orientation"
        title="Vertical Tabs"
        description="Vertical navigation column paired with a flexible content panel beside it."
        specs={["variant='vertical'", "orientation='vertical'"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <TabsDemo variant="vertical" />
      </Stage>
    </div>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Proportional heights"
      title="Tabs sizes"
      description="Compare sm, md, and lg sizing tiers using the pills variant."
      specs={["sm", "md", "lg"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-6">
        {SIZES.map((size) => (
          <div key={size} className="flex flex-col gap-2">
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              size=&apos;{size}&apos;
            </Typography>
            <TabsDemo variant="pills" size={size} />
          </div>
        ))}
      </div>
    </Stage>
  ),
});
