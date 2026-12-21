import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type { paginationLinkVariants } from "./pagination.variants";

export type PaginationProps = React.ComponentProps<"nav">;
export type PaginationContentProps = React.ComponentProps<"ul">;
export type PaginationItemProps = React.ComponentProps<"li">;

export interface PaginationLinkProps
  extends
    React.ComponentProps<"a">,
    VariantProps<typeof paginationLinkVariants> {
  disabled?: boolean | undefined;
  asChild?: boolean | undefined;
}

export type PaginationPreviousProps = PaginationLinkProps;
export type PaginationNextProps = PaginationLinkProps;
export type PaginationEllipsisProps = Omit<
  React.ComponentProps<"span">,
  "color"
>;
