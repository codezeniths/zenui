import { Globe } from "lucide-react";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldRequiredIndicator,
  FloatingField,
} from "../index";
import {
  InputGroup,
  InputGroupControl,
  InputGroupPrefix,
} from "#components/fields/input-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#components/controls/select";
import { Badge } from "#components/primitives/badge";
import { Checkbox } from "#components/controls/checkbox";
import { Input } from "#components/fields/input";
import { LocationInput } from "#components/fields/location-input";
import { PhoneInput } from "#components/fields/phone-input";
import preview from "#.storybook/preview";
import { SearchInput } from "#components/fields/search-input";
import { Stage } from "../../../../storybook/kit";
import { Switch } from "#components/controls/switch";
import { Textarea } from "#components/fields/textarea";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const meta = preview.meta({
  ...title("fields", "field", "Base"),
  component: Field,
  args: {
    orientation: "vertical",
    required: false,
    isInvalid: false,
  },
  argTypes: {
    orientation: { control: "select", options: ["vertical", "horizontal"] },
    required: { control: "boolean" },
    isInvalid: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="Field playground"
      description="Accessible form field wrapper wiring label, description, required indicator, validation errors, and optional FloatingField context."
      specs={["vertical / horizontal", "required", "isInvalid", "FieldGroup"]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-sm">
        <Field {...args}>
          <FieldLabel>Display name</FieldLabel>
          <Input placeholder="Sam Rivera" isError={args.isInvalid} />
          <FieldDescription>
            Visible across workspace comments.
          </FieldDescription>
          {args.isInvalid && (
            <FieldError errors={["Display name is required."]} />
          )}
        </Field>
      </div>
    </Stage>
  ),
});

export const PartsAndUtilities = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Parts"
      subtitle="Ecosystem primitives"
      title="Field building blocks"
      description="Structured reference covering every supporting utility exported by Field, including label, description, error alerts, required indicator, grouping, and the floating-label wrapper."
      specs={[
        "FieldLabel",
        "FieldDescription",
        "FieldError",
        "FieldRequiredIndicator",
        "FieldGroup",
        "FloatingField",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <div className="border-line bg-card mx-auto w-full max-w-4xl overflow-hidden rounded-xl border">
        <div className="border-line bg-section hidden items-center gap-4 border-b px-6 py-3 md:grid md:grid-cols-12">
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Utility
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-4"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-5"
          >
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Label &amp; required
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FieldLabel
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Binds htmlFor from Field context and appends required marker
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Field id="fp-label" required>
                <FieldLabel>Workspace name</FieldLabel>
              </Field>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Helper description
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FieldDescription
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Renders muted helper copy with a deterministic description id
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Field id="fp-desc">
                <FieldDescription>
                  Lowercase letters, numbers, and hyphens only.
                </FieldDescription>
              </Field>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Error alerts
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FieldError
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Displays single or multiple validation errors with
              role=&quot;alert&quot;
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Field id="fp-err" isInvalid>
                <FieldError
                  errors={[
                    "Must be at least 8 characters.",
                    "Include one numeric digit.",
                  ]}
                />
              </Field>
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Required indicator
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FieldRequiredIndicator
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Decorative asterisk hidden from screen readers via aria-hidden
            </Typography>
            <div className="flex items-center gap-1 md:col-span-5">
              <Typography as="span" className="text-foreground text-xs">
                Custom marker
              </Typography>
              <FieldRequiredIndicator />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-2 px-5 py-5 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Floating wrapper
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                FloatingField
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-4"
            >
              Shares inputs/_shared notch label engine; works standalone or
              inside Field
            </Typography>
            <div className="min-w-0 md:col-span-5">
              <Field id="fp-float" required>
                <FloatingField label="Project key">
                  <Input
                    id="fp-float"
                    defaultValue="zen-core"
                    placeholder="Project key"
                  />
                </FloatingField>
              </Field>
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const OrientationsAndStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Layouts & validation"
      title="Field orientations, errors, and FieldGroup"
      description="Compare vertical, horizontal, invalid with error alerts, required fields, and stacked FieldGroup spacing."
      specs={["vertical", "horizontal", "FieldError", "FieldGroup"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-3xl grid-cols-1 md:grid-cols-2"
      >
        <div className="border-line bg-section flex flex-col gap-3 rounded-xl border p-5">
          <div className="flex items-center justify-end">
            <Badge variant="tint" color="destructive" size="xs">
              Invalid + Required
            </Badge>
          </div>
          <Field id="fs-invalid" isInvalid required className="w-full">
            <FieldLabel>Subdomain</FieldLabel>
            <Input id="fs-invalid" isError defaultValue="bad value" />
            <FieldDescription>Lowercase letters and hyphens.</FieldDescription>
            <FieldError errors={["Must use lowercase letters and hyphens."]} />
          </Field>
        </div>

        <div className="border-line bg-section flex flex-col justify-between gap-3 rounded-xl border p-5">
          <div className="flex items-center justify-end">
            <Badge variant="tint" color="primary" size="xs">
              Horizontal
            </Badge>
          </div>
          <Field
            id="fs-horizontal"
            orientation="horizontal"
            className="w-full gap-4"
          >
            <FieldLabel className="shrink-0">Region</FieldLabel>
            <Input id="fs-horizontal" placeholder="us-east-1" />
          </Field>
          <div className="h-2" />
        </div>

        <div className="border-line bg-section rounded-xl border p-5 md:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              FieldGroup stack
            </Typography>
            <Badge variant="tint" color="neutral" size="xs">
              Vertical gap
            </Badge>
          </div>
          <FieldGroup className="w-full">
            <Field id="fg-first">
              <FieldLabel>First name</FieldLabel>
              <Input id="fg-first" placeholder="Sam" />
            </Field>
            <Field id="fg-last">
              <FieldLabel>Last name</FieldLabel>
              <Input id="fg-last" placeholder="Rivera" />
            </Field>
          </FieldGroup>
        </div>
      </Grid>
    </Stage>
  ),
});

export const CompatibleControls = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Composition"
      subtitle="Control ecosystem"
      title="Field wrapping across input controls"
      description="Field composes cleanly around both box inputs (with or without FloatingField) and selection controls like Select, Checkbox, and Switch."
      specs={[
        "Input",
        "PhoneInput",
        "SearchInput",
        "LocationInput",
        "InputGroup",
        "Select",
        "Checkbox",
        "Switch",
      ]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <Grid
        cols="none"
        gap="lg"
        className="mx-auto max-w-3xl grid-cols-1 md:grid-cols-2"
      >
        <Field id="fc-phone" required>
          <FloatingField label="Phone number">
            <PhoneInput id="fc-phone" placeholder="Phone number" />
          </FloatingField>
        </Field>

        <Field id="fc-search">
          <FloatingField label="Search workspace">
            <SearchInput
              id="fc-search"
              placeholder="Search workspace"
              enableShortcut={false}
            />
          </FloatingField>
        </Field>

        <Field id="fc-location">
          <FloatingField label="Office location">
            <LocationInput id="fc-location" placeholder="Office location" />
          </FloatingField>
        </Field>

        <Field id="fc-website">
          <FloatingField label="Website URL">
            <InputGroup>
              <InputGroupPrefix>
                <Globe aria-hidden="true" className="size-4" />
              </InputGroupPrefix>
              <InputGroupControl id="fc-website" placeholder="Website URL" />
            </InputGroup>
          </FloatingField>
        </Field>

        <Field id="fc-summary" className="md:col-span-2">
          <FieldLabel>Project summary</FieldLabel>
          <Textarea id="fc-summary" rows={2} placeholder="Brief overview..." />
          <FieldDescription>Shared with workspace members.</FieldDescription>
        </Field>

        <Field id="fc-role">
          <FieldLabel>Role</FieldLabel>
          <Select defaultValue="editor">
            <SelectTrigger id="fc-role" aria-label="Role">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="editor">Editor</SelectItem>
              <SelectItem value="viewer">Viewer</SelectItem>
            </SelectContent>
          </Select>
        </Field>

        <div className="border-line bg-card flex flex-col justify-center gap-4 rounded-xl border p-4">
          <Field id="fc-notify" orientation="horizontal">
            <div className="flex flex-col gap-0.5">
              <FieldLabel>Email alerts</FieldLabel>
              <FieldDescription>Weekly digest summary.</FieldDescription>
            </div>
            <Switch id="fc-notify" defaultChecked />
          </Field>
          <Field
            id="fc-terms"
            orientation="horizontal"
            className="justify-start gap-2.5"
          >
            <Checkbox id="fc-terms" defaultChecked />
            <FieldLabel>Accept workspace policy</FieldLabel>
          </Field>
        </div>
      </Grid>
    </Stage>
  ),
});
