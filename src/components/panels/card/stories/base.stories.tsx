import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  type CardVariant,
} from "../index";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";
import { fixtures } from "../../../../storybook/fixtures";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const SURFACE_VARIANTS: ReadonlyArray<{
  variant: CardVariant;
  title: string;
  subtitle: string;
  badge: string;
  summary: string;
  primaryLabel: string;
  secondaryLabel: string;
}> = [
  {
    variant: "default",
    title: "Default surface",
    subtitle: "variant='default' · bg-card + border-line",
    badge: "Base",
    summary:
      "Standard neutral card container balanced for dashboards, settings panels, and detail views.",
    primaryLabel: "Save",
    secondaryLabel: "Cancel",
  },
  {
    variant: "elevated",
    title: "Elevated panel",
    subtitle: "variant='elevated' · bg-card + shadow-float",
    badge: "Elevated",
    summary: "A lifted card using the shared floating shadow token.",
    primaryLabel: "Apply",
    secondaryLabel: "Dismiss",
  },
  {
    variant: "featured",
    title: "Featured tier",
    subtitle: "variant='featured' · soft primary border + shadow-float",
    badge: "Promoted",
    summary:
      "Highlighted card reserved for recommended plans, pinned reports, or primary focal items.",
    primaryLabel: "Upgrade",
    secondaryLabel: "Compare",
  },
  {
    variant: "section",
    title: "Section surface",
    subtitle: "variant='section' · bg-section + border-line",
    badge: "Quiet",
    summary:
      "A quieter surface for grouped lists, summaries, and supporting panels.",
    primaryLabel: "Open",
    secondaryLabel: "Archive",
  },
  {
    variant: "inset",
    title: "Inset surface",
    subtitle: "variant='inset' · bg-card-inset + border-line",
    badge: "Inset",
    summary:
      "A recessed container for nested parameters, summaries, or previews.",
    primaryLabel: "Inspect",
    secondaryLabel: "Reset",
  },
  {
    variant: "outline",
    title: "Outline frame",
    subtitle: "variant='outline' · transparent + border-line",
    badge: "Minimal",
    summary:
      "Zero-fill bordered frame that inherits whatever canvas sits behind it while preserving structure.",
    primaryLabel: "Select",
    secondaryLabel: "Skip",
  },
  {
    variant: "dashed",
    title: "Dashed placeholder",
    subtitle: "variant='dashed' · transparent + border-dashed",
    badge: "Empty",
    summary:
      "Low-weight dropzone or empty-slot frame inviting users to attach files or create a new entry.",
    primaryLabel: "Create",
    secondaryLabel: "Import",
  },
];

const THEMED_CARD_ROLES = [
  {
    name: "Primary + Secondary",
    badge: "Default",
    badgeColor: "primary",
    dotClass: "bg-primary",
    mainVariant: "primary",
    supportVariant: "secondary",
    ink: "primary-ink",
    summary:
      "Neutral card surface with primary leading the action bar and secondary supporting it.",
    mainLabel: "Save changes",
    supportLabel: "Cancel",
  },
  {
    name: "Primary + Tint",
    badge: "Featured",
    badgeColor: "primary",
    dotClass: "bg-primary",
    mainVariant: "primary",
    supportVariant: "primary-tint",
    ink: "primary-ink",
    summary:
      "Same-family brand hierarchy pairing a solid primary trigger with a soft tinted companion.",
    mainLabel: "Publish",
    supportLabel: "Preview",
  },
  {
    name: "Secondary + Outline",
    badge: "Support",
    badgeColor: "secondary",
    dotClass: "bg-secondary-ink",
    mainVariant: "secondary",
    supportVariant: "outline",
    ink: "secondary-ink",
    summary:
      "Low-emphasis card action bar reserved for optional workflows and secondary settings.",
    mainLabel: "Save draft",
    supportLabel: "Discard",
  },
  {
    name: "Success",
    badge: "Healthy",
    badgeColor: "success",
    dotClass: "bg-success",
    mainVariant: "success",
    supportVariant: "success-tint",
    ink: "success-ink",
    summary:
      "Completed check or deployment state pairing solid success with a soft tint follow-up.",
    mainLabel: "Promote",
    supportLabel: "View logs",
  },
  {
    name: "Warning",
    badge: "Review",
    badgeColor: "warning",
    dotClass: "bg-warning",
    mainVariant: "warning",
    supportVariant: "warning-tint",
    ink: "warning-ink",
    summary:
      "Attention prompt pairing solid warning confirmation with a quieter tinted review action.",
    mainLabel: "Acknowledge",
    supportLabel: "Inspect",
  },
  {
    name: "Info",
    badge: "Update",
    badgeColor: "info",
    dotClass: "bg-info",
    mainVariant: "info",
    supportVariant: "info-tint",
    ink: "info-ink",
    summary:
      "Informational release or tip keeping the card surface neutral while accents stay focused.",
    mainLabel: "Update now",
    supportLabel: "Changelog",
  },
  {
    name: "Destructive",
    badge: "Critical",
    badgeColor: "destructive",
    dotClass: "bg-destructive",
    mainVariant: "destructive",
    supportVariant: "destructive-tint",
    ink: "destructive-ink",
    summary:
      "Irreversible confirmation pairing solid destructive with a soft tinted cancel action.",
    mainLabel: "Delete",
    supportLabel: "Keep item",
  },
  {
    name: "Neutral",
    badge: "Standard",
    badgeColor: "neutral",
    dotClass: "bg-foreground-muted",
    mainVariant: "subtle",
    supportVariant: "outline",
    ink: "muted",
    summary:
      "Calm monochrome card suited for documentation summaries, audit logs, and quiet metadata.",
    mainLabel: "Open",
    supportLabel: "Dismiss",
  },
] as const;

