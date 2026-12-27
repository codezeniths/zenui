import { cva, type VariantProps } from "class-variance-authority";

/**
 * Button style variants mapped strictly to shared semantic color, surface,
 * and radius tokens with zero opacity-modifier hacks.
 */
export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center font-sans font-medium transition-all select-none relative",
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
    "disabled:pointer-events-none aria-disabled:pointer-events-none",
    "cursor-pointer",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-primary-foreground hover:bg-primary-emphasis active:bg-primary-emphasis border border-primary",
        "primary-tint":
          "bg-primary-subtle text-primary-ink border hover:bg-primary-muted active:bg-primary-muted",
        "primary-outline":
          "border bg-transparent text-primary-ink hover:bg-primary-subtle active:bg-primary-muted",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary-emphasis active:bg-secondary-emphasis border border-line",
        "secondary-tint":
          "bg-secondary-subtle text-secondary-ink border hover:bg-secondary-muted active:bg-secondary-muted",
        "secondary-outline":
          "border bg-transparent text-secondary-ink hover:bg-secondary-subtle active:bg-secondary-muted",
        outline:
          "border border-control bg-transparent text-foreground hover:bg-highlight active:bg-highlight",
        subtle:
          "bg-inset text-foreground border border-line hover:bg-highlight active:bg-highlight",
        ghost:
          "bg-transparent text-foreground hover:bg-highlight active:bg-highlight",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-emphasis active:bg-destructive-emphasis border border-destructive",
        "destructive-tint":
          "bg-destructive-subtle text-destructive-ink border hover:bg-destructive-muted active:bg-destructive-muted",
        "destructive-outline":
          "border bg-transparent text-destructive-ink hover:bg-destructive-subtle active:bg-destructive-muted",
        success:
          "bg-success text-success-foreground hover:bg-success-emphasis active:bg-success-emphasis border border-success",
        "success-tint":
          "bg-success-subtle text-success-ink border hover:bg-success-muted active:bg-success-muted",
        "success-outline":
          "border bg-transparent text-success-ink hover:bg-success-subtle active:bg-success-muted",
        warning:
          "bg-warning text-warning-foreground hover:bg-warning-emphasis active:bg-warning-emphasis border border-warning",
        "warning-tint":
          "bg-warning-subtle text-warning-ink border hover:bg-warning-muted active:bg-warning-muted",
        "warning-outline":
          "border bg-transparent text-warning-ink hover:bg-warning-subtle active:bg-warning-muted",
        info: "bg-info text-info-foreground hover:bg-info-emphasis active:bg-info-emphasis border border-info",
        "info-tint":
          "bg-info-subtle text-info-ink border hover:bg-info-muted active:bg-info-muted",
        "info-outline":
          "border bg-transparent text-info-ink hover:bg-info-subtle active:bg-info-muted",
        link: "text-primary-ink underline-offset-4 hover:underline p-0 h-auto bg-transparent border-none rounded-none shadow-none font-normal",
        unstyled: "",
      },
      size: {
        xs: "h-7 px-2.5 text-xs rounded-xs gap-1.5",
        sm: "h-8 px-3 text-caption rounded-sm gap-1.5",
        md: "h-10 px-4 text-label rounded-sm gap-2",
        lg: "h-12 px-6 text-base rounded-sm gap-2.5",
        xl: "h-14 px-8 text-h6 rounded-sm gap-3 font-semibold",
        "icon-xs":
          "size-7 min-w-7 min-h-7 p-0 rounded-xs shrink-0 aspect-square justify-center",
        "icon-sm":
          "size-8 min-w-8 min-h-8 p-0 rounded-sm shrink-0 aspect-square justify-center",
        "icon-md":
          "size-10 min-w-10 min-h-10 p-0 rounded-sm shrink-0 aspect-square justify-center",
        "icon-lg":
          "size-12 min-w-12 min-h-12 p-0 rounded-sm shrink-0 aspect-square justify-center",
        "icon-xs-full":
          "size-7 min-w-7 min-h-7 p-0 rounded-full shrink-0 aspect-square justify-center",
        "icon-sm-full":
          "size-8 min-w-8 min-h-8 p-0 rounded-full shrink-0 aspect-square justify-center",
        "icon-md-full":
          "size-10 min-w-10 min-h-10 p-0 rounded-full shrink-0 aspect-square justify-center",
        "icon-lg-full":
          "size-12 min-w-12 min-h-12 p-0 rounded-full shrink-0 aspect-square justify-center",
        unstyled: "",
      },
      radius: {
        default: "",
        none: "rounded-none",
        xs: "rounded-xs",
        sm: "rounded-sm",
        md: "rounded-sm",
        lg: "rounded-sm",
        xl: "rounded-sm",
        full: "rounded-full",
      },
      width: {
        auto: "",
        full: "w-full",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      radius: "default",
      width: "auto",
    },
  },
);

