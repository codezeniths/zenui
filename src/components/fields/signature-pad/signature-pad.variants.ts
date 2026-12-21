import { cva } from "class-variance-authority";

export const signaturePadVariants = cva(
  "w-full select-none overflow-hidden transition-colors duration-150 font-sans " +
    "focus-within:outline-none data-[disabled=true]:opacity-60 data-[disabled=true]:cursor-not-allowed",
  {
    variants: {
      variant: {
        default:
          "border border-control bg-field text-field-foreground focus-within:border-halo",
        surface:
          "border border-line bg-card text-card-foreground focus-within:border-control",
        subtle:
          "border border-line bg-inset text-foreground focus-within:border-control",
        glass:
          "glass-panel border border-line text-field-foreground backdrop-blur-md focus-within:border-primary",
        outline:
          "border border-line bg-transparent text-foreground focus-within:border-control",
      },
      radius: {
        sm: "rounded-lg",
        default: "rounded-xl",
        lg: "rounded-2xl",
        none: "rounded-none",
      },
    },
    defaultVariants: {
      variant: "default",
      radius: "default",
    },
  },
);

export const signatureCanvasVariants = cva("relative w-full", {
  variants: {
    size: {
      sm: "h-36",
      md: "h-52",
      lg: "h-64",
    },
    ink: {
      ballpoint: "text-info-ink",
      primary: "text-primary-ink",
      secondary: "text-secondary-ink",
      neutral: "text-foreground-emphasis",
    },
  },
  defaultVariants: {
    size: "md",
    ink: "ballpoint",
  },
});