const CATEGORICAL_ACCENT_ROLES = [
  {
    name: "Violet",
    badge: "Feature",
    badgeColor: "violet",
    dotClass: "bg-violet",
    ink: "violet-ink",
    mainActionClass:
      "border-violet bg-violet text-violet-foreground hover:bg-violet-emphasis active:bg-violet-emphasis",
    supportActionClass:
      "border-violet-muted bg-violet-subtle text-violet-ink hover:bg-violet-muted active:bg-violet-muted",
    summary:
      "Neutral card with violet accents for featured collections and previews.",
  },
  {
    name: "Emerald",
    badge: "Verified",
    badgeColor: "emerald",
    dotClass: "bg-emerald",
    ink: "emerald-ink",
    mainActionClass:
      "border-emerald bg-emerald text-emerald-foreground hover:bg-emerald-emphasis active:bg-emerald-emphasis",
    supportActionClass:
      "border-emerald-muted bg-emerald-subtle text-emerald-ink hover:bg-emerald-muted active:bg-emerald-muted",
    summary:
      "Neutral card using emerald categorical accents for datasets, milestones, and verified tags.",
  },
  {
    name: "Amber",
    badge: "Queued",
    badgeColor: "amber",
    dotClass: "bg-amber",
    ink: "amber-ink",
    mainActionClass:
      "border-amber bg-amber text-amber-foreground hover:bg-amber-emphasis active:bg-amber-emphasis",
    supportActionClass:
      "border-amber-muted bg-amber-subtle text-amber-ink hover:bg-amber-muted active:bg-amber-muted",
    summary:
      "Neutral card using amber accents to distinguish scheduled jobs or pending queue categories.",
  },
  {
    name: "Rose",
    badge: "Highlight",
    badgeColor: "rose",
    dotClass: "bg-rose",
    ink: "rose-ink",
    mainActionClass:
      "border-rose bg-rose text-rose-foreground hover:bg-rose-emphasis active:bg-rose-emphasis",
    supportActionClass:
      "border-rose-muted bg-rose-subtle text-rose-ink hover:bg-rose-muted active:bg-rose-muted",
    summary:
      "Neutral card with rose accents for flagged collections, release notes, or creative tags.",
  },
  {
    name: "Cyan",
    badge: "API",
    badgeColor: "cyan",
    dotClass: "bg-cyan",
    ink: "cyan-ink",
    mainActionClass:
      "border-cyan bg-cyan text-cyan-foreground hover:bg-cyan-emphasis active:bg-cyan-emphasis",
    supportActionClass:
      "border-cyan-muted bg-cyan-subtle text-cyan-ink hover:bg-cyan-muted active:bg-cyan-muted",
    summary:
      "Neutral card highlighting integration endpoints and live telemetry streams with cyan tokens.",
  },
  {
    name: "Teal",
    badge: "Sync",
    badgeColor: "teal",
    dotClass: "bg-teal",
    ink: "teal-ink",
    mainActionClass:
      "border-teal bg-teal text-teal-foreground hover:bg-teal-emphasis active:bg-teal-emphasis",
    supportActionClass:
      "border-teal-muted bg-teal-subtle text-teal-ink hover:bg-teal-muted active:bg-teal-muted",
    summary:
      "Neutral card using teal ink and badge pairings for storage pipelines and replication tasks.",
  },
  {
    name: "Indigo",
    badge: "Model",
    badgeColor: "indigo",
    dotClass: "bg-indigo",
    ink: "indigo-ink",
    mainActionClass:
      "border-indigo bg-indigo text-indigo-foreground hover:bg-indigo-emphasis active:bg-indigo-emphasis",
    supportActionClass:
      "border-indigo-muted bg-indigo-subtle text-indigo-ink hover:bg-indigo-muted active:bg-indigo-muted",
    summary:
      "Neutral card with indigo role accents for analytics workspaces and structured reports.",
  },
  {
    name: "Orange",
    badge: "Beta",
    badgeColor: "orange",
    dotClass: "bg-orange",
    ink: "orange-ink",
    mainActionClass:
      "border-orange bg-orange text-orange-foreground hover:bg-orange-emphasis active:bg-orange-emphasis",
    supportActionClass:
      "border-orange-muted bg-orange-subtle text-orange-ink hover:bg-orange-muted active:bg-orange-muted",
    summary:
      "Neutral card using orange categorical tokens for experimental flags and preview features.",
  },
] as const;

