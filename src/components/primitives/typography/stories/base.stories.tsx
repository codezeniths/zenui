import {
  Blockquote,
  Caption,
  Code,
  DEFAULT_TAG_MAP,
  Display,
  Fineprint,
  H1,
  H2,
  H3,
  H4,
  H5,
  H6,
  Kbd,
  Label,
  Lead,
  Paragraph,
  Subtext,
  Text,
  type TextTag,
  Typography,
  type TypographyColor,
  type TypographyFamily,
} from "../index";
import { Frame, Matrix, Stage, StageItem } from "../../../../storybook/kit";
import { fixtures } from "../../../../storybook/fixtures";
import preview from "#.storybook/preview";
import type { ReactNode } from "react";

import { title } from "../../../../storybook/title";

import { Grid } from "#components/layout/grid";

const copy = fixtures.typography;

interface ScaleTierRow {
  tier: string;
  token: string;
  metrics: string;
  tag: string;
  render: () => ReactNode;
}

const SCALE_TIERS: ReadonlyArray<ScaleTierRow> = [
  {
    tier: "Display",
    token: "--text-display",
    metrics: "clamp(2.75rem, 2.2rem + 2.5vw, 4.5rem) · lh 1.05",
    tag: "<h1 />",
    render: () => <Display>{copy.tierSamples.display}</Display>,
  },
  {
    tier: "Heading 1",
    token: "--text-h1",
    metrics: "clamp(2.375rem, 2.1rem + 1.4vw, 3.25rem) · lh 1.1",
    tag: "<h1 />",
    render: () => <H1>{copy.tierSamples.h1}</H1>,
  },
  {
    tier: "Heading 2",
    token: "--text-h2",
    metrics: "clamp(2rem, 1.8rem + 1vw, 2.625rem) · lh 1.15",
    tag: "<h2 />",
    render: () => <H2>{copy.tierSamples.h2}</H2>,
  },
  {
    tier: "Heading 3",
    token: "--text-h3",
    metrics: "clamp(1.75rem, 1.6rem + 0.6vw, 2.125rem) · lh 1.2",
    tag: "<h3 />",
    render: () => <H3>{copy.tierSamples.h3}</H3>,
  },
  {
    tier: "Heading 4",
    token: "--text-h4",
    metrics: "clamp(1.5rem, 1.4rem + 0.4vw, 1.75rem) · lh 1.25",
    tag: "<h4 />",
    render: () => <H4>{copy.tierSamples.h4}</H4>,
  },
  {
    tier: "Heading 5",
    token: "--text-h5",
    metrics: "clamp(1.25rem, 1.2rem + 0.3vw, 1.375rem) · lh 1.3",
    tag: "<h5 />",
    render: () => <H5>{copy.tierSamples.h5}</H5>,
  },
  {
    tier: "Heading 6",
    token: "--text-h6",
    metrics: "1.125rem (18px) · lh 1.45",
    tag: "<h6 />",
    render: () => <H6>{copy.tierSamples.h6}</H6>,
  },
  {
    tier: "Lead",
    token: "--text-lead",
    metrics: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem) · lh 1.4",
    tag: "<p />",
    render: () => <Lead>{copy.tierSamples.lead}</Lead>,
  },
  {
    tier: "Paragraph",
    token: "--text-p",
    metrics: "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem) · lh 1.5",
    tag: "<p />",
    render: () => <Paragraph>{copy.tierSamples.paragraph}</Paragraph>,
  },
  {
    tier: "Prose",
    token: "--text-p (font-sans)",
    metrics: "clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem) · lh 1.5",
    tag: "<p />",
    render: () => (
      <Typography variant="prose">{copy.tierSamples.prose}</Typography>
    ),
  },
  {
    tier: "Subtext",
    token: "--text-subtext",
    metrics: "0.875rem (14px) · lh 1.43",
    tag: "<span />",
    render: () => <Subtext>{copy.tierSamples.subtext}</Subtext>,
  },
  {
    tier: "Label",
    token: "--text-label",
    metrics: "0.875rem (14px) · lh 1.43 · weight 500",
    tag: "<label />",
    render: () => <Label>{copy.tierSamples.label}</Label>,
  },
  {
    tier: "Caption",
    token: "--text-caption",
    metrics: "0.8125rem (13px) · lh 1.4",
    tag: "<span />",
    render: () => <Caption>{copy.tierSamples.caption}</Caption>,
  },
  {
    tier: "Fineprint",
    token: "--text-fineprint",
    metrics: "clamp(0.6875rem, 0.67rem + 0.1vw, 0.75rem) · lh 1.4",
    tag: "<small />",
    render: () => <Fineprint>{copy.tierSamples.fineprint}</Fineprint>,
  },
  {
    tier: "Text",
    token: "inherited",
    metrics: "inherits surrounding size and ink",
    tag: "<span />",
    render: () => <Text>{copy.tierSamples.text}</Text>,
  },
  {
    tier: "Data (Tabular)",
    token: "--text-label (font-mono)",
    metrics: "0.875rem (14px) · lh 1.43 · font-mono",
    tag: "<span />",
    render: () => (
      <Typography variant="data" color="primary-ink" weight="semibold">
        {copy.tierSamples.data}
      </Typography>
    ),
  },
  {
    tier: "Code",
    token: "--text-subtext (font-mono)",
    metrics: "0.875rem (14px) · bg-inset · border-line",
    tag: "<code />",
    render: () => <Code>{copy.tierSamples.code}</Code>,
  },
  {
    tier: "Keyboard (Kbd)",
    token: "--text-kbd (font-mono)",
    metrics: "0.75rem (12px) · lh 1.333 · weight 500",
    tag: "<kbd />",
    render: () => (
      <div className="flex items-center gap-1.5">
        <Kbd>Ctrl</Kbd>
        <Typography variant="caption" color="subtle">
          +
        </Typography>
        <Kbd>K</Kbd>
        <Typography variant="caption" color="muted" className="ml-2">
          {copy.kbdHint}
        </Typography>
      </div>
    ),
  },
  {
    tier: "Blockquote",
    token: "--text-lead (font-serif italic)",
    metrics: "clamp(1.125rem, 1.05rem + 0.3vw, 1.25rem) · border-primary",
    tag: "<blockquote />",
    render: () => (
      <Blockquote cite={copy.quoteCite}>
        {copy.tierSamples.blockquote}
      </Blockquote>
    ),
  },
];

