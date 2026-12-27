import { type HeroShape, ShapeHero } from "../../effects/shape-hero";
import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

const CUSTOM_SHAPES: HeroShape[] = [
  {
    id: "tokens",
    content: "Tokens",
    className:
      "h-12 px-6 text-sm font-medium bg-primary text-primary-foreground",
  },
  {
    id: "aria",
    content: "ARIA",
    className:
      "h-12 px-6 text-sm font-medium border border-line bg-card text-card-foreground",
  },
  { id: "dot-a", className: "size-12 bg-cyan text-cyan-foreground" },
  {
    id: "motion",
    content: "Motion",
    className:
      "h-12 px-6 text-sm font-medium border border-line bg-section text-section-foreground",
  },
  {
    id: "rtl",
    content: "RTL",
    className: "h-12 px-6 text-sm font-medium bg-violet text-violet-foreground",
  },
  {
    id: "dot-b",
    className: "size-14 border border-line bg-card text-card-foreground",
  },
  {
    id: "radix",
    content: "Radix",
    className:
      "h-12 px-6 text-sm font-medium border border-line bg-card text-card-foreground",
  },
];

const meta = preview.meta({
  ...title("layout", "background", "Effects", "shape-hero"),
  component: ShapeHero,
  tags: ["autodocs"],
  args: {
    as: "h2",
    title: "Components with a little gravity",
    description:
      "Interactive surfaces with gentle physics. Grab a shape and throw it.",
    fill: 0.3,
  },
  argTypes: {
    as: { control: "inline-radio", options: ["h1", "h2", "h3", "p"] },
    title: { control: "text" },
    description: { control: "text" },
    fill: { control: { type: "range", min: 0.1, max: 0.6, step: 0.05 } },
    eyebrow: { control: false },
    actions: { control: false },
    shapes: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="border-line overflow-hidden rounded-xl border">
      <ShapeHero
        {...args}
        className="h-120 min-h-0 pt-12 pb-12"
        eyebrow={
          <Badge variant="tint" color="primary" size="xs">
            Drag & toss
          </Badge>
        }
      />
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Rigid-body capsule physics"
        title="ShapeHero default composition"
        description="Capsules drop with gravity, stack smoothly, and can be dragged or thrown. Under prefers-reduced-motion, the pile pre-settles immediately."
        specs={["rigid-body physics", "pointer drag", "prefers-reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <ShapeHero className="h-120 min-h-0 pt-12 pb-12" as="h2" />
        </div>
      </Stage>

      <Stage
        category="Customization"
        subtitle="Custom shapes & density"
        title="Custom token-styled capsule sets"
        description="Pass any array of HeroShape descriptors with semantic surface and accent classes."
        specs={["shapes", "fill", "eyebrow", "actions"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          <div className="border-line overflow-hidden rounded-lg border">
            <ShapeHero
              className="h-80 min-h-0 pt-8 pb-8"
              as="h3"
              title="Custom stack"
              description="Semantic role pills."
              actions={null}
              shapes={CUSTOM_SHAPES}
              fill={0.4}
            />
          </div>
          <div className="border-line overflow-hidden rounded-lg border">
            <ShapeHero
              className="h-80 min-h-0 pt-8 pb-8"
              as="h3"
              title="Minimal fill"
              description="Low fill cap (0.15)."
              actions={null}
              fill={0.15}
            />
          </div>
        </Matrix>
      </Stage>
    </div>
  ),
});
