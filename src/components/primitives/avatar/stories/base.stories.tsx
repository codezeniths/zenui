import { User } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarImage,
  type AvatarSize,
  type AvatarStatusType,
} from "../index";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

const SIZES: ReadonlyArray<AvatarSize> = ["xs", "sm", "md", "lg", "xl", "2xl"];
const STATUSES: ReadonlyArray<AvatarStatusType> = [
  "online",
  "busy",
  "away",
  "offline",
];

const ELENA_PORTRAIT =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80";
const MARCUS_PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80";
const GROUP_A1_PORTRAIT =
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80";
const GROUP_A2_PORTRAIT =
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80";
const GROUP_A3_PORTRAIT =
  "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=80";

const meta = preview.meta({
  ...title("primitives", "avatar", "Base"),
  component: Avatar,
  args: {
    size: "md",
    shape: "circle",
    status: undefined,
  },
  argTypes: {
    size: {
      control: "select",
      options: [...SIZES],
      description:
        "Scale from micro-avatar (xs: 20px) to hero portrait (2xl: 64px)",
    },
    shape: {
      control: "radio",
      options: ["circle", "square"],
      description: "Border radius geometry",
    },
    status: {
      control: "select",
      options: [undefined, ...STATUSES],
      description: "Real-time user presence state indicator",
    },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Interactive Avatar Playground"
      description="Configure dimensions, corner geometry, and live status presence using the controls below."
      specs={[
        `size='${args.size ?? "md"}'`,
        `shape='${args.shape ?? "circle"}'`,
        `status='${args.status ?? "none"}'`,
      ]}
      surface="ambient"
      height="medium"
    >
      <Avatar size={args.size} shape={args.shape} status={args.status}>
        <AvatarImage src={ELENA_PORTRAIT} alt="Elena Rostova" />
        <AvatarFallback>ER</AvatarFallback>
      </Avatar>
    </Stage>
  ),
});

export const Sizes = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Scales"
      subtitle="Size ladder"
      title="Dimensional Size Scale (xs to 2xl)"
      description="Consistent dimensional scale from compact inline table mentions to prominent user profile avatars."
      specs={[
        "xs: 20px",
        "sm: 24px",
        "md: 32px",
        "lg: 40px",
        "xl: 48px",
        "2xl: 64px",
      ]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-end justify-center gap-6">
        {SIZES.map((s) => (
          <div key={s} className="flex flex-col items-center gap-2">
            <Avatar size={s}>
              <AvatarImage src={MARCUS_PORTRAIT} alt="Marcus Vance" />
              <AvatarFallback>MV</AvatarFallback>
            </Avatar>
            <Typography
              as="span"
              className="text-foreground-muted font-mono text-xs uppercase"
            >
              {s}
            </Typography>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const ShapesAndFallbacks = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Anatomy"
      subtitle="Geometry & recovery"
      title="Shape Geometry & Fallbacks"
      description="Circle (rounded-full) for people and contacts; Square (rounded-xl) for organizations, workspaces, and bots. Displays initials or default glyph when images fail to load."
      specs={["shape='circle'", "shape='square'"]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        <div className="flex items-center gap-3">
          <Avatar size="lg" shape="circle">
            <AvatarImage src="invalid-broken-url.jpg" alt="Broken User" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5 text-xs">
            <Typography
              as="p"
              variant="text"
              className="text-foreground font-semibold"
            >
              Initials Fallback
            </Typography>
            <Typography
              as="p"
              variant="text"
              className="text-foreground-muted font-mono text-xs"
            >
              shape=&apos;circle&apos;
            </Typography>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Avatar size="lg" shape="square">
            <AvatarFallback>
              <User
                aria-hidden="true"
                className="text-foreground-muted size-5"
              />
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-0.5 text-xs">
            <Typography
              as="p"
              variant="text"
              className="text-foreground font-semibold"
            >
              Icon Fallback
            </Typography>
            <Typography
              as="p"
              variant="text"
              className="text-foreground-muted font-mono text-xs"
            >
              shape=&apos;square&apos;
            </Typography>
          </div>
        </div>
      </div>
    </Stage>
  ),
});

export const PresenceStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Presence Monitoring"
      subtitle="Live availability"
      title="Presence & Status Indicators"
      description="Integrated status dots with high-contrast surface ring separations for active user presence states."
      specs={[
        "online: bg-success",
        "busy: bg-destructive",
        "away: bg-warning",
        "offline: bg-foreground-faint",
      ]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-wrap items-center justify-center gap-8">
        {STATUSES.map((st) => (
          <div key={st} className="flex items-center gap-3">
            <Avatar size="lg" status={st}>
              <AvatarFallback>{st.slice(0, 2).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col gap-0.5 text-xs">
              <Typography
                as="p"
                variant="text"
                className="text-foreground font-semibold capitalize"
              >
                {st}
              </Typography>
              <Typography
                as="p"
                variant="text"
                className="text-foreground-muted font-mono text-xs"
              >
                status=&apos;{st}&apos;
              </Typography>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const AvatarGroups = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Compound Layouts"
      subtitle="Overflow clustering"
      title="Avatar Cluster Group with Dynamic Overflow"
      description="Stacks avatars with optical surface rings, supporting max truncation with an automated excess pill."
      specs={["<AvatarGroup max={4}>..."]}
      surface="ambient"
      height="fit"
    >
      <div className="flex flex-col items-center gap-2">
        <Typography
          as="span"
          className="text-foreground-muted font-mono text-xs"
        >
          Active Contributors (max=4):
        </Typography>
        <AvatarGroup max={4} size="md">
          <Avatar>
            <AvatarImage src={GROUP_A1_PORTRAIT} alt="A1" />
            <AvatarFallback>A1</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={GROUP_A2_PORTRAIT} alt="A2" />
            <AvatarFallback>A2</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarImage src={GROUP_A3_PORTRAIT} alt="A3" />
            <AvatarFallback>A3</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>SD</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>CL</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>TW</AvatarFallback>
          </Avatar>
        </AvatarGroup>
      </div>
    </Stage>
  ),
});
