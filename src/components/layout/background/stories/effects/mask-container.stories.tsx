import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import { MaskContainer } from "../../effects/mask-container";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

const meta = preview.meta({
  ...title("layout", "background", "Effects", "mask-container"),
  component: MaskContainer,
  tags: ["autodocs"],
  args: {
    size: 32,
    revealSize: 360,
    revealClassName: "bg-primary text-primary-foreground",
  },
  argTypes: {
    size: { control: { type: "range", min: 0, max: 120, step: 4 } },
    revealSize: { control: { type: "range", min: 100, max: 720, step: 20 } },
    maskImage: { control: "text" },
    revealClassName: { control: "text" },
    children: { control: false },
    revealText: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <div className="border-line overflow-hidden rounded-xl border">
      <MaskContainer
        {...args}
        className="h-96 min-h-0"
        revealText={
          <div className="flex flex-col items-center gap-2">
            <Badge variant="outline" size="xs">
              Revealed layer
            </Badge>
            <Typography variant="h2">Clarity under the surface</Typography>
          </div>
        }
      >
        <div className="flex flex-col items-center gap-2">
          <Badge variant="tint" color="primary" size="xs">
            Hover to inspect
          </Badge>
          <Typography variant="h2" color="muted">
            Move your pointer across
          </Typography>
        </div>
      </MaskContainer>
    </div>
  ),
});

export const Showcase = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Effects"
        subtitle="Cursor-tracking aperture"
        title="MaskContainer hero reveal"
        description="Hover anywhere inside the container to expand the circular aperture and reveal layered copy."
        specs={["CSS mask-position", "motion", "prefers-reduced-motion"]}
        surface="ambient"
        align="stretch"
        height="fit"
      >
        <div className="border-line overflow-hidden rounded-xl border">
          <MaskContainer
            className="h-80 min-h-0"
            revealSize={420}
            revealText={
              <Typography variant="h2">Semantic tokens, zero hacks</Typography>
            }
          >
            <Typography variant="h2" color="muted">
              Hover to reveal the principle
            </Typography>
          </MaskContainer>
        </div>
      </Stage>

      <Stage
        category="Roles"
        subtitle="Custom reveal surfaces"
        title="Reveal layer color presets"
        description="Override revealClassName with any semantic background/foreground token pair."
        specs={["revealClassName", "token pairs"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={2}>
          {[
            {
              label: "Primary",
              cls: "bg-primary text-primary-foreground",
              size: 220,
            },
            {
              label: "Secondary",
              cls: "bg-secondary text-secondary-foreground",
              size: 220,
            },
            { label: "Cyan", cls: "bg-cyan text-cyan-foreground", size: 220 },
            {
              label: "Violet",
              cls: "bg-violet text-violet-foreground",
              size: 220,
            },
          ].map((preset) => (
            <div
              key={preset.label}
              className="border-line overflow-hidden rounded-lg border"
            >
              <MaskContainer
                className="h-44 min-h-0"
                revealSize={preset.size}
                revealClassName={preset.cls}
                revealText={
                  <Typography variant="h3">{preset.label}</Typography>
                }
              >
                <Typography variant="h3" color="muted">
                  {preset.label} aperture
                </Typography>
              </MaskContainer>
            </div>
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});