const NEUTRAL_FOREGROUNDS: ReadonlyArray<{
  label: string;
  token: string;
  tone: TypographyColor;
  description: string;
  disabled?: boolean;
}> = [
  {
    label: "Emphasis / heading",
    token: "--foreground-emphasis",
    tone: "heading",
    description: copy.neutralDescriptions.heading,
  },
  {
    label: "Default / base",
    token: "--foreground",
    tone: "base",
    description: copy.neutralDescriptions.base,
  },
  {
    label: "Muted",
    token: "--foreground-muted",
    tone: "muted",
    description: copy.neutralDescriptions.muted,
  },
  {
    label: "Subtle",
    token: "--foreground-subtle",
    tone: "subtle",
    description: copy.neutralDescriptions.subtle,
  },
  {
    label: "Faint / disabled",
    token: "--foreground-faint",
    tone: "disabled",
    description: copy.neutralDescriptions.disabled,
    disabled: true,
  },
];

interface ColorRoleCard {
  role: string;
  ink: TypographyColor;
  inkMuted: TypographyColor;
  inkSubtle: TypographyColor;
  foreground: TypographyColor;
  solidBarClass: string;
}

const BRAND_AND_STATUS_ROLES: ReadonlyArray<ColorRoleCard> = [
  {
    role: "primary",
    ink: "primary-ink",
    inkMuted: "primary-ink-muted",
    inkSubtle: "primary-ink-subtle",
    foreground: "primary-foreground",
    solidBarClass: "bg-primary",
  },
  {
    role: "secondary",
    ink: "secondary-ink",
    inkMuted: "secondary-ink-muted",
    inkSubtle: "secondary-ink-subtle",
    foreground: "secondary-foreground",
    solidBarClass: "bg-secondary",
  },
  {
    role: "success",
    ink: "success-ink",
    inkMuted: "success-ink-muted",
    inkSubtle: "success-ink-subtle",
    foreground: "success-foreground",
    solidBarClass: "bg-success",
  },
  {
    role: "warning",
    ink: "warning-ink",
    inkMuted: "warning-ink-muted",
    inkSubtle: "warning-ink-subtle",
    foreground: "warning-foreground",
    solidBarClass: "bg-warning",
  },
  {
    role: "info",
    ink: "info-ink",
    inkMuted: "info-ink-muted",
    inkSubtle: "info-ink-subtle",
    foreground: "info-foreground",
    solidBarClass: "bg-info",
  },
  {
    role: "destructive",
    ink: "destructive-ink",
    inkMuted: "destructive-ink-muted",
    inkSubtle: "destructive-ink-subtle",
    foreground: "destructive-foreground",
    solidBarClass: "bg-destructive",
  },
];

