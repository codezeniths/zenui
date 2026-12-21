import { cva, type VariantProps } from "class-variance-authority";

/**
 * Label style variants mapped to shared typography tiers, semantic foregrounds,
 * and automatic peer/group disabled and invalid states.
 */
export const labelVariants = cva(
  "flex items-center gap-2 font-sans font-medium select-none leading-none tracking-normal transition-colors duration-150 " +
    "group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 group-data-[disabled=true]:text-foreground-faint " +
    "peer-disabled:cursor-not-allowed peer-disabled:opacity-50 peer-disabled:text-foreground-faint " +
    "group-data-[invalid=true]:text-destructive-ink aria-invalid:text-destructive-ink",
  {
    variants: {
      variant: {
        default: "text-foreground",
        muted: "text-foreground-muted",
        subtle: "text-foreground-subtle",
        primary: "text-primary-ink",
        destructive: "text-destructive-ink",
      },
      size: {
        sm: "text-caption gap-1.5",
        default: "text-label gap-2",
        lg: "text-base gap-2.5",
        unstyled: "",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export type LabelVariantProps = VariantProps<typeof labelVariants>;
export type LabelSize = NonNullable<LabelVariantProps["size"]>;
export type LabelVariant = NonNullable<LabelVariantProps["variant"]>;
