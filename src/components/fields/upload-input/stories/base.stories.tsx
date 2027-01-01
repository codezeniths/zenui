import { UploadInput, type UploadVariant } from "../index";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";

import { Typography } from "#components/primitives/typography";

import { Grid } from "#components/layout/grid";

const VARIANTS: ReadonlyArray<UploadVariant> = [
  "dropzone",
  "compact",
  "avatar",
  "profile",
  "card-list",
];
const AVATAR_SHAPES = ["circle", "rounded", "square"] as const;

const meta = preview.meta({
  ...title("fields", "upload-input", "Base"),
  component: UploadInput,
  args: {
    variant: "dropzone",
    prompt: "Drop files here or browse",
    hint: "PNG, JPG, PDF up to 10 MB",
    disabled: false,
    isError: false,
    isUploading: false,
  },
  argTypes: {
    variant: { control: "select", options: [...VARIANTS] },
    avatarShape: { control: "select", options: [...AVATAR_SHAPES] },
    disabled: { control: "boolean" },
    isError: { control: "boolean" },
    isUploading: { control: "boolean" },
  },
});

export default meta;

export const Playground = meta.story({
  render: (args) => (
    <Stage
      category="Interactive"
      subtitle="Base preview"
      title="UploadInput playground"
      description="Multi-mode file upload control supporting dropzone, compact strip, avatar picker, profile banner, and file status card lists."
      specs={[...VARIANTS]}
      surface="ambient"
      height="medium"
    >
      <div className="w-full max-w-md">
        <UploadInput {...args} />
      </div>
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="Variants"
      subtitle="All five upload layouts"
      title="UploadInput variants"
      description="Structured overview comparing dropzone, compact, avatar, profile, and card-list upload modes."
      specs={[...VARIANTS]}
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
            Variant
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-3"
          >
            Purpose
          </Typography>
          <Typography
            as="span"
            className="text-foreground font-mono text-xs font-semibold md:col-span-6"
          >
            Preview
          </Typography>
        </div>

        <div className="divide-line divide-y">
          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Dropzone
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;dropzone&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Dashed drag-and-drop region for documents or media
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <UploadInput
                variant="dropzone"
                prompt="Drop file here or browse"
                hint="Max 10 MB"
              />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Compact
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;compact&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Inline attachment trigger for dense forms and comments
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <UploadInput
                variant="compact"
                prompt="Attach document"
                hint="PDF, PNG"
              />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 items-center gap-3 px-5 py-4 md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Avatar
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;avatar&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Compact avatar uploader with account icon fallback
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <UploadInput
                variant="avatar"
                avatarShape="circle"
                className="w-auto"
              />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="grid-cols-1 items-center gap-3 px-5 py-4 md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Profile
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;profile&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Avatar uploader paired with title, description, and remove action
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <UploadInput
                variant="profile"
                title="Profile photo"
                description="Square PNG or JPG, at least 256×256px."
                onRemovePhoto={() => {}}
              />
            </div>
          </Grid>

          <Grid
            cols="none"
            gap="none"
            className="hover:bg-highlight grid-cols-1 items-center gap-3 px-5 py-4 transition-colors md:grid-cols-12 md:gap-4 md:px-6"
          >
            <div className="flex flex-col gap-0.5 md:col-span-3">
              <Typography
                as="span"
                className="text-foreground text-sm font-medium"
              >
                Card list
              </Typography>
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                variant=&apos;card-list&apos;
              </Typography>
            </div>
            <Typography
              as="span"
              className="text-foreground-muted text-xs md:col-span-3"
            >
              Dropzone plus queued file rows with upload progress &amp; errors
            </Typography>
            <div className="min-w-0 md:col-span-6">
              <UploadInput
                variant="card-list"
                files={[
                  {
                    id: "1",
                    name: "tokens.json",
                    size: "24 KB",
                    status: "completed",
                  },
                  {
                    id: "2",
                    name: "report.pdf",
                    size: "1.2 MB",
                    progress: 55,
                    status: "uploading",
                  },
                  {
                    id: "3",
                    name: "archive.zip",
                    size: "22 MB",
                    status: "error",
                    errorMessage: "Exceeds 10 MB limit.",
                  },
                ]}
              />
            </div>
          </Grid>
        </div>
      </div>
    </Stage>
  ),
});

export const ShapesAndStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <Stage
      category="States"
      subtitle="Avatar shapes & validation"
      title="UploadInput avatar shapes and states"
      description="Compare circle, rounded, and square avatar uploaders alongside invalid and disabled states."
      specs={["circle / rounded / square", "isError", "disabled"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <div className="flex flex-wrap items-center justify-center gap-10">
          {AVATAR_SHAPES.map((avatarShape) => (
            <div
              key={avatarShape}
              className="flex flex-col items-center gap-2.5"
            >
              <UploadInput
                variant="avatar"
                avatarShape={avatarShape}
                className="w-auto"
              />
              <Typography
                as="span"
                className="text-foreground-subtle font-mono text-xs"
              >
                {avatarShape}
              </Typography>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2.5">
            <UploadInput
              variant="avatar"
              avatarShape="circle"
              disabled
              className="w-auto"
            />
            <Typography
              as="span"
              className="text-foreground-subtle font-mono text-xs"
            >
              disabled
            </Typography>
          </div>
        </div>

        <Grid cols={2} gap="none" className="border-line gap-5 border-t pt-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Typography
                as="span"
                className="text-foreground text-xs font-medium"
              >
                Validation error
              </Typography>
              <Badge variant="tint" color="destructive" size="xs">
                Error
              </Badge>
            </div>
            <UploadInput
              variant="dropzone"
              isError
              prompt="Unsupported file type"
              hint="Upload PNG, JPG, or PDF"
            />
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <Typography
                as="span"
                className="text-foreground text-xs font-medium"
              >
                Disabled uploader
              </Typography>
              <Badge variant="tint" color="neutral" size="xs">
                Disabled
              </Badge>
            </div>
            <UploadInput
              variant="dropzone"
              disabled
              prompt="Uploads paused"
              hint="Read-only workspace"
            />
          </div>
        </Grid>
      </div>
    </Stage>
  ),
});
