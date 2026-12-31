"use client";

import type * as React from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";
import { Typography } from "#components/primitives/typography";

import type {
  PaginationContentProps,
  PaginationEllipsisProps,
  PaginationItemProps,
  PaginationLinkProps,
  PaginationNextProps,
  PaginationPreviousProps,
  PaginationProps,
} from "./types";
import { paginationLinkVariants } from "./pagination.variants";

export function Pagination({ className, ...props }: PaginationProps) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn(
        "mx-auto flex w-full justify-center select-none",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationContent({
  className,
  ...props
}: PaginationContentProps) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-2", className)}
      {...props}
    />
  );
}

export function PaginationItem({ className, ...props }: PaginationItemProps) {
  return (
    <li
      data-slot="pagination-item"
      className={cn("list-none", className)}
      {...props}
    />
  );
}

export function PaginationLink({
  className,
  isActive = false,
  disabled = false,
  size = "default",
  asChild = false,
  onClick,
  ...props
}: PaginationLinkProps) {
  const Comp = asChild ? Slot : "a";

  return (
    <Comp
      aria-current={isActive ? "page" : undefined}
      aria-disabled={disabled ? "true" : undefined}
      data-slot="pagination-link"
      data-active={isActive ? "true" : undefined}
      data-disabled={disabled ? "true" : undefined}
      tabIndex={disabled ? -1 : undefined}
      onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      className={cn(
        paginationLinkVariants({ isActive, size }),
        disabled && "pointer-events-none cursor-not-allowed opacity-40",
        className,
      )}
      {...props}
    />
  );
}

export function PaginationPrevious({
  className,
  disabled = false,
  ...props
}: PaginationPreviousProps) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      data-slot="pagination-previous"
      disabled={disabled}
      className={cn("gap-1.5 px-3.5", className)}
      {...props}
    >
      <ChevronLeft aria-hidden="true" className="size-4 shrink-0" />
      <Typography<"span"> as="span" className="hidden sm:inline">
        Previous
      </Typography>
    </PaginationLink>
  );
}

export function PaginationNext({
  className,
  disabled = false,
  ...props
}: PaginationNextProps) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      data-slot="pagination-next"
      disabled={disabled}
      className={cn("gap-1.5 px-3.5", className)}
      {...props}
    >
      <Typography<"span"> as="span" className="hidden sm:inline">
        Next
      </Typography>
      <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
    </PaginationLink>
  );
}

export function PaginationEllipsis({
  className,
  ...props
}: PaginationEllipsisProps) {
  return (
    <Typography<"span">
      as="span"
      aria-hidden="true"
      data-slot="pagination-ellipsis"
      className={cn(
        "text-foreground-muted flex size-9 items-center justify-center",
        className,
      )}
      {...props}
    >
      <MoreHorizontal aria-hidden="true" className="size-4" />
      <Typography<"span"> as="span" className="sr-only">
        More pages
      </Typography>
    </Typography>
  );
}
