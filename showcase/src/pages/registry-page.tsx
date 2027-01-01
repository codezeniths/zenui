import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@codezeniths/zenui/card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@codezeniths/zenui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@codezeniths/zenui/table";

import { Badge } from "@codezeniths/zenui/badge";
import { SearchInput } from "@codezeniths/zenui/search-input";
import { StatusSpinner } from "@codezeniths/zenui/spinner/status-spinner";
import { Typography } from "@codezeniths/zenui/typography";
import { useState } from "react";

const IMAGES = [
  { repo: "checkout-api", tag: "91f4c2a", size: "118 MB", scan: "success" as const, vulns: "0 critical", pushed: "12m ago" },
  { repo: "checkout-api", tag: "84b1d9e", size: "119 MB", scan: "loading" as const, vulns: "Scanning", pushed: "3m ago" },
  { repo: "billing-worker", tag: "4c92a0f", size: "84 MB", scan: "success" as const, vulns: "0 critical", pushed: "2h ago" },
  { repo: "webhook-proxy", tag: "d17e3b2", size: "42 MB", scan: "warning" as const, vulns: "1 medium", pushed: "Yesterday" },
] as const;

export function RegistryPage() {
  const [query, setQuery] = useState("");
  const filtered = IMAGES.filter(
    (img) =>
      img.repo.toLowerCase().includes(query.toLowerCase()) ||
      img.tag.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Typography as="h1" variant="h3">
              Container registry
            </Typography>
            <Badge variant="tint" color="teal" className="font-mono">
              registry.internal
            </Badge>
          </div>
          <Typography as="p" variant="caption" color="muted">
            Signed immutable tags with automated SBOM and CVE scans.
          </Typography>
        </div>
        <div className="w-full sm:w-64">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Filter repositories..."
          />
        </div>
      </div>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Image tags</CardTitle>
          <CardDescription>Showing {filtered.length} tags in atlas-prod</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Repository</TableHead>
                  <TableHead>Tag</TableHead>
                  <TableHead>Scan</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead className="text-right">Pushed</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((img) => (
                  <TableRow key={`${img.repo}-${img.tag}`}>
                    <TableCell className="font-mono text-sm font-medium">
                      {img.repo}
                    </TableCell>
                    <TableCell>
                      <Badge variant="tint" color="teal" className="font-mono">
                        {img.tag}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-2 text-xs">
                        <StatusSpinner status={img.scan} size={16} />
                        {img.vulns}
                      </span>
                    </TableCell>
                    <TableCell className="font-mono text-xs tabular-nums">
                      {img.size}
                    </TableCell>
                    <TableCell className="text-right font-mono text-xs text-foreground-muted">
                      {img.pushed}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="border-line border-t p-3">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious href="#prev" />
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#1" isActive>
                    1
                  </PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationLink href="#2">2</PaginationLink>
                </PaginationItem>
                <PaginationItem>
                  <PaginationNext href="#next" />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
