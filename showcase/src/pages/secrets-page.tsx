import {
  Card,
  CardContent,
} from "@codezeniths/zenui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@codezeniths/zenui/dialog";
import { Field, FieldLabel } from "@codezeniths/zenui/field";
import { type FormEvent, useState } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@codezeniths/zenui/hovercard";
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
import { Input } from "@codezeniths/zenui/input";
import { Plus } from "lucide-react";
import { SearchInput } from "@codezeniths/zenui/search-input";
import { Spoiler } from "@codezeniths/zenui/typography/spoiler-text";
import { toast } from "@codezeniths/zenui/toast";
import { Typography } from "@codezeniths/zenui/typography";

interface SecretRow {
  key: string;
  env: string;
  version: string;
  value: string;
  actor: string;
  updated: string;
}

const INITIAL_SECRETS: SecretRow[] = [
  { key: "DATABASE_URL", env: "production", version: "v4", value: "postgres://nw:s3cr3t@orders-db.internal/app", actor: "Aarav Mehta", updated: "2d ago" },
  { key: "REDIS_URL", env: "production", version: "v2", value: "rediss://session-cache.internal:6380", actor: "Rohan Desai", updated: "9d ago" },
  { key: "STRIPE_WEBHOOK_SECRET", env: "production", version: "v7", value: "whsec_live_84b1d9e02f1c90", actor: "Priya Nair", updated: "5h ago" },
];

export function SecretsPage() {
  const [secrets, setSecrets] = useState<SecretRow[]>(INITIAL_SECRETS);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [keyName, setKeyName] = useState("");
  const [val, setVal] = useState("");

  const filtered = secrets.filter((s) =>
    s.key.toLowerCase().includes(query.toLowerCase()),
  );

  const handleCreate = (e: FormEvent) => {
    e.preventDefault();
    if (!keyName.trim() || !val.trim()) return;
    setSecrets((prev) => [
      {
        key: keyName.trim().toUpperCase(),
        env: "production",
        version: "v1",
        value: val.trim(),
        actor: "Aarav Mehta",
        updated: "Just now",
      },
      ...prev,
    ]);
    setKeyName("");
    setVal("");
    setOpen(false);
    toast.success("Secret encrypted and stored");
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <Typography as="h1" variant="h3">
            Secrets
          </Typography>
          <Typography as="p" variant="caption" color="muted">
            Click any masked value to reveal · hover an actor for access audit details.
          </Typography>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="w-56">
            <SearchInput
              value={query}
              onChange={setQuery}
              placeholder="Search keys..."
            />
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button size="sm" variant="primary" className="gap-1.5">
                <Plus className="size-4" aria-hidden="true" />
                Add secret
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>New encrypted secret</DialogTitle>
                <DialogDescription>
                  Injected at runtime across atlas-prod services in ap-south-1.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreate} className="space-y-4">
                <Field>
                  <FieldLabel htmlFor="secret-key">Key name</FieldLabel>
                  <Input id="secret-key" value={keyName} onChange={(e) => setKeyName(e.target.value)} placeholder="RESEND_API_KEY" required />
                </Field>
                <Field>
                  <FieldLabel htmlFor="secret-val">Value</FieldLabel>
                  <Input id="secret-val" type="password" value={val} onChange={(e) => setVal(e.target.value)} placeholder="••••••••" required />
                </Field>
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary">
                    Save secret
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Key</TableHead>
                  <TableHead>Environment</TableHead>
                  <TableHead>Value</TableHead>
                  <TableHead>Version</TableHead>
                  <TableHead className="text-right">Last rotated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((s) => (
                  <TableRow key={s.key}>
                    <TableCell className="font-mono text-sm font-medium">
                      {s.key}
                    </TableCell>
                    <TableCell>
                      <Badge variant="tint" color="secondary" className="font-mono">
                        {s.env}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      <Spoiler>{s.value}</Spoiler>
                    </TableCell>
                    <TableCell className="font-mono text-xs">
                      {s.version}
                    </TableCell>
                    <TableCell className="text-right text-xs">
                      <HoverCard>
                        <HoverCardTrigger asChild>
                          <Button variant="link" size="xs" className="h-auto p-0 font-mono">
                            {s.updated}
                          </Button>
                        </HoverCardTrigger>
                        <HoverCardContent className="w-60 space-y-1 text-xs">
                          <Typography as="p" variant="label">
                            {s.actor}
                          </Typography>
                          <Typography as="p" variant="caption" color="muted">
                            Rotated {s.key} ({s.version}) in {s.env}
                          </Typography>
                        </HoverCardContent>
                      </HoverCard>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
