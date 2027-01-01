import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@codezeniths/zenui/alert-dialog";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import { Field, FieldLabel } from "@codezeniths/zenui/field";
import { type FormEvent, useState } from "react";
import { RefreshCw, Trash2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@codezeniths/zenui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@codezeniths/zenui/tooltip";

import { Badge } from "@codezeniths/zenui/badge";
import { Button } from "@codezeniths/zenui/button";
import { Input } from "@codezeniths/zenui/input";
import { Switch } from "@codezeniths/zenui/switch";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

interface DnsRecord {
  id: string;
  type: string;
  host: string;
  value: string;
  proxied: boolean;
}

const INITIAL_RECORDS: DnsRecord[] = [
  { id: "r1", type: "ALIAS", host: "@", value: "edge.ap-south-1.internal", proxied: true },
  { id: "r2", type: "CNAME", host: "api", value: "checkout-api.internal", proxied: true },
  { id: "r3", type: "TXT", host: "_verify", value: "vfy-site=nw-91f4c", proxied: false },
];

export function DomainsPage() {
  const [records, setRecords] = useState<DnsRecord[]>(INITIAL_RECORDS);
  const [type, setType] = useState("CNAME");
  const [host, setHost] = useState("");
  const [value, setValue] = useState("");
  const [proxied, setProxied] = useState(true);

  const addRecord = (e: FormEvent) => {
    e.preventDefault();
    if (!host.trim() || !value.trim()) return;
    setRecords((prev) => [
      ...prev,
      { id: `r-${Date.now()}`, type, host: host.trim(), value: value.trim(), proxied },
    ]);
    setHost("");
    setValue("");
    toast.success("DNS record added");
  };

  return (
    <TooltipProvider>
      <div className="mx-auto w-full max-w-7xl space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Typography as="h1" variant="h3">
                Domains &amp; TLS
              </Typography>
              <Badge variant="tint" color="olive" className="font-mono">
                northwindlabs.example
              </Badge>
            </div>
            <Typography as="p" variant="caption" color="muted">
              DNS records, automatic certificates, CDN cache purge, and edge proxy controls.
            </Typography>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="gap-1.5"
                onClick={() => toast.success("CDN cache purged globally")}
              >
                <RefreshCw className="size-3.5" aria-hidden="true" />
                Purge cache
              </Button>
            </TooltipTrigger>
            <TooltipContent>Invalidate cached assets across all 5 PoPs</TooltipContent>
          </Tooltip>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Add DNS record</CardTitle>
            <CardDescription>Changes propagate globally in under 15 seconds</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={addRecord} className="grid grid-cols-1 items-end gap-3 md:grid-cols-12">
              <div className="md:col-span-2">
                <Field>
                  <FieldLabel htmlFor="dns-type">Type</FieldLabel>
                  <Select value={type} onValueChange={setType}>
                    <SelectTrigger id="dns-type">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">A</SelectItem>
                      <SelectItem value="CNAME">CNAME</SelectItem>
                      <SelectItem value="ALIAS">ALIAS</SelectItem>
                      <SelectItem value="TXT">TXT</SelectItem>
                    </SelectContent>
                  </Select>
                </Field>
              </div>
              <div className="md:col-span-3">
                <Field>
                  <FieldLabel htmlFor="dns-host">Host</FieldLabel>
                  <Input id="dns-host" value={host} onChange={(e) => setHost(e.target.value)} placeholder="docs" />
                </Field>
              </div>
              <div className="md:col-span-4">
                <Field>
                  <FieldLabel htmlFor="dns-value">Target</FieldLabel>
                  <Input id="dns-value" value={value} onChange={(e) => setValue(e.target.value)} placeholder="edge.ap-south-1.internal" />
                </Field>
              </div>
              <div className="flex items-center justify-between gap-2 pb-1 md:col-span-3">
                <div className="inline-flex items-center gap-2 text-xs">
                  <Switch id="dns-proxy" checked={proxied} onCheckedChange={setProxied} />
                  <label htmlFor="dns-proxy" className="cursor-pointer select-none">
                    Proxy CDN
                  </label>
                </div>
                <Button type="submit" size="sm" variant="primary">
                  Add
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Host</TableHead>
                    <TableHead>Value</TableHead>
                    <TableHead>Edge Proxy</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((rec) => (
                    <TableRow key={rec.id}>
                      <TableCell>
                        <Badge variant="tint" color="olive" className="font-mono">
                          {rec.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm">{rec.host}</TableCell>
                      <TableCell className="font-mono text-xs text-foreground-muted">
                        {rec.value}
                      </TableCell>
                      <TableCell>
                        <Switch
                          checked={rec.proxied}
                          aria-label={`Toggle edge proxy for ${rec.host}`}
                          onCheckedChange={(checked) =>
                            setRecords((prev) =>
                              prev.map((item) =>
                                item.id === rec.id ? { ...item, proxied: checked } : item,
                              ),
                            )
                          }
                        />
                      </TableCell>
                      <TableCell className="text-right">
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="ghost" size="icon-xs" aria-label={`Delete ${rec.host}`}>
                              <Trash2 className="text-destructive-ink size-3.5" aria-hidden="true" />
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent>
                            <AlertDialogHeader>
                              <AlertDialogTitle>Delete DNS record?</AlertDialogTitle>
                              <AlertDialogDescription>
                                Removing {rec.host} ({rec.type}) may interrupt live traffic.
                              </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Cancel</AlertDialogCancel>
                              <AlertDialogAction
                                onClick={() => {
                                  setRecords((prev) => prev.filter((item) => item.id !== rec.id));
                                  toast.success(`Removed ${rec.host}`);
                                }}
                              >
                                Delete
                              </AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}
