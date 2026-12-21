import type * as React from "react";

import type { TableRowVariantProps, TableVariantProps } from "./table.variants";

export interface TableProps
  extends React.ComponentProps<"table">, TableVariantProps {
  /** When true, wraps the table inside an overflow-x-auto container. */
  wrapContainer?: boolean | undefined;
  containerClassName?: string | undefined;
  containerProps?: React.ComponentProps<"div"> | undefined;
}

export type TableHeaderProps = React.ComponentProps<"thead">;
export type TableBodyProps = React.ComponentProps<"tbody">;
export type TableFooterProps = React.ComponentProps<"tfoot">;

export interface TableRowProps
  extends React.ComponentProps<"tr">, TableRowVariantProps {
  selected?: boolean | undefined;
}

export type TableHeadProps = React.ComponentProps<"th">;
export type TableCellProps = React.ComponentProps<"td">;
export type TableCaptionProps = React.ComponentProps<"caption">;
export type TableContainerProps = React.ComponentProps<"div">;
