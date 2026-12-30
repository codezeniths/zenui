import { cva, type VariantProps } from "class-variance-authority";

export const fluidLiquidToggleVariants = cva(
  [
    "group/fluid relative inline-block shrink-0 cursor-pointer select-none rounded-full border-0 p-0 outline-none",
    "focus-visible:outline-2 focus-visible:outline-halo focus-visible:outline-offset-2",
  ],
  {
    variants: {
      variant: {
        monochrome: "",
        chromatic: "",
      },
      size: {
        xs: "",
        sm: "",
        md: "",
        lg: "",
        xl: "",
      },
    },
    defaultVariants: {
      variant: "monochrome",
      size: "md",
    },
  },
);

export type FluidLiquidToggleVariantProps = VariantProps<
  typeof fluidLiquidToggleVariants
>;

export type FluidLiquidToggleVariant = NonNullable<
  FluidLiquidToggleVariantProps["variant"]
>;

export type FluidLiquidToggleSize = NonNullable<
  FluidLiquidToggleVariantProps["size"]
>;

export type FluidLiquidToggleAccent =
  "primary" | "secondary" | "emerald" | "amber" | "rose" | "violet";

export const FLUID_LIQUID_TOGGLE_SIZE_PX: Record<
  FluidLiquidToggleSize,
  number
> = {
  xs: 6,
  sm: 8,
  md: 12,
  lg: 18,
  xl: 30,
};