export type ButtonVariantProps = VariantProps<typeof buttonVariants>;
export type ButtonSize = NonNullable<ButtonVariantProps["size"]>;
export type ButtonVariant = NonNullable<ButtonVariantProps["variant"]>;
export type ButtonRadius = NonNullable<ButtonVariantProps["radius"]>;
export type ButtonWidth = NonNullable<ButtonVariantProps["width"]>;

/**
 * Variant-matched `disabled:` utility overrides so active loading and reactive
 * status states preserve their semantic colors instead of falling back to
 * `button.tsx`'s neutral `disabled:bg-inset` styling.
 */
export const BUTTON_ACTIVE_DISABLED_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "disabled:bg-primary disabled:text-primary-foreground disabled:border-primary",
  "primary-tint":
    "disabled:bg-primary-subtle disabled:text-primary-ink disabled:border-primary-muted",
  "primary-outline":
    "disabled:bg-transparent disabled:text-primary-ink disabled:border-primary-muted",
  secondary:
    "disabled:bg-secondary disabled:text-secondary-foreground disabled:border-line",
  "secondary-tint":
    "disabled:bg-secondary-subtle disabled:text-secondary-ink disabled:border-secondary-muted",
  "secondary-outline":
    "disabled:bg-transparent disabled:text-secondary-ink disabled:border-secondary-muted",
  outline:
    "disabled:bg-transparent disabled:text-foreground disabled:border-control",
  subtle: "disabled:bg-inset disabled:text-foreground disabled:border-line",
  ghost:
    "disabled:bg-transparent disabled:text-foreground disabled:border-transparent",
  destructive:
    "disabled:bg-destructive disabled:text-destructive-foreground disabled:border-destructive",
  "destructive-tint":
    "disabled:bg-destructive-subtle disabled:text-destructive-ink disabled:border-destructive-muted",
  "destructive-outline":
    "disabled:bg-transparent disabled:text-destructive-ink disabled:border-destructive-muted",
  success:
    "disabled:bg-success disabled:text-success-foreground disabled:border-success",
  "success-tint":
    "disabled:bg-success-subtle disabled:text-success-ink disabled:border-success-muted",
  "success-outline":
    "disabled:bg-transparent disabled:text-success-ink disabled:border-success-muted",
  warning:
    "disabled:bg-warning disabled:text-warning-foreground disabled:border-warning",
  "warning-tint":
    "disabled:bg-warning-subtle disabled:text-warning-ink disabled:border-warning-muted",
  "warning-outline":
    "disabled:bg-transparent disabled:text-warning-ink disabled:border-warning-muted",
  info: "disabled:bg-info disabled:text-info-foreground disabled:border-info",
  "info-tint":
    "disabled:bg-info-subtle disabled:text-info-ink disabled:border-info-muted",
  "info-outline":
    "disabled:bg-transparent disabled:text-info-ink disabled:border-info-muted",
  link: "disabled:bg-transparent disabled:text-primary-ink disabled:border-transparent",
  unstyled: "",
};
