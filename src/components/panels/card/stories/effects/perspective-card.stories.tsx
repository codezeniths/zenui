import { Matrix, Stage } from "#storybook/kit";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";
import { Typography } from "#components/primitives/typography";

import {
  CardBody,
  CardItem,
  PerspectiveCard,
  PerspectiveCardContent,
  PerspectiveCardDescription,
  PerspectiveCardFooter,
  PerspectiveCardHeader,
  PerspectiveCardTitle,
} from "../../effects/perspective-card";

const CARD_SIZES = ["sm", "md", "lg"] as const;
const CARD_VARIANTS = ["default", "elevated", "outline"] as const;

const meta = preview.meta({
  ...title("panels", "card", "Effects", "perspective-card"),
  component: PerspectiveCard,
  tags: ["autodocs"],
  args: {
    className: "w-full max-w-md",
  },
  argTypes: {
    className: { control: "text" },
    containerClassName: { control: "text" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Effects"
      subtitle="PerspectiveCard"
      title="Interactive Playground"
      description="Hover across the card to tilt the stage and lift individual CardItem children along separate Z planes."
      specs={[
        "zen-card-perspective-1000",
        "zen-card-preserve-3d",
        "Z-axis layers",
      ]}
      surface="ambient"
      align="center"
      height="fit"
    >
      <PerspectiveCard {...args} containerClassName="py-2 w-full">
        <CardBody variant="elevated" className="w-full">
          <PerspectiveCardHeader translateZ={30}>
            <div className="flex w-full items-center justify-between gap-2">
              <PerspectiveCardTitle translateZ={50}>
                Floating layer card
              </PerspectiveCardTitle>
              <CardItem translateZ={40}>
                <Badge variant="tint" color="primary" size="sm">
                  3D Depth
                </Badge>
              </CardItem>
            </div>
            <PerspectiveCardDescription translateZ={60}>
              Each child floats at its own translateZ offset on hover.
            </PerspectiveCardDescription>
          </PerspectiveCardHeader>
          <PerspectiveCardContent translateZ={45}>
            <div className="border-line bg-card-inset rounded-lg border p-4">
              <Typography variant="subtext" color="muted">
                Direct DOM transforms keep hover tracking snappy without React
                re-renders on pointer move.
              </Typography>
            </div>
          </PerspectiveCardContent>
          <PerspectiveCardFooter translateZ={25}>
            <Typography variant="fineprint" color="muted">
              Reduced-motion flattens all offsets to 0.
            </Typography>
            <Badge variant="surface" size="xs">
              Z: 25–60px
            </Badge>
          </PerspectiveCardFooter>
        </CardBody>
      </PerspectiveCard>
    </Stage>
  ),
});

export const Showcase = meta.story({
  tags: ["!test"],
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex flex-col gap-6">
      <Stage
        category="Base"
        subtitle="Default hero"
        title="Composable 3D Depth Stack"
        description="Nest PerspectiveCardHeader, Title, Description, Content, and Footer inside CardBody to build multi-plane hover cards."
        specs={["data-effect=perspective-card", "reduced-motion safe"]}
        surface="ambient"
        align="center"
        height="fit"
      >
        <PerspectiveCard className="w-full max-w-lg" containerClassName="py-2">
          <CardBody variant="elevated" className="w-full">
            <PerspectiveCardHeader translateZ={35}>
              <div className="flex w-full items-center justify-between gap-2">
                <PerspectiveCardTitle translateZ={55}>
                  Spatial workspace
                </PerspectiveCardTitle>
                <CardItem translateZ={45}>
                  <Badge variant="tint" color="indigo" size="sm">
                    Layered
                  </Badge>
                </CardItem>
              </div>
              <PerspectiveCardDescription translateZ={65}>
                Uses `.zen-card-perspective-1000` and `.zen-card-preserve-3d`
                from card.css.
              </PerspectiveCardDescription>
            </PerspectiveCardHeader>
            <PerspectiveCardContent translateZ={50}>
              <div className="border-line bg-card-inset rounded-lg border p-4">
                <Typography variant="subtext" color="muted">
                  Composable slots allow badges, media, and actions to lift
                  independently during inspection.
                </Typography>
              </div>
            </PerspectiveCardContent>
            <PerspectiveCardFooter translateZ={30}>
              <Typography variant="fineprint" family="mono" color="muted">
                translateZ(25..65)
              </Typography>
              <Badge variant="tint" color="emerald" size="xs">
                Composable
              </Badge>
            </PerspectiveCardFooter>
          </CardBody>
        </PerspectiveCard>
      </Stage>

      <Stage
        category="Scale"
        subtitle="Sizes & variants"
        title="CardBody Sizes & Base Variants"
        description="CardBody reuses base cardVariants directly so spacing and elevation match standard cards."
        specs={["sm / md / lg", "default / elevated / outline"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
          <Matrix columns={3}>
            {CARD_SIZES.map((size) => (
              <PerspectiveCard
                key={size}
                className="w-full"
                containerClassName="py-0"
              >
                <CardBody size={size} className="w-full">
                  <PerspectiveCardHeader>
                    <PerspectiveCardTitle>Size {size}</PerspectiveCardTitle>
                    <PerspectiveCardDescription>
                      CardBody density
                    </PerspectiveCardDescription>
                  </PerspectiveCardHeader>
                </CardBody>
              </PerspectiveCard>
            ))}
          </Matrix>

          <Matrix columns={3}>
            {CARD_VARIANTS.map((variant) => (
              <PerspectiveCard
                key={variant}
                className="w-full"
                containerClassName="py-0"
              >
                <CardBody variant={variant} className="w-full">
                  <PerspectiveCardHeader>
                    <PerspectiveCardTitle className="capitalize">
                      {variant}
                    </PerspectiveCardTitle>
                    <PerspectiveCardDescription>
                      Base variant
                    </PerspectiveCardDescription>
                  </PerspectiveCardHeader>
                </CardBody>
              </PerspectiveCard>
            ))}
          </Matrix>
        </div>
      </Stage>
    </div>
  ),
});