const CATEGORICAL_ROLES: ReadonlyArray<ColorRoleCard> = [
  {
    role: "rose",
    ink: "rose-ink",
    inkMuted: "rose-ink-muted",
    inkSubtle: "rose-ink-subtle",
    foreground: "rose-foreground",
    solidBarClass: "bg-rose",
  },
  {
    role: "orange",
    ink: "orange-ink",
    inkMuted: "orange-ink-muted",
    inkSubtle: "orange-ink-subtle",
    foreground: "orange-foreground",
    solidBarClass: "bg-orange",
  },
  {
    role: "amber",
    ink: "amber-ink",
    inkMuted: "amber-ink-muted",
    inkSubtle: "amber-ink-subtle",
    foreground: "amber-foreground",
    solidBarClass: "bg-amber",
  },
  {
    role: "gold",
    ink: "gold-ink",
    inkMuted: "gold-ink-muted",
    inkSubtle: "gold-ink-subtle",
    foreground: "gold-foreground",
    solidBarClass: "bg-gold",
  },
  {
    role: "olive",
    ink: "olive-ink",
    inkMuted: "olive-ink-muted",
    inkSubtle: "olive-ink-subtle",
    foreground: "olive-foreground",
    solidBarClass: "bg-olive",
  },
  {
    role: "emerald",
    ink: "emerald-ink",
    inkMuted: "emerald-ink-muted",
    inkSubtle: "emerald-ink-subtle",
    foreground: "emerald-foreground",
    solidBarClass: "bg-emerald",
  },
  {
    role: "teal",
    ink: "teal-ink",
    inkMuted: "teal-ink-muted",
    inkSubtle: "teal-ink-subtle",
    foreground: "teal-foreground",
    solidBarClass: "bg-teal",
  },
  {
    role: "cyan",
    ink: "cyan-ink",
    inkMuted: "cyan-ink-muted",
    inkSubtle: "cyan-ink-subtle",
    foreground: "cyan-foreground",
    solidBarClass: "bg-cyan",
  },
  {
    role: "indigo",
    ink: "indigo-ink",
    inkMuted: "indigo-ink-muted",
    inkSubtle: "indigo-ink-subtle",
    foreground: "indigo-foreground",
    solidBarClass: "bg-indigo",
  },
  {
    role: "violet",
    ink: "violet-ink",
    inkMuted: "violet-ink-muted",
    inkSubtle: "violet-ink-subtle",
    foreground: "violet-foreground",
    solidBarClass: "bg-violet",
  },
  {
    role: "fuchsia",
    ink: "fuchsia-ink",
    inkMuted: "fuchsia-ink-muted",
    inkSubtle: "fuchsia-ink-subtle",
    foreground: "fuchsia-foreground",
    solidBarClass: "bg-fuchsia",
  },
];

const FONT_FAMILIES: ReadonlyArray<{
  family: TypographyFamily;
  label: string;
  token: string;
  purpose: string;
  sample: string;
}> = [
  {
    family: "sans",
    label: "Sans-serif (font-sans)",
    token: "--font-sans",
    purpose: "Primary interface controls, headings, and body reading copy.",
    sample: copy.pangram,
  },
  {
    family: "serif",
    label: "Serif (font-serif)",
    token: "--font-serif",
    purpose: "Editorial headlines, pull quotes, and typographic contrast.",
    sample: copy.pangram,
  },
  {
    family: "mono",
    label: "Monospace (font-mono)",
    token: "--font-mono",
    purpose:
      "Code snippets, keyboard badges, identifiers, and tabular metrics.",
    sample: copy.monoSample,
  },
];

