import { cva, type VariantProps } from "class-variance-authority";

export const tableVariants = cva(
  "w-full caption-bottom text-sm border-collapse select-text",
  {
    variants: {
      variant: {
        default: "",
        striped: "[&_tbody_tr:nth-child(even)]:bg-inset",
        bordered:
          "border border-line [&_th]:border [&_th]:border-line [&_td]:border [&_td]:border-line",
        borderless: "[&_tr]:border-0 [&_th]:border-0 [&_td]:border-0",
      },
      density: {
        default: "[&_th]:py-3 [&_th]:px-4 [&_td]:py-3 [&_td]:px-4",
        dense:
          "[&_th]:py-1.5 [&_th]:px-2.5 [&_td]:py-1.5 [&_td]:px-2.5 text-xs",
        spacious: "[&_th]:py-4 [&_th]:px-6 [&_td]:py-4 [&_td]:px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "default",
      density: "default",
    },
  },
);

export type TableVariantProps = VariantProps<typeof tableVariants>;

export const tableRowVariants = cva(
  "border-b border-line transition-colors duration-150 data-[state=selected]:bg-primary-subtle data-[state=selected]:text-primary-ink",
  {
    variants: {
      interactive: {
        true: "hover:bg-highlight cursor-pointer",
        false: "",
      },
    },
    defaultVariants: {
      interactive: true,
    },
  },
);

export type TableRowVariantProps = VariantProps<typeof tableRowVariants>;
