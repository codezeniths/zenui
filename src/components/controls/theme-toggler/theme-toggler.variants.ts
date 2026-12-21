import { cva, type VariantProps } from "class-variance-authority";

/**
 * Styling variants for the ThemeToggler button.
 */
export const themeTogglerVariants = cva(
  [
    "relative inline-flex cursor-pointer select-none items-center justify-center font-medium transition-colors",
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
    "disabled:pointer-events-none disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        ghost:
          "bg-transparent text-foreground-muted hover:bg-section hover:text-section-foreground",
        outline:
          "border border-line bg-card text-card-foreground hover:bg-section hover:text-section-foreground",
        glass:
          "border border-line bg-card text-card-foreground backdrop-blur-md hover:bg-section hover:text-section-foreground",
        subtle:
          "border border-line bg-inset text-foreground hover:bg-section hover:text-section-foreground",
      },
      size: {
        sm: "size-8 text-xs [&_svg]:size-4",
        md: "size-9 text-sm [&_svg]:size-4.5",
        lg: "size-10 text-base [&_svg]:size-5",
        icon: "size-9 p-0 [&_svg]:size-5",
      },
      shape: {
        rounded: "rounded-md",
        circle: "rounded-full",
      },
    },
    defaultVariants: {
      variant: "ghost",
      size: "icon",
      shape: "rounded",
    },
  },
);

export type ThemeTogglerVariantProps = VariantProps<
  typeof themeTogglerVariants
>;
