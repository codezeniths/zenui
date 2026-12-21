import { cva } from "class-variance-authority";

export const radioItemVariants = cva(
  "peer relative flex aspect-square shrink-0 items-center justify-center rounded-full outline-none transition-colors duration-150 " +
    "border border-line bg-field " +
    "hover:border-control " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "data-[state=checked]:border-primary " +
    "disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-inset",
  {
    variants: {
      size: {
        sm: "size-3.5",
        md: "size-4",
        lg: "size-5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
