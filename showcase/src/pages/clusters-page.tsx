import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@codezeniths/zenui/context-menu";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@codezeniths/zenui/resizable";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { OrbitalSpinner } from "@codezeniths/zenui/spinner/orbital-spinner";
import { Spoiler } from "@codezeniths/zenui/typography/spoiler-text";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

const WORKLOADS = [
  { name: "checkout-api", ns: "production", replicas: "12/12", cpu: "42%", status: "Running" },
  { name: "billing-worker", ns: "production", replicas: "4/4", cpu: "28%", status: "Running" },
  { name: "webhook-proxy", ns: "edge", replicas: "3/3", cpu: "19%", status: "Running" },
  { name: "invoice-cron", ns: "jobs", replicas: "1/1", cpu: "6%", status: "Running" },
] as const;

export function ClustersPage() {
  const [joining, setJoining] = useState(false);

  const simulateNodeScale = () => {
    setJoining(true);
    window.setTimeout(() => {
      setJoining(false);
      toast.success("Node pool-api-03 joined atlas-k8s-01");
    }, 1400);
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Typography as="h1" variant="h3">
              atlas-k8s-01
            </Typography>
            <Badge variant="tint" color="emerald" dot className="font-mono">
              Kubernetes 1.32
            </Badge>
            <Badge variant="tint" color="info" className="font-mono">
              ap-south-1
            </Badge>
          </div>
          <Typography as="p" variant="caption" color="muted">
            Right-click any workload row for quick actions · drag divider to resize connect panel
          </Typography>
        </div>
        <Button type="button" size="sm" variant="primary" onClick={simulateNodeScale} disabled={joining}>
          {joining ? "Joining node..." : "Add worker node"}
        </Button>
      </div>

      {joining ? (
        <Card className="p-6">
          <div className="flex items-center justify-center">
            <OrbitalSpinner color="emerald" label="Bootstrapping pool-api-03" />
          </div>
        </Card>
      ) : null}

      <ResizablePanelGroup orientation="horizontal" className="border-line bg-card min-h-[420px] rounded-xl border">
        <ResizablePanel defaultSize={65} minSize={40}>
          <div className="p-4">
            <Typography as="h2" variant="h6" className="mb-3">
              Workloads
            </Typography>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Deployment</TableHead>
                    <TableHead>Namespace</TableHead>
                    <TableHead>Replicas</TableHead>
                    <TableHead className="text-right">CPU</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {WORKLOADS.map((w) => (
                    <ContextMenu key={w.name}>
                      <ContextMenuTrigger asChild>
                        <TableRow className="cursor-context-menu">
                          <TableCell className="font-mono text-sm font-medium">
                            {w.name}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-foreground-muted">
                            {w.ns}
                          </TableCell>
                          <TableCell className="font-mono text-xs tabular-nums">
                            {w.replicas}
                          </TableCell>
                          <TableCell className="text-right font-mono text-xs tabular-nums">
                            {w.cpu}
                          </TableCell>
                          <TableCell>
                            <Badge variant="tint" color="success" dot>
                              {w.status}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      </ContextMenuTrigger>
                      <ContextMenuContent>
                        <ContextMenuItem onSelect={() => toast.info(`Restarted rollout for ${w.name}`)}>
                          Restart rollout
                        </ContextMenuItem>
                        <ContextMenuItem onSelect={() => toast.info(`Opened logs for ${w.name}`)}>
                          Stream pod logs
                        </ContextMenuItem>
                        <ContextMenuItem onSelect={() => toast.success(`Copied kubectl describe ${w.name}`)}>
                          Copy describe command
                        </ContextMenuItem>
                      </ContextMenuContent>
                    </ContextMenu>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel defaultSize={35} minSize={25}>
          <div className="space-y-4 p-4">
            <CardHeader className="p-0">
              <CardTitle className="text-base">Connect</CardTitle>
              <CardDescription>
                Click the masked certificate token to reveal kubeconfig access.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 p-0">
              <div className="border-line bg-card-inset space-y-2 rounded-lg border p-3 font-mono text-xs">
                <div className="text-foreground-muted">server:</div>
                <div>https://k8s.ap-south-1.internal:6443</div>
                <div className="text-foreground-muted pt-2">bearer-token:</div>
                <div>
                  <Spoiler>vfy_k8s_9f82a4c71b0e44d2a19d8e</Spoiler>
                </div>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => toast.success("Copied vfy kubeconfig command")}
              >
                Copy CLI merge command
              </Button>
            </CardContent>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}
