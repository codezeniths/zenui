import { cva } from "class-variance-authority";

export const uploadDropzoneVariants = cva(
  "relative flex flex-col items-center justify-center p-6 rounded-xl border-2 border-dashed transition-colors duration-150 text-center " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "data-[drag=true]:border-primary data-[drag=true]:bg-primary-subtle " +
    "aria-invalid:border-destructive aria-invalid:bg-destructive-subtle",
  {
    variants: {
      disabled: {
        false:
          "cursor-pointer border-line bg-card text-card-foreground hover:border-primary hover:bg-section",
        true: "cursor-not-allowed border-line bg-inset text-foreground-faint opacity-70 hover:border-foreground-faint hover:bg-card-inset",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);

export const uploadCompactVariants = cva(
  "relative inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-caption font-medium transition-colors " +
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2 " +
    "aria-invalid:border-destructive aria-invalid:text-destructive-ink",
  {
    variants: {
      disabled: {
        false:
          "cursor-pointer border-line bg-section text-section-foreground hover:border-primary hover:bg-card hover:text-card-foreground",
        true: "cursor-not-allowed border-line bg-inset text-foreground-faint opacity-70 hover:border-foreground-faint hover:bg-card-inset",
      },
    },
    defaultVariants: {
      disabled: false,
    },
  },
);
