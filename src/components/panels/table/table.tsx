import { cn } from "#lib/cn";

import type {
  TableBodyProps,
  TableCaptionProps,
  TableCellProps,
  TableContainerProps,
  TableFooterProps,
  TableHeaderProps,
  TableHeadProps,
  TableProps,
  TableRowProps,
} from "./types";
import { tableRowVariants, tableVariants } from "./table.variants";

export function TableContainer({
  className,
  children,
  ...props
}: TableContainerProps) {
  return (
    <div
      data-slot="table-container"
      className={cn(
        "border-line bg-card text-card-foreground relative w-full overflow-x-auto rounded-lg border",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function Table({
  className,
  variant = "default",
  density = "default",
  wrapContainer = true,
  containerClassName,
  containerProps,
  children,
  ...props
}: TableProps) {
  const tableElement = (
    <table
      data-slot="table"
      data-variant={variant}
      data-density={density}
      className={cn(tableVariants({ variant, density }), className)}
      {...props}
    >
      {children}
    </table>
  );

  if (wrapContainer) {
    return (
      <TableContainer className={containerClassName} {...containerProps}>
        {tableElement}
      </TableContainer>
    );
  }

  return tableElement;
}

export function TableHeader({
  className,
  children,
  ...props
}: TableHeaderProps) {
  return (
    <thead
      data-slot="table-header"
      className={cn("[&_tr]:border-line bg-inset [&_tr]:border-b", className)}
      {...props}
    >
      {children}
    </thead>
  );
}

export function TableBody({ className, children, ...props }: TableBodyProps) {
  return (
    <tbody
      data-slot="table-body"
      className={cn(
        "divide-line divide-y [&_tr:last-child]:border-0",
        className,
      )}
      {...props}
    >
      {children}
    </tbody>
  );
}

export function TableFooter({
  className,
  children,
  ...props
}: TableFooterProps) {
  return (
    <tfoot
      data-slot="table-footer"
      className={cn(
        "border-line bg-section text-section-foreground border-t font-medium [&>tr]:last:border-b-0",
        className,
      )}
      {...props}
    >
      {children}
    </tfoot>
  );
}

export function TableRow({
  className,
  interactive = true,
  selected,
  children,
  ...props
}: TableRowProps) {
  return (
    <tr
      data-slot="table-row"
      data-state={selected ? "selected" : undefined}
      className={cn(tableRowVariants({ interactive }), className)}
      {...props}
    >
      {children}
    </tr>
  );
}

export function TableHead({ className, children, ...props }: TableHeadProps) {
  return (
    <th
      data-slot="table-head"
      className={cn(
        "text-foreground-emphasis text-left align-middle font-medium whitespace-nowrap select-none [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({ className, children, ...props }: TableCellProps) {
  return (
    <td
      data-slot="table-cell"
      className={cn(
        "text-foreground align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0",
        className,
      )}
      {...props}
    >
      {children}
    </td>
  );
}

export function TableCaption({
  className,
  children,
  ...props
}: TableCaptionProps) {
  return (
    <caption
      data-slot="table-caption"
      className={cn("text-foreground-subtle mt-4 text-xs italic", className)}
      {...props}
    >
      {children}
    </caption>
  );
}
