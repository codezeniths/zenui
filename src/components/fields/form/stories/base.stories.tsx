import { z } from "zod";

import {
  defineForm,
  FormActions,
  FormAlert,
  FormCheckbox,
  FormControl,
  FormDatePicker,
  FormDescription,
  FormError,
  FormField,
  FormGrid,
  FormInput,
  FormItem,
  FormLabel,
  FormLocation,
  FormOtp,
  FormPassword,
  FormPhone,
  FormRadioGroup,
  FormReset,
  FormRow,
  FormSearch,
  FormSection,
  FormSelect,
  FormSignaturePad,
  FormSubmit,
  FormSwitch,
  FormTextarea,
  FormUpload,
} from "../index";
import { Input } from "#components/fields/input";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const playgroundSchema = z.object({
  displayName: z.string().min(2, "Enter at least 2 characters"),
});

const PlaygroundForm = defineForm({
  schema: playgroundSchema,
  defaultValues: { displayName: "" },
});

const catalogSchema = z.object({
  primitive: z.string().min(1, "This field is required"),
  text: z.string(),
  floatingText: z.string(),
  password: z.string(),
  textarea: z.string(),
  floatingTextarea: z.string(),
  phone: z.string(),
  search: z.string(),
  location: z.string(),
  otp: z.string(),
  date: z.date().optional(),
  select: z.string(),
  checkbox: z.boolean(),
  switchField: z.boolean(),
  radio: z.string(),
  upload: z.array(z.instanceof(File)).optional(),
  signature: z.string().nullable().optional(),
});

type CatalogValues = z.infer<typeof catalogSchema>;

const CatalogForm = defineForm({
  schema: catalogSchema,
  defaultValues: {
    primitive: "",
    text: "",
    floatingText: "Sam Rivera",
    password: "secret-value",
    textarea: "",
    floatingTextarea: "Draft overview",
    phone: "",
    search: "",
    location: "",
    otp: "1234",
    select: "editor",
    checkbox: true,
    switchField: true,
    radio: "monthly",
    signature: null,
  },
});

const meta = preview.meta({
  ...title("fields", "form", "Base"),
  component: PlaygroundForm.Form,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Minimal binding demo"
      title="Form playground"
      description="Typed React Hook Form + Zod wrapper exposing flat named field bindings, low-level primitives, and layout utilities."
      specs={["defineForm", "Zod", "FormField", "FormSubmit"]}
      footer="Click Save to trigger validation."
      surface="ambient"
      height="medium"
    >
      <div className="border-line bg-card w-full max-w-sm rounded-xl border p-5">
        <PlaygroundForm.Form onSubmit={() => {}}>
          <FormInput
            name="displayName"
            label="Display name"
            placeholder="Sam Rivera"
            description="Minimal single-field binding demo."
            required
          />
          <FormActions className="mt-4">
            <FormReset />
            <FormSubmit>Save</FormSubmit>
          </FormActions>
        </PlaygroundForm.Form>
      </div>
    </Stage>
  ),
});

