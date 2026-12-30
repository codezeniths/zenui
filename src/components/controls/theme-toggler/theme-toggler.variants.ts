import { cva, type VariantProps } from "class-variance-authority";

/**
 * Styling variants for the ThemeToggler button.
 */
export const themeTogglerVariants = cva(
  [
    "relative inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap font-medium transition-colors",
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
        sm: "text-xs [&_svg]:size-4",
        md: "text-sm [&_svg]:size-4.5",
        lg: "text-base [&_svg]:size-5",
        icon: "text-sm [&_svg]:size-5",
      },
      shape: {
        rounded: "rounded-md",
        circle: "rounded-full",
      },
      showLabel: {
        false: "p-0",
        true: "w-auto",
      },
    },
    compoundVariants: [
      { size: "sm", showLabel: false, className: "size-8" },
      { size: "md", showLabel: false, className: "size-9" },
      { size: "lg", showLabel: false, className: "size-10" },
      { size: "icon", showLabel: false, className: "size-9" },
      { size: "sm", showLabel: true, className: "h-8 gap-1.5 px-2.5" },
      { size: "md", showLabel: true, className: "h-9 gap-2 px-3.5" },
      { size: "lg", showLabel: true, className: "h-10 gap-2 px-4" },
      { size: "icon", showLabel: true, className: "h-9 gap-2 px-3.5" },
    ],
    defaultVariants: {
      variant: "ghost",
      size: "icon",
      shape: "rounded",
      showLabel: false,
    },
  },
);

export type ThemeTogglerVariantProps = VariantProps<
  typeof themeTogglerVariants
>;
