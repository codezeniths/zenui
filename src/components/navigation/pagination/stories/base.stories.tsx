import { useMemo, useState } from "react";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../index";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "#components/panels/table";
import { Badge } from "#components/primitives/badge";
import preview from "#.storybook/preview";
import { Stage } from "../../../../storybook/kit";
import { title } from "../../../../storybook/title";
import { Typography } from "#components/primitives/typography";

interface SampleRecord {
  id: string;
  title: string;
  category: string;
  owner: string;
  status: "Active" | "Draft" | "Review";
  updated: string;
}

const CATEGORIES = ["Guides", "Templates", "Notes", "Assets", "Specs"] as const;
const OWNERS = [
  "Sam Rivera",
  "Alex Patel",
  "Jordan Kim",
  "Taylor Brooks",
  "Morgan Lee",
] as const;
const STATUSES: ReadonlyArray<SampleRecord["status"]> = [
  "Active",
  "Draft",
  "Review",
];

const TOTAL_PAGES = 10;
const PAGE_SIZE = 5;

const SAMPLE_RECORDS: SampleRecord[] = Array.from(
  { length: TOTAL_PAGES * PAGE_SIZE },
  (_, index) => {
    const num = index + 1;
    const category = CATEGORIES[index % CATEGORIES.length] ?? "Notes";
    const owner = OWNERS[index % OWNERS.length] ?? "Sam Rivera";
    const status = STATUSES[index % STATUSES.length] ?? "Active";
    return {
      id: `DOC-${String(100 + num)}`,
      title: `${category} Item ${num}`,
      category,
      owner,
      status,
      updated: `${(index % 12) + 1}d ago`,
    };
  },
);

function getPageNumbers(
  currentPage: number,
  totalPages: number,
): (number | "ellipsis")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [1];

  if (currentPage > 3) {
    pages.push("ellipsis");
  }

  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (currentPage < totalPages - 2) {
    pages.push("ellipsis");
  }

  pages.push(totalPages);
  return pages;
}

function PaginatedTableDemo({ initialPage = 1 }: { initialPage?: number }) {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const records = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return SAMPLE_RECORDS.slice(start, start + PAGE_SIZE);
  }, [currentPage]);

  const pageNumbers = useMemo(
    () => getPageNumbers(currentPage, TOTAL_PAGES),
    [currentPage],
  );

  const startIndex = (currentPage - 1) * PAGE_SIZE + 1;
  const endIndex = Math.min(currentPage * PAGE_SIZE, SAMPLE_RECORDS.length);

  return (
    <div className="border-line bg-section flex w-full flex-col gap-4 rounded-2xl border p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Typography variant="label" className="text-foreground-emphasis">
          Project Library
        </Typography>
        <Typography
          variant="caption"
          className="text-foreground-muted font-mono"
        >
          Showing {startIndex}–{endIndex} of {SAMPLE_RECORDS.length} (Page{" "}
          {currentPage} of {TOTAL_PAGES})
        </Typography>
      </div>

      <div className="border-line bg-card overflow-x-auto rounded-xl border">
        <Table wrapContainer={false} className="w-full text-xs">
          <TableHeader>
            <TableRow className="border-line bg-inset border-b">
              <TableHead className="px-3 py-2.5">ID</TableHead>
              <TableHead className="px-3 py-2.5">Name</TableHead>
              <TableHead className="px-3 py-2.5">Category</TableHead>
              <TableHead className="px-3 py-2.5">Owner</TableHead>
              <TableHead className="px-3 py-2.5">Status</TableHead>
              <TableHead className="px-3 py-2.5 text-right">Updated</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody className="divide-line divide-y">
            {records.map((record) => (
              <TableRow key={record.id} className="hover:bg-highlight">
                <TableCell className="text-primary-ink px-3 py-2.5 font-mono font-medium">
                  {record.id}
                </TableCell>
                <TableCell className="text-foreground-emphasis px-3 py-2.5 font-medium">
                  {record.title}
                </TableCell>
                <TableCell className="text-foreground-muted px-3 py-2.5">
                  {record.category}
                </TableCell>
                <TableCell className="text-foreground-muted px-3 py-2.5">
                  {record.owner}
                </TableCell>
                <TableCell className="px-3 py-2.5">
                  <Badge
                    variant="tint"
                    color={
                      record.status === "Active"
                        ? "primary"
                        : record.status === "Review"
                          ? "info"
                          : "neutral"
                    }
                    size="xs"
                  >
                    {record.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-foreground-subtle px-3 py-2.5 text-right font-mono">
                  {record.updated}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <div className="border-line flex flex-col items-center justify-between gap-3 border-t pt-3 sm:flex-row">
        <Typography
          variant="caption"
          className="text-foreground-muted font-mono"
        >
          {PAGE_SIZE} items / page
        </Typography>

        <Pagination className="mx-0 w-auto justify-center">
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#prev"
                disabled={currentPage <= 1}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage > 1) setCurrentPage((p) => p - 1);
                }}
              />
            </PaginationItem>

            {pageNumbers.map((page, idx) =>
              page === "ellipsis" ? (
                <PaginationItem key={`ellipsis-${idx}`}>
                  <PaginationEllipsis />
                </PaginationItem>
              ) : (
                <PaginationItem key={page}>
                  <PaginationLink
                    href={`#page-${page}`}
                    isActive={page === currentPage}
                    onClick={(e) => {
                      e.preventDefault();
                      setCurrentPage(page);
                    }}
                  >
                    {page}
                  </PaginationLink>
                </PaginationItem>
              ),
            )}

            <PaginationItem>
              <PaginationNext
                href="#next"
                disabled={currentPage >= TOTAL_PAGES}
                onClick={(e) => {
                  e.preventDefault();
                  if (currentPage < TOTAL_PAGES) setCurrentPage((p) => p + 1);
                }}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}

const meta = preview.meta({
  ...title("navigation", "pagination", "Base"),
  component: Pagination,
});

export default meta;

export const Playground = meta.story({
  render: () => (
    <Stage
      category="Interactive"
      subtitle="Live paginated records"
      title="Pagination playground"
      description="Accessible pagination landmark wired to live record slicing, boundary disablement, and dynamic ellipsis windowing."
      specs={["50 sample records", "10 pages", "aria-current='page'"]}
      surface="ambient"
      align="stretch"
      height="fit"
    >
      <PaginatedTableDemo initialPage={1} />
    </Stage>
  ),
});

export const WindowStates = meta.story({
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10">
      <Stage
        category="States"
        subtitle="Start boundary"
        title="Pagination — Start Page (1 of 10)"
        description="First page active with Previous disabled and a trailing ellipsis window."
        specs={["initialPage={1}", "previous disabled"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <PaginatedTableDemo initialPage={1} />
      </Stage>

      <Stage
        category="States"
        subtitle="Middle window"
        title="Pagination — Middle Page (5 of 10)"
        description="Centered active page displaying dual leading and trailing ellipsis indicators."
        specs={["initialPage={5}", "dual ellipsis"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <PaginatedTableDemo initialPage={5} />
      </Stage>

      <Stage
        category="States"
        subtitle="End boundary"
        title="Pagination — End Page (10 of 10)"
        description="Final page active with Next disabled and a leading ellipsis window."
        specs={["initialPage={10}", "next disabled"]}
        surface="flat"
        align="stretch"
        height="fit"
      >
        <PaginatedTableDemo initialPage={10} />
      </Stage>
    </div>
  ),
});