export const PrimitivesAndLayout = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Utilities"
      subtitle="Primitives & layout helpers"
      title="Form primitives, alerts, and layout utilities"
      description="Inspect each composable Form utility individually rather than inside a full app form."
      specs={[
        "FormAlert",
        "FormSection",
        "FormGrid / FormRow",
        "FormItem / Label / Control / Desc / Error",
        "FormActions / Submit / Reset",
      ]}
      surface="flat"
      align="stretch"
      height="fit"
    >
      <CatalogForm.Form onSubmit={() => {}}>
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
                  Form primitives
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  FormField / Item / Label / Control / Desc / Error
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                Low-level accessible wiring for custom controls
              </Typography>
              <div className="min-w-0 md:col-span-5">
                <FormField<CatalogValues, "primitive">
                  name="primitive"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Custom key</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="acme-key"
                          {...field}
                          value={field.value ?? ""}
                        />
                      </FormControl>
                      <FormDescription>
                        Bound through FormField context.
                      </FormDescription>
                      <FormError />
                    </FormItem>
                  )}
                />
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
                  Root alert
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  FormAlert
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                Renders form-level root errors or custom alert notices
              </Typography>
              <div className="min-w-0 md:col-span-5">
                <FormAlert title="Server error">
                  Unable to reach the workspace API.
                </FormAlert>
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
                  Section &amp; grid
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  FormSection / FormGrid / FormRow
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                Consistent vertical grouping and responsive column helpers
              </Typography>
              <div className="min-w-0 md:col-span-5">
                <FormSection title="Section title" description="Short helper.">
                  <FormGrid cols={2}>
                    <div className="border-line bg-section text-section-foreground-muted rounded-md border p-2 text-center font-mono text-xs">
                      Col 1
                    </div>
                    <div className="border-line bg-section text-section-foreground-muted rounded-md border p-2 text-center font-mono text-xs">
                      Col 2
                    </div>
                  </FormGrid>
                  <FormRow>
                    <div className="border-line bg-section text-section-foreground-muted flex-1 rounded-md border p-2 text-center font-mono text-xs">
                      Row item A
                    </div>
                    <div className="border-line bg-section text-section-foreground-muted flex-1 rounded-md border p-2 text-center font-mono text-xs">
                      Row item B
                    </div>
                  </FormRow>
                </FormSection>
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
                  Actions
                </Typography>
                <Typography
                  as="span"
                  className="text-foreground-subtle font-mono text-xs"
                >
                  FormActions / Reset / Submit
                </Typography>
              </div>
              <Typography
                as="span"
                className="text-foreground-muted text-xs md:col-span-4"
              >
                Submit &amp; reset triggers connected to formState automatically
              </Typography>
              <div className="min-w-0 md:col-span-5">
                <FormActions>
                  <FormReset />
                  <FormSubmit>Save</FormSubmit>
                </FormActions>
              </div>
            </Grid>
          </div>
        </div>
      </CatalogForm.Form>
    </Stage>
  ),
});

export const BoundControls = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Controls"
      subtitle="All 14 RHF bindings"
      title="Form bound control utilities"
      description="Catalog of every pre-bound control wrapper exported by Form, including floating-label support where available."
      specs={["Text & Floating", "Compound", "Selection", "Rich inputs"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <CatalogForm.Form onSubmit={() => {}}>
        <Grid
          cols="none"
          gap="lg"
          className="mx-auto max-w-4xl grid-cols-1 md:grid-cols-2"
        >
          <div className="border-line bg-card flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              Text &amp; floating bindings
            </Typography>
            <FormInput
              name="text"
              label="FormInput"
              placeholder="Standard input"
            />
            <FormInput
              name="floatingText"
              label="FormInput (isFloating)"
              isFloating
            />
            <FormPassword name="password" label="FormPassword" isFloating />
            <FormTextarea
              name="textarea"
              label="FormTextarea"
              rows={2}
              placeholder="Notes..."
            />
            <FormTextarea
              name="floatingTextarea"
              label="FormTextarea (isFloating)"
              rows={2}
              isFloating
            />
          </div>

          <div className="border-line bg-card flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              Specialized bindings
            </Typography>
            <FormPhone name="phone" label="FormPhone" />
            <FormSearch
              name="search"
              label="FormSearch"
              enableShortcut={false}
            />
            <FormLocation name="location" label="FormLocation" options={[]} />
            <FormOtp name="otp" label="FormOtp" maxLength={4} />
            <FormDatePicker name="date" label="FormDatePicker" />
          </div>

          <div className="border-line bg-card flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              Selection bindings
            </Typography>
            <FormSelect
              name="select"
              label="FormSelect"
              options={[
                { label: "Editor", value: "editor" },
                { label: "Viewer", value: "viewer" },
              ]}
            />
            <FormCheckbox
              name="checkbox"
              label="FormCheckbox"
              description="Accept workspace notifications."
            />
            <FormSwitch
              name="switchField"
              label="FormSwitch"
              description="Enable automatic sync."
            />
            <FormRadioGroup
              name="radio"
              label="FormRadioGroup"
              variant="pill"
              orientation="horizontal"
              options={[
                { label: "Monthly", value: "monthly" },
                { label: "Annual", value: "annual" },
              ]}
            />
          </div>

          <div className="border-line bg-card flex flex-col gap-4 rounded-xl border p-5">
            <Typography
              as="span"
              className="text-foreground font-mono text-xs font-semibold"
            >
              Rich input bindings
            </Typography>
            <FormUpload
              name="upload"
              label="FormUpload"
              variant="compact"
              prompt="Attach file"
            />
            <FormSignaturePad
              name="signature"
              label="FormSignaturePad"
              size="sm"
            />
          </div>
        </Grid>
      </CatalogForm.Form>
    </Stage>
  ),
});
