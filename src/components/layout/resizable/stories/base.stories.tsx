import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const meta = preview.meta({
  ...title("layout", "resizable", "Base"),
  component: ResizablePanelGroup,
  args: {
    direction: "horizontal",
  },
  argTypes: {
    direction: { control: "select", options: ["horizontal", "vertical"] },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Resizable playground"
      description="Keyboard and pointer resizable split panels supporting horizontal and vertical directions with optional drag handles."
      specs={["horizontal / vertical", "withHandle", "keyboard resize"]}
      surface="section"
      align="stretch"
      height="medium"
    >
      <div className="border-line bg-card mx-auto h-52 w-full max-w-3xl overflow-hidden rounded-xl border">
        <ResizablePanelGroup {...args}>
          <ResizablePanel defaultSize={38} minSize={20}>
            <div className="bg-section flex h-full flex-col items-center justify-center gap-1 p-4">
              <Typography variant="label">Explorer</Typography>
              <Badge variant="surface" size="xs" className="font-mono">
                38%
              </Badge>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize={62} minSize={20}>
            <div className="flex h-full flex-col items-center justify-center gap-1 p-4">
              <Typography variant="label">Workspace</Typography>
              <Badge
                variant="tint"
                color="primary"
                size="xs"
                className="font-mono"
              >
                62%
              </Badge>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </Stage>
  ),
});

export const OrientationsAndNested = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Vertical & nested panes"
      title="Resizable orientations and nested splits"
      description="Combine horizontal and vertical panel groups to compose multi-pane workbench layouts with accessible drag handles."
      specs={["vertical split", "nested 3-pane"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-5xl grid-cols-1 md:grid-cols-2"
      >
        <div className="flex flex-col gap-2.5">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Vertical split
          </Typography>
          <div className="border-line bg-card h-56 w-full overflow-hidden rounded-xl border">
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={50}>
                <div className="flex h-full items-center justify-center p-4">
                  <Typography variant="caption">Top pane</Typography>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
              <ResizablePanel defaultSize={50}>
                <div className="bg-section flex h-full items-center justify-center p-4">
                  <Typography variant="caption">Bottom pane</Typography>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Typography as="span" className="text-foreground text-sm font-medium">
            Nested 3-pane layout
          </Typography>
          <div className="border-line bg-card h-56 w-full overflow-hidden rounded-xl border">
            <ResizablePanelGroup direction="horizontal">
              <ResizablePanel defaultSize={35}>
                <div className="bg-sidebar flex h-full items-center justify-center p-4">
                  <Typography variant="caption">Sidebar</Typography>
                </div>
              </ResizablePanel>
              <ResizableHandle />
              <ResizablePanel defaultSize={65}>
                <ResizablePanelGroup direction="vertical">
                  <ResizablePanel defaultSize={55}>
                    <div className="flex h-full items-center justify-center p-4">
                      <Typography variant="caption">Editor</Typography>
                    </div>
                  </ResizablePanel>
                  <ResizableHandle withHandle />
                  <ResizablePanel defaultSize={45}>
                    <div className="bg-section flex h-full items-center justify-center p-4">
                      <Typography variant="caption">Console</Typography>
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </ResizablePanel>
            </ResizablePanelGroup>
          </div>
        </div>
      </Grid>
    </Stage>
  ),
});