const meta = preview.meta({
  ...title("panels", "card", "Base"),
  component: Card,
  args: {
    variant: "default",
    size: "default",
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "section",
        "inset",
        "elevated",
        "featured",
        "outline",
        "dashed",
      ],
    },
    interactive: { control: "boolean" },
    size: {
      control: "select",
      options: ["sm", "default", "md", "lg"],
    },
    asChild: { control: false },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Base"
      subtitle="Interactive preview"
      title="Card playground"
      description="Structured container with composable surface, interaction, header, content, action, and footer options."
      specs={["data-slot=card", "6 subcomponents", "size scale"]}
      surface="flat"
      height="medium"
    >
      <Card {...args} className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{fixtures.report.title}</CardTitle>
          <CardDescription>Updated {fixtures.report.updated}</CardDescription>
          <CardAction>
            <Badge variant="tint" color="primary" size="sm">
              {fixtures.report.count} items
            </Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Typography variant="subtext" color="muted">
            Summary metrics and supporting controls sit neatly inside the card
            content slot.
          </Typography>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="secondary" size="sm">
            {fixtures.actions.cancel}
          </Button>
          <Button variant="primary" size="sm">
            {fixtures.actions.save}
          </Button>
        </CardFooter>
      </Card>
    </Stage>
  ),
});

export const SurfaceVariants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="Elevation & borders"
      title="Surface variants"
      description="Seven surface presets rendered as complete cards with header, badge action, body copy, and footer controls."
      specs={[
        "default",
        "section",
        "inset",
        "elevated",
        "featured",
        "outline",
        "dashed",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
        {SURFACE_VARIANTS.map((item) => (
          <Card
            key={item.variant}
            variant={item.variant}
            size="sm"
            className="w-full"
          >
            <CardHeader>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.subtitle}</CardDescription>
              <CardAction>
                <Badge variant="tint" color="primary" size="sm">
                  {item.badge}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <Typography variant="subtext" color="muted">
                {item.summary}
              </Typography>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="secondary" size="sm">
                {item.secondaryLabel}
              </Button>
              <Button variant="primary" size="sm">
                {item.primaryLabel}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </Grid>
    </Stage>
  ),
});

export const ThemedContent = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Neutral surface + colored roles"
      title="Card surface with role-paired content"
      description="Every card keeps the neutral card surface while its badge, indicator dot, accent text, and action bar reflect semantic or categorical roles."
      specs={["bg-card surface", "8 semantic pairs", "8 categorical accents"]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Brand, Status &amp; Neutral Action Pairs
          </Typography>
          <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
            {THEMED_CARD_ROLES.map((item) => (
              <Card
                key={item.name}
                variant="default"
                size="sm"
                className="w-full"
              >
                <CardHeader>
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription as="div">
                    <div className="flex items-center gap-2">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "size-2 shrink-0 rounded-full",
                          item.dotClass,
                        )}
                      />
                      <Typography variant="fineprint" color={item.ink}>
                        Active role indicator
                      </Typography>
                    </div>
                  </CardDescription>
                  <CardAction>
                    <Badge variant="tint" color={item.badgeColor} size="sm">
                      {item.badge}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    {item.summary}
                  </Typography>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                  <Button variant={item.supportVariant} size="sm">
                    {item.supportLabel}
                  </Button>
                  <Button variant={item.mainVariant} size="sm">
                    {item.mainLabel}
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </Grid>
        </div>

        <div className="flex flex-col gap-3">
          <Typography
            as="span"
            className="text-foreground-muted font-mono text-xs font-semibold tracking-wider uppercase"
          >
            Categorical Accent Roles
          </Typography>
          <Grid cols="none" gap="lg" className="grid-cols-1 md:grid-cols-2">
            {CATEGORICAL_ACCENT_ROLES.map((item) => (
              <Card
                key={item.name}
                variant="default"
                size="sm"
                className="w-full"
              >
                <CardHeader>
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription as="div">
                    <div className="flex items-center gap-2">
                      <div
                        aria-hidden="true"
                        className={cn(
                          "size-2 shrink-0 rounded-full",
                          item.dotClass,
                        )}
                      />
                      <Typography variant="fineprint" color={item.ink}>
                        Categorical accent token
                      </Typography>
                    </div>
                  </CardDescription>
                  <CardAction>
                    <Badge variant="tint" color={item.badgeColor} size="sm">
                      {item.badge}
                    </Badge>
                  </CardAction>
                </CardHeader>
                <CardContent>
                  <Typography variant="subtext" color="muted">
                    {item.summary}
                  </Typography>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                  <Button
                    variant="subtle"
                    size="sm"
                    className={item.supportActionClass}
                  >
                    {fixtures.actions.cancel}
                  </Button>
                  <Button
                    variant="subtle"
                    size="sm"
                    className={item.mainActionClass}
                  >
                    View details
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});
