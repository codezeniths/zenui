import { cva } from "class-variance-authority";

export const otpSlotVariants = cva(
  "relative flex size-12 items-center justify-center rounded-lg border border-line bg-field font-mono text-lg font-medium text-field-foreground outline-none transition-all duration-150 select-none " +
    "data-[active=true]:border-control data-[active=true]:ring-2 data-[active=true]:ring-halo " +
    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive",
  {
    variants: {
      size: {
        sm: "size-9 text-base rounded-md",
        md: "size-12 text-lg rounded-lg",
        lg: "size-14 text-xl rounded-xl",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);