function ColorRoleTile({ item }: { item: ColorRoleCard }) {
  return (
    <div className="border-line bg-card overflow-hidden rounded-xl border">
      <Grid cols="none" gap="none" className="bg-card gap-1.5 p-4">
        <Typography variant="h6" color={item.ink}>
          {item.role}
        </Typography>
        <Typography variant="label" color={item.ink}>
          {item.ink}
        </Typography>
        <Typography variant="subtext" color={item.inkMuted}>
          {item.inkMuted}
        </Typography>
        <Typography variant="caption" color={item.inkSubtle}>
          {item.inkSubtle}
        </Typography>
      </Grid>
      <div
        className={[
          "border-line border-t px-4 py-2.5",
          item.solidBarClass,
        ].join(" ")}
      >
        <Typography variant="label" color={item.foreground}>
          {item.foreground}
        </Typography>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("primitives", "typography", "Base"),
  component: Typography,
  args: {
    children: copy.pangram,
    variant: "paragraph",
    family: "sans",
    weight: "normal",
    align: "left",
    truncate: "none",
    transform: "none",
    italic: false,
    underline: "none",
  },
  argTypes: {
    variant: {
      control: "select",
      options: Object.keys(DEFAULT_TAG_MAP),
    },
    color: {
      control: "select",
      options: [
        "heading",
        "base",
        "muted",
        "subtle",
        "disabled",
        "inverse",
        "primary-ink",
        "primary-ink-muted",
        "primary-ink-subtle",
        "primary-foreground",
        "secondary-ink",
        "secondary-ink-muted",
        "secondary-ink-subtle",
        "secondary-foreground",
        "success-ink",
        "success-ink-muted",
        "success-ink-subtle",
        "success-foreground",
        "warning-ink",
        "warning-ink-muted",
        "warning-ink-subtle",
        "warning-foreground",
        "info-ink",
        "info-ink-muted",
        "info-ink-subtle",
        "info-foreground",
        "destructive-ink",
        "destructive-ink-muted",
        "destructive-ink-subtle",
        "destructive-foreground",
      ],
    },
    family: {
      control: "select",
      options: ["sans", "serif", "mono"],
    },
    weight: {
      control: "select",
      options: [
        "thin",
        "extralight",
        "light",
        "normal",
        "medium",
        "semibold",
        "bold",
        "extrabold",
        "black",
      ],
    },
    align: {
      control: "select",
      options: ["left", "center", "right", "justify"],
    },
    truncate: {
      control: "select",
      options: [
        "none",
        "truncate",
        "clamp-1",
        "clamp-2",
        "clamp-3",
        "clamp-4",
        "clamp-5",
      ],
    },
    transform: {
      control: "select",
      options: ["none", "uppercase", "lowercase", "capitalize"],
    },
    underline: {
      control: "select",
      options: ["none", "hover", "always"],
    },
    as: {
      control: "select",
      options: [
        "h1",
        "h2",
        "h3",
        "h4",
        "h5",
        "h6",
        "p",
        "span",
        "div",
        "small",
        "code",
        "kbd",
        "blockquote",
        "figcaption",
        "legend",
      ],
    },
    italic: { control: "boolean" },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage {...copy.stages.playground} surface="ambient" height="medium">
      <div className="max-w-2xl">
        <Typography<TextTag> {...args} />
      </div>
    </Stage>
  ),
});

export const TypeScale = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.semantics}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line flex w-full flex-col divide-y rounded-xl border px-6 py-2">
        {SCALE_TIERS.map(({ tier, token, metrics, tag, render }) => (
          <div
            key={tier}
            className="flex flex-col justify-between gap-4 py-4 md:flex-row md:items-baseline"
          >
            <div className="flex w-full shrink-0 flex-col gap-1 md:w-64">
              <div className="flex items-center gap-2">
                <Typography variant="caption" color="heading" weight="semibold">
                  {tier}
                </Typography>
                <Typography
                  variant="fineprint"
                  family="mono"
                  color="subtle"
                  className="bg-inset rounded-xs px-1.5 py-0.5"
                >
                  {tag}
                </Typography>
              </div>
              <Typography variant="fineprint" family="mono" color="primary-ink">
                {token}
              </Typography>
              <Typography variant="fineprint" family="mono" color="muted">
                {metrics}
              </Typography>
            </div>
            <div className="min-w-0 flex-1">{render()}</div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const NeutralForegrounds = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.neutralColors}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg">
        <div className="border-line bg-card divide-line divide-y rounded-xl border px-6 py-2">
          {NEUTRAL_FOREGROUNDS.map((item) => (
            <div
              key={item.token}
              className="flex flex-col justify-between gap-3 py-4 md:flex-row md:items-baseline"
            >
              <div className="flex w-full shrink-0 flex-col gap-0.5 md:w-56">
                <Typography variant="label">{item.label}</Typography>
                <Typography variant="fineprint" family="mono" color="muted">
                  {item.token}
                </Typography>
              </div>
              <div className="min-w-0 flex-1">
                <Typography
                  variant="paragraph"
                  color={item.tone}
                  aria-disabled={item.disabled || undefined}
                >
                  {item.description}
                </Typography>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-foreground flex flex-col justify-between gap-3 rounded-xl px-6 py-4 md:flex-row md:items-baseline">
          <div className="flex w-full shrink-0 flex-col gap-0.5 md:w-56">
            <Typography variant="label" color="inverse">
              Inverse
            </Typography>
            <Typography variant="fineprint" family="mono" color="inverse">
              --foreground-inverse
            </Typography>
          </div>
          <Typography variant="paragraph" color="inverse">
            {copy.neutralDescriptions.inverse}
          </Typography>
        </div>

        <Frame surface="inverse" padding="normal">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <Typography variant="h6" color="primary-foreground">
              {copy.headingSample}
            </Typography>
            <Typography
              variant="caption"
              family="mono"
              color="primary-foreground"
            >
              --primary-foreground on bg-primary
            </Typography>
          </div>
        </Frame>
      </Grid>
    </Stage>
  ),
});

export const ColorRoles = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-full flex-col gap-8">
      <Stage
        category="Color roles"
        subtitle="Brand & status"
        title="Brand and status foregrounds"
        description="Base card surfaces render -ink, -ink-muted, and -ink-subtle text tokens, paired with a solid bottom band showcasing -foreground."
        specs={[
          "primary",
          "secondary",
          "success",
          "warning",
          "info",
          "destructive",
        ]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {BRAND_AND_STATUS_ROLES.map((item) => (
            <ColorRoleTile key={item.role} item={item} />
          ))}
        </Matrix>
      </Stage>

      <Stage
        category="Color roles"
        subtitle="Categorical hues"
        title="Categorical hue foregrounds"
        description="Eleven hue families preserving identical ink tiers on the base card surface with matching solid fill foreground bars."
        specs={["11 hue families", "bg-card + solid bar"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <Matrix columns={3}>
          {CATEGORICAL_ROLES.map((item) => (
            <ColorRoleTile key={item.role} item={item} />
          ))}
        </Matrix>
      </Stage>
    </div>
  ),
});

export const FontFamilies = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.fontFamilies}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card divide-line flex w-full flex-col divide-y rounded-xl border px-6 py-2">
        {FONT_FAMILIES.map((item) => (
          <div key={item.family} className="space-y-2 py-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <Typography variant="label">{item.label}</Typography>
              <Typography variant="fineprint" family="mono" color="primary-ink">
                {item.token}
              </Typography>
            </div>
            <Typography variant="h4" family={item.family}>
              {item.sample}
            </Typography>
            <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
              <Typography variant="caption" family={item.family} color="muted">
                {copy.specimen}
              </Typography>
              <Typography variant="fineprint">{item.purpose}</Typography>
            </div>
          </div>
        ))}
      </div>
    </Stage>
  ),
});

