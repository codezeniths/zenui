import { cva, type VariantProps } from "class-variance-authority";

export const fluidThemeToggleVariants = cva(
  [
    "relative isolate inline-block shrink-0 cursor-pointer touch-none rounded-full select-none outline-none",
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
    "transition-transform duration-200 active:scale-95",
  ],
  {
    variants: {
      size: {
        xs: "",
        sm: "",
        md: "",
        lg: "",
        xl: "",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export type FluidThemeToggleVariantProps = VariantProps<
  typeof fluidThemeToggleVariants
>;

export type FluidThemeToggleSize = NonNullable<
  FluidThemeToggleVariantProps["size"]
>;

/**
 * Em-scale root font size mapping for proportional track, knob, sky,
 * and Verlet proximity scaling.
 */
export const FLUID_THEME_TOGGLE_SIZE_PX: Record<FluidThemeToggleSize, number> =
  {
    xs: 6,
    sm: 8,
    md: 12,
    lg: 18,
    xl: 27,
  };
