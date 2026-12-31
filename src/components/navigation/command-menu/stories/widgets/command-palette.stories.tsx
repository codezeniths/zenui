import {
  Activity,
  Cloud,
  CreditCard,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Radio,
  Search,
  Server,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";
import { useEffect, useState } from "react";

import {
  BACKGROUND_STAGE_PARAMETERS,
  BackgroundEffectDivider,
  BackgroundEffectField,
  BackgroundEffectStage,
  BackgroundEffectTabs,
  BackgroundEffectToggle,
} from "#storybook/kit";
import { Kbd, Typography } from "#components/primitives/typography";
import { Badge } from "#components/primitives/badge";
import { Button } from "#components/primitives/button";
import preview from "#.storybook/preview";
import { title } from "#storybook/title";

import {
  CommandPalette,
  type CommandPaletteItem,
} from "../../widgets/command-palette";

type ScenarioKey = "ops" | "disabled" | "empty";

const SCENARIO_OPTIONS = [
  { value: "ops", label: "Cloud Ops" },
  { value: "disabled", label: "With locked" },
  { value: "empty", label: "Empty" },
] as const satisfies ReadonlyArray<{ value: ScenarioKey; label: string }>;

const CLOUD_COMMANDS: CommandPaletteItem[] = [
  {
    id: "scale-fleet",
    label: "Scale prod-api-fleet-04",
    category: "Compute",
    shortcut: "⌘S",
    keywords: ["autoscaling", "nodes", "fleet"],
    icon: <Server aria-hidden="true" className="size-4" />,
  },
  {
    id: "query-postgres",
    label: "Open aurora-orders-primary console",
    category: "Data",
    shortcut: "⌘D",
    keywords: ["sql", "postgres", "database"],
    icon: <Database aria-hidden="true" className="size-4" />,
  },
  {
    id: "tail-kafka",
    label: "Live tail events-ingestion-bus",
    category: "Streaming",
    shortcut: "⌘L",
    keywords: ["kafka", "logs", "stream"],
    icon: <Radio aria-hidden="true" className="size-4" />,
  },
  {
    id: "purge-cdn",
    label: "Purge global edge CDN cache",
    category: "Network",
    shortcut: "⌘P",
    keywords: ["edge", "cache", "cdn"],
    icon: <Globe aria-hidden="true" className="size-4" />,
  },
  {
    id: "open-terminal",
    label: "Open cluster shell",
    category: "Tools",
    shortcut: "⌘`",
    keywords: ["shell", "ssh", "console"],
    icon: <Terminal aria-hidden="true" className="size-4" />,
  },
  {
    id: "rotate-keys",
    label: "Rotate KMS production keyring",
    category: "Security",
    keywords: ["secrets", "kms", "keys"],
    icon: <KeyRound aria-hidden="true" className="size-4" />,
  },
  {
    id: "view-traces",
    label: "Inspect OpenTelemetry traces",
    category: "Observability",
    shortcut: "⌘O",
    keywords: ["otel", "spans", "latency"],
    icon: <Activity aria-hidden="true" className="size-4" />,
  },
  {
    id: "deploy-worker",
    label: "Deploy checkout-workers-v3",
    category: "Compute",
    keywords: ["release", "edge", "worker"],
    icon: <Cloud aria-hidden="true" className="size-4" />,
  },
  {
    id: "ci-runners",
    label: "Inspect ARM64 build queue",
    category: "Compute",
    keywords: ["ci", "runner", "build"],
    icon: <GitBranch aria-hidden="true" className="size-4" />,
  },
  {
    id: "audit-report",
    label: "Export SOC2 audit archive",
    category: "Security",
    disabled: true,
    icon: <ShieldCheck aria-hidden="true" className="size-4" />,
  },
  {
    id: "billing-hooks",
    label: "Replay webhook dead-letter queue",
    category: "Streaming",
    icon: <CreditCard aria-hidden="true" className="size-4" />,
  },
  {
    id: "schema-diff",
    label: "Review pending SQL migrations",
    category: "Data",
    icon: <FileCode2 aria-hidden="true" className="size-4" />,
  },
  {
    id: "k8s-pools",
    label: "Inspect Kubernetes node pools",
    category: "Compute",
    icon: <Layers aria-hidden="true" className="size-4" />,
  },
];

function CommandPaletteWorkbench() {
  const [open, setOpen] = useState(false);
  const [scenario, setScenario] = useState<ScenarioKey>("ops");
  const [showIcons, setShowIcons] = useState(true);
  const [showShortcuts, setShowShortcuts] = useState(true);
  const [portal, setPortal] = useState(false);
  const [lastAction, setLastAction] = useState("None");

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const baseItems =
    scenario === "empty"
      ? []
      : scenario === "disabled"
        ? CLOUD_COMMANDS
        : CLOUD_COMMANDS.filter((item) => !item.disabled);

  const items: CommandPaletteItem[] = baseItems.map((item) => ({
    ...item,
    icon: showIcons ? item.icon : undefined,
    shortcut: showShortcuts ? item.shortcut : undefined,
    onSelect: () => setLastAction(item.label),
  }));

  return (
    <BackgroundEffectStage
      className="min-h-screen"
      viewportClassName="min-h-96 p-8 sm:p-14"
      controls={
        <>
          <BackgroundEffectTabs<ScenarioKey>
            label="Dataset"
            value={scenario}
            options={SCENARIO_OPTIONS}
            onValueChange={setScenario}
          />
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Options">
            <BackgroundEffectToggle
              pressed={showIcons}
              onPressedChange={setShowIcons}
            >
              Icons
            </BackgroundEffectToggle>
            <BackgroundEffectToggle
              pressed={showShortcuts}
              onPressedChange={setShowShortcuts}
            >
              Shortcuts
            </BackgroundEffectToggle>
            <BackgroundEffectToggle
              pressed={portal}
              onPressedChange={setPortal}
            >
              Portal
            </BackgroundEffectToggle>
          </BackgroundEffectField>
          <BackgroundEffectDivider />
          <BackgroundEffectField label="Overlay">
            <Button
              type="button"
              size="xs"
              variant="primary"
              onClick={() => setOpen(true)}
            >
              <Search aria-hidden="true" className="size-3.5" />
              Open Palette
            </Button>
          </BackgroundEffectField>
        </>
      }
    >
      <div className="flex w-full max-w-md flex-col items-center gap-5">
        <div className="border-line bg-card flex w-full flex-col items-center gap-4 rounded-2xl border p-8 text-center">
          <Button
            type="button"
            variant="primary"
            size="lg"
            onClick={() => setOpen(true)}
          >
            <Search aria-hidden="true" className="size-4" />
            <Typography as="span" color="inherit">
              Launch Command Palette
            </Typography>
            <Kbd className="border-line bg-primary-emphasis text-primary-foreground text-kbd rounded border px-1.5 py-0.5 font-mono">
              ⌘K
            </Kbd>
          </Button>
          <div className="flex items-center gap-2">
            <Typography as="span" variant="caption" color="muted">
              Last executed:
            </Typography>
            <Badge variant="tint" color="info" size="xs">
              {lastAction}
            </Badge>
          </div>
          <Typography as="span" variant="fineprint" color="muted">
            Press Ctrl/⌘+K or click Open Palette to search commands, then press
            Escape to close.
          </Typography>
        </div>

        <CommandPalette
          open={open}
          onOpenChange={setOpen}
          items={items}
          portal={portal}
          placeholder="Search clusters, databases, or actions..."
          emptyMessage="No matching cloud commands found."
        />
      </div>
    </BackgroundEffectStage>
  );
}

const meta = preview.meta({
  ...title("navigation", "command-menu", "Widgets", "command-palette"),
  component: CommandPalette,
  tags: ["!autodocs"],
  parameters: {
    ...BACKGROUND_STAGE_PARAMETERS,
    controls: { disable: true },
  },
});

export default meta;

export const Overview = meta.story({
  name: "Command Palette",
  render: () => <CommandPaletteWorkbench />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(
      canvas.getByRole("button", { name: /Launch Command Palette/i }),
    );
    await waitFor(async () => {
      await expect(canvas.getByRole("dialog")).toBeInTheDocument();
    });

    const input = canvas.getByPlaceholderText(
      "Search clusters, databases, or actions...",
    );
    await userEvent.type(input, "cluster shell");
    await waitFor(async () => {
      await expect(canvas.getByText("Open cluster shell")).toBeInTheDocument();
    });

    await userEvent.click(canvas.getByText("Open cluster shell"));
    await waitFor(async () => {
      await expect(canvas.queryByRole("dialog")).not.toBeInTheDocument();
      await expect(canvas.getByText("Open cluster shell")).toBeInTheDocument();
    });
  },
});
