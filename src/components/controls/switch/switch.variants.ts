import { cva } from "class-variance-authority";

export const switchVariants = cva(
  "peer inline-flex shrink-0 cursor-pointer items-center rounded-full border border-control transition-colors duration-200 outline-none " +
    "bg-inset focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        sm: "h-4 w-7",
        md: "h-6 w-11",
        lg: "h-7 w-14",
      },
      color: {
        primary:
          "data-[state=checked]:bg-primary data-[state=checked]:border-primary",
        success:
          "data-[state=checked]:bg-success data-[state=checked]:border-success",
      },
    },
    defaultVariants: {
      size: "md",
      color: "primary",
    },
  },
);

export const switchThumbVariants = cva(
  "pointer-events-none flex items-center justify-center rounded-full bg-card border border-line transition-transform duration-200 text-card-foreground data-[state=checked]:border-transparent",
  {
    variants: {
      size: {
        sm: "size-3 data-[state=checked]:translate-x-3 data-[state=unchecked]:translate-x-0 [&>svg]:size-2",
        md: "size-5 data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0 [&>svg]:size-3",
        lg: "size-6 data-[state=checked]:translate-x-7 data-[state=unchecked]:translate-x-0 [&>svg]:size-3.5",
      },
      color: {
        primary:
          "data-[state=checked]:bg-primary-foreground data-[state=checked]:text-primary",
        success:
          "data-[state=checked]:bg-success-foreground data-[state=checked]:text-success",
      },
    },
    defaultVariants: {
      size: "md",
      color: "primary",
    },
  },
);