export const Formatting = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.formatting}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Matrix columns={3}>
        <StageItem label="Weights" hint="normal / semibold / bold">
          <div className="border-line bg-card w-full space-y-1.5 rounded-xl border p-4 text-left">
            <Typography weight="normal">{copy.headingSample}</Typography>
            <Typography weight="semibold">{copy.headingSample}</Typography>
            <Typography weight="bold">{copy.headingSample}</Typography>
          </div>
        </StageItem>
        <StageItem label="Truncation" hint="truncate / clamp-2">
          <div className="border-line bg-card w-full space-y-3 rounded-xl border p-4 text-left">
            <Typography truncate="truncate">{copy.longSample}</Typography>
            <Typography truncate="clamp-2" color="muted">
              {copy.longSample}
            </Typography>
          </div>
        </StageItem>
        <StageItem
          label="Emphasis & links"
          hint="uppercase / italic / underline"
        >
          <div className="border-line bg-card w-full space-y-2 rounded-xl border p-4 text-left">
            <Typography variant="caption" transform="uppercase">
              {copy.labelSample}
            </Typography>
            <Typography italic className="block">
              {copy.quoteSample}
            </Typography>
            <Typography
              variant="subtext"
              color="primary-ink"
              underline="always"
              className="block"
            >
              {copy.linkSample}
            </Typography>
          </div>
        </StageItem>
      </Matrix>
    </Stage>
  ),
});

export const Composition = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      {...copy.stages.composition}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="md" className="sm:grid-cols-2">
        <div className="border-line bg-card space-y-3 rounded-xl border p-5">
          <Display as="h2" variant="h4">
            {copy.headingSample}
          </Display>
          <Paragraph>
            Run <Code>{copy.codeSample}</Code> or press <Kbd>Ctrl</Kbd> +{" "}
            <Kbd>K</Kbd> to inspect tokens.
          </Paragraph>
          <Typography
            asChild
            variant="subtext"
            color="primary-ink"
            underline="hover"
            className="inline-block"
          >
            <a href="#typography-tokens">{copy.linkSample}</a>
          </Typography>
        </div>

        <div className="border-line bg-card space-y-3 rounded-xl border p-5">
          <Blockquote cite={copy.quoteCite}>{copy.quoteSample}</Blockquote>
          <Caption className="block">{copy.captionSample}</Caption>
          <Fineprint className="block">{copy.fineprintSample}</Fineprint>
        </div>
      </Grid>
    </Stage>
  ),
});
