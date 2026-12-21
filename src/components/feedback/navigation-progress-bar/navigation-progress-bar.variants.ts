import { cva, type VariantProps } from "class-variance-authority";

export const navigationProgressBarVariants = cva(
  "fixed top-0 left-0 right-0 pointer-events-none z-top-loader transition-opacity duration-300",
  {
    variants: {
      height: {
        thin: "h-0.5",
        default: "zen-nav-progress-height-default",
        thick: "h-1",
      },
    },
    defaultVariants: {
      height: "default",
    },
  },
);

export const navigationProgressBarInnerVariants = cva(
  "relative h-full overflow-visible rounded-r-full",
  {
    variants: {
      variant: {
        primary: "zen-nav-progress-primary",
        subtle: "zen-nav-progress-subtle",
        twilight: "zen-nav-progress-twilight",
        horizon: "zen-nav-progress-horizon",
        breeze: "zen-nav-progress-breeze",
        vernal: "zen-nav-progress-vernal",
        orchard: "zen-nav-progress-orchard",
        ember: "zen-nav-progress-ember",
        prism: "zen-nav-progress-prism",
        spectrum: "zen-nav-progress-spectrum",
      },
      glow: {
        true: "zen-nav-progress-glow",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      glow: false,
    },
  },
);

export type NavigationProgressBarVariantProps = VariantProps<
  typeof navigationProgressBarVariants
> &
  VariantProps<typeof navigationProgressBarInnerVariants>;
