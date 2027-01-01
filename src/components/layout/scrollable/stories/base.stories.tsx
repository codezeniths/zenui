import { ScrollArea, ScrollBar } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Separator } from "#components/primitives/separator";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const ITEMS = Array.from({ length: 14 }, (_, i) => ({
  id: `item-${i + 1}`,
  name: `Token preset ${i + 1}`,
  tag: i % 3 === 0 ? "surface" : i % 3 === 1 ? "color" : "motion",
}));

const meta = preview.meta({
  ...title("layout", "scrollable", "Base"),
  component: ScrollArea,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="ScrollArea playground"
      description="Custom-styled cross-browser scroll container built on Radix UI ScrollArea with vertical and horizontal ScrollBar rails."
      specs={["vertical", "horizontal", "ScrollBar"]}
      surface="section"
      height="medium"
    >
      <ScrollArea className="border-line bg-card h-56 w-full max-w-sm rounded-xl border">
        <div className="p-4">
          {ITEMS.map((item, idx) => (
            <div key={item.id}>
              <div className="flex items-center justify-between gap-2 py-1">
                <Typography variant="subtext">{item.name}</Typography>
                <Badge variant="surface" size="xs" className="font-mono">
                  {item.tag}
                </Badge>
              </div>
              {idx < ITEMS.length - 1 ? <Separator className="my-1.5" /> : null}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Stage>
  ),
});

export const Orientations = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Vertical & horizontal axes"
      title="Scrollable orientations"
      description="Support vertical feeds or horizontal strips with custom ScrollBar rails."
      specs={["orientation='vertical'", "orientation='horizontal'"]}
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
          <div className="flex items-baseline justify-between">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Vertical list
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              vertical
            </Typography>
          </div>
          <ScrollArea className="border-line bg-card h-44 w-full rounded-xl border p-4">
            <div className="space-y-2">
              {ITEMS.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="border-line bg-section flex items-center justify-between rounded-lg border px-3 py-2"
                >
                  <Typography variant="caption">{item.name}</Typography>
                  <Badge variant="surface" size="xs" className="font-mono">
                    {item.tag}
                  </Badge>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between">
            <Typography
              as="span"
              className="text-foreground text-sm font-medium"
            >
              Horizontal strip
            </Typography>
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              horizontal
            </Typography>
          </div>
          <ScrollArea className="border-line bg-card h-44 w-full rounded-xl border p-4 whitespace-nowrap">
            <div className="flex w-max gap-3 pb-2">
              {ITEMS.slice(0, 10).map((item) => (
                <div
                  key={item.id}
                  className="border-line bg-section flex h-28 w-36 shrink-0 flex-col justify-between rounded-lg border p-3.5"
                >
                  <Badge
                    variant="surface"
                    size="xs"
                    className="w-fit font-mono"
                  >
                    {item.tag}
                  </Badge>
                  <Typography variant="caption">{item.name}</Typography>
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      </Grid>
    </Stage>
  ),
});
