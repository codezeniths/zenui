import { cva, type VariantProps } from "class-variance-authority";

export const containerVariants = cva(
  "w-full transition-colors relative font-sans",
  {
    variants: {
      size: {
        "2xs": "max-w-2xs",
        xs: "max-w-xs",
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
        default: "max-w-xl",
        "2xl": "max-w-2xl",
        "3xl": "max-w-3xl",
        prose: "max-w-prose",
        full: "max-w-full",
        screen: "w-screen max-w-none",
      },
      gutter: {
        none: "px-0 zen-container-gutter-none",
        tight: "px-3 sm:px-4 zen-container-gutter-tight",
        default: "px-4 sm:px-6 lg:px-8 zen-container-gutter-default",
        relaxed: "px-6 sm:px-8 lg:px-12 zen-container-gutter-relaxed",
        loose: "px-8 sm:px-12 lg:px-16 zen-container-gutter-loose",
      },
      paddingY: {
        none: "py-0 zen-container-py-none",
        compact: "py-4 sm:py-6 zen-container-py-compact",
        default: "py-6 sm:py-8 lg:py-10 zen-container-py-default",
        section: "py-12 sm:py-16 lg:py-24 zen-container-py-section",
        spacious: "py-16 sm:py-24 lg:py-32 zen-container-py-spacious",
      },
      align: {
        center: "mx-auto",
        start: "mr-auto ml-0",
        end: "ml-auto mr-0",
        stretch: "w-full mx-0",
      },
      variant: {
        default: "bg-transparent text-foreground",
        transparent: "bg-transparent text-foreground",
        background: "bg-background text-foreground",
        inset: "bg-inset text-foreground border border-line",
        section: "bg-section text-section-foreground border-y border-line",
        "section-inset":
          "bg-section-inset text-section-foreground border border-line",
        sidebar: "bg-sidebar text-sidebar-foreground border border-line",
        "sidebar-inset":
          "bg-sidebar-inset text-sidebar-foreground border border-line",
        card: "bg-card text-card-foreground border border-line",
        "card-inset": "bg-card-inset text-card-foreground border border-line",
        dialog: "bg-dialog text-dialog-foreground border border-line",
        "dialog-inset":
          "bg-dialog-inset text-dialog-foreground border border-line",
        popover: "bg-popover text-popover-foreground border border-line",
        "popover-inset":
          "bg-popover-inset text-popover-foreground border border-line",
        glass: "glass-panel text-foreground backdrop-blur-md",
        primary:
          "bg-primary-subtle text-primary-ink border border-primary-muted",
        secondary: "bg-secondary-subtle text-secondary-ink border border-line",
        success:
          "bg-success-subtle text-success-ink border border-success-muted",
        warning:
          "bg-warning-subtle text-warning-ink border border-warning-muted",
        destructive:
          "bg-destructive-subtle text-destructive-ink border border-destructive-muted",
        info: "bg-info-subtle text-info-ink border border-info-muted",
      },
      border: {
        none: "border-0",
        all: "border border-line",
        top: "border-t border-line",
        bottom: "border-b border-line",
        y: "border-y border-line",
        x: "border-x border-line",
        subtle: "border border-line",
        strong: "border border-control",
      },
      radius: {
        none: "rounded-none",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        "2xl": "rounded-2xl",
        "3xl": "rounded-3xl",
        full: "rounded-full",
      },
      containerQuery: {
        true: "@container/container",
        false: "",
      },
    },
    defaultVariants: {
      size: "default",
      gutter: "default",
      paddingY: "none",
      align: "center",
      variant: "default",
      border: "none",
      radius: "none",
      containerQuery: true,
    },
  },
);

export type ContainerVariantProps = VariantProps<typeof containerVariants>;
export type ContainerSize = NonNullable<ContainerVariantProps["size"]>;
export type ContainerGutter = NonNullable<ContainerVariantProps["gutter"]>;
export type ContainerPaddingY = NonNullable<ContainerVariantProps["paddingY"]>;
export type ContainerAlign = NonNullable<ContainerVariantProps["align"]>;
export type ContainerVariant = NonNullable<ContainerVariantProps["variant"]>;
export type ContainerBorder = NonNullable<ContainerVariantProps["border"]>;
export type ContainerRadius = NonNullable<ContainerVariantProps["radius"]>;
