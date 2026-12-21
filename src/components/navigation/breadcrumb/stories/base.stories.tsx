import { FolderGit2, Home, Layers, Slash } from "lucide-react";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../index";
import { Card } from "#components/panels/card";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

function BreadcrumbPreview({
  useSlashSeparator = false,
  label,
}: {
  useSlashSeparator?: boolean;
  label: string;
}) {
  const separator = useSlashSeparator ? (
    <Slash aria-hidden="true" className="size-3 -rotate-12 opacity-40" />
  ) : undefined;

  return (
    <Card className="border-line bg-card w-full max-w-2xl border p-6">
      <Typography
        variant="caption"
        className="text-card-foreground-muted mb-3 block"
      >
        {label}
      </Typography>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#home" className="flex items-center gap-1.5">
              <Home aria-hidden="true" className="size-3.5" />
              <Typography as="span">Workspace</Typography>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbLink
              href="#projects"
              className="flex items-center gap-1.5"
            >
              <Layers aria-hidden="true" className="size-3.5" />
              <Typography as="span">Projects</Typography>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
          <BreadcrumbItem>
            <BreadcrumbPage className="flex items-center gap-1.5">
              <FolderGit2
                aria-hidden="true"
                className="text-primary-ink size-3.5"
              />
              <Typography as="span">design-system</Typography>
            </BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    </Card>
  );
}

const meta = preview.meta({
  ...title("navigation", "breadcrumb", "Base"),
  component: Breadcrumb,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Default chevron separator"
      title="Breadcrumb playground"
      description="Hierarchical wayfinding primitive with ARIA landmark semantics, ellipsis collapsing, and polymorphic link delegation."
      specs={[
        "aria-label='breadcrumb'",
        "aria-current='page'",
        "BreadcrumbEllipsis",
      ]}
      surface="ambient"
      height="medium"
    >
      <BreadcrumbPreview label="Standard route path" />
    </Stage>
  ),
});

export const Variants = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="Variants"
        subtitle="Default chevron"
        title="Breadcrumb — Default Chevron Separator"
        description="Uses the built-in chevron separator between hierarchical links and collapsed middle segments."
        specs={["default separator", "BreadcrumbEllipsis"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-2">
          <BreadcrumbPreview label="Default chevron path:" />
        </div>
      </Stage>

      <Stage
        category="Variants"
        subtitle="Custom slash"
        title="Breadcrumb — Custom Slash Separator"
        description="Replaces the default chevron with a subtle angled slash icon passed directly into BreadcrumbSeparator."
        specs={["custom Slash icon", "BreadcrumbEllipsis"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <div className="flex justify-center py-2">
          <BreadcrumbPreview useSlashSeparator label="Custom slash path:" />
        </div>
      </Stage>
    </div>
  ),
});
