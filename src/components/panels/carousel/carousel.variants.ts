import { cva, type VariantProps } from "class-variance-authority";

export const carouselVariants = cva(
  "relative w-full min-w-0 max-w-full select-none focus-visible:outline-none",
  {
    variants: {
      orientation: {
        horizontal: "",
        vertical: "",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
    },
  },
);

export const carouselViewportVariants = cva("w-full min-w-0 max-w-full", {
  variants: {
    orientation: {
      horizontal: "",
      vertical: "h-full",
    },
    effect: {
      none: "overflow-hidden",
      marquee: "overflow-hidden",
      fade: "overflow-hidden",
      opacity: "overflow-hidden",
      scale: "overflow-hidden",
      parallax: "overflow-hidden",
      coverflow: "overflow-visible zen-carousel-perspective-1200",
      "interactive-3d": "overflow-visible zen-carousel-perspective-1500",
      cube: "overflow-visible zen-carousel-perspective-1200",
      flip: "overflow-visible zen-carousel-perspective-1200",
      cards: "overflow-visible",
      wheel: "overflow-visible zen-carousel-perspective-1500",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    effect: "none",
  },
});

export const carouselTrackVariants = cva("flex", {
  variants: {
    orientation: {
      horizontal: "flex-row -ml-4 touch-pan-y",
      vertical: "flex-col -mt-4 zen-carousel-track-vertical touch-pan-x",
    },
    effect: {
      none: "",
      marquee: "",
      fade: "",
      opacity: "",
      scale: "",
      parallax: "",
      coverflow: "zen-carousel-preserve-3d",
      "interactive-3d": "zen-carousel-preserve-3d ml-0 mt-0",
      cube: "zen-carousel-preserve-3d ml-0 mt-0",
      flip: "zen-carousel-preserve-3d ml-0 mt-0",
      cards: "ml-0 mt-0",
      wheel: "zen-carousel-preserve-3d ml-0 mt-0",
    },
  },
  defaultVariants: {
    orientation: "horizontal",
    effect: "none",
  },
});

export const carouselItemVariants = cva(
  "min-w-0 shrink-0 grow-0 basis-full relative",
  {
    variants: {
      orientation: {
        horizontal: "pl-4",
        vertical: "pt-4",
      },
      effect: {
        none: "",
        marquee: "",
        fade: "",
        opacity: "transform-gpu",
        scale: "transform-gpu will-change-transform",
        parallax: "transform-gpu",
        coverflow: "zen-carousel-preserve-3d",
        "interactive-3d": "zen-carousel-preserve-3d pl-0 pt-0",
        cube: "zen-carousel-preserve-3d pl-0 pt-0",
        flip: "zen-carousel-preserve-3d pl-0 pt-0",
        cards: "pl-0 pt-0 will-change-transform",
        wheel: "zen-carousel-preserve-3d pl-0 pt-0",
      },
    },
    defaultVariants: {
      orientation: "horizontal",
      effect: "none",
    },
  },
);

export const carouselNavButtonVariants = cva(
  "inline-flex shrink-0 items-center justify-center transition-all duration-200 cursor-pointer disabled:pointer-events-none disabled:opacity-40 rounded-full",
  {
    variants: {
      orientation: {
        horizontal: "",
        vertical: "",
      },
      placement: {
        outside: "absolute z-raised",
        inside: "absolute z-raised shadow-float",
        inline: "static translate-x-0 translate-y-0",
      },
      position: {
        prev: "",
        next: "",
      },
    },
    compoundVariants: [
      {
        orientation: "horizontal",
        placement: "outside",
        className: "top-1/2 -translate-y-1/2",
      },
      {
        orientation: "horizontal",
        placement: "inside",
        className: "top-1/2 -translate-y-1/2",
      },
      {
        orientation: "vertical",
        placement: "outside",
        className: "left-1/2 -translate-x-1/2",
      },
      {
        orientation: "vertical",
        placement: "inside",
        className: "left-1/2 -translate-x-1/2",
      },
      {
        orientation: "horizontal",
        placement: "outside",
        position: "prev",
        className: "-left-12 sm:-left-14",
      },
      {
        orientation: "horizontal",
        placement: "outside",
        position: "next",
        className: "-right-12 sm:-right-14",
      },
      {
        orientation: "horizontal",
        placement: "inside",
        position: "prev",
        className: "left-3",
      },
      {
        orientation: "horizontal",
        placement: "inside",
        position: "next",
        className: "right-3",
      },
      {
        orientation: "vertical",
        placement: "outside",
        position: "prev",
        className: "-top-12 sm:-top-14",
      },
      {
        orientation: "vertical",
        placement: "outside",
        position: "next",
        className: "-bottom-12 sm:-bottom-14",
      },
      {
        orientation: "vertical",
        placement: "inside",
        position: "prev",
        className: "top-3",
      },
      {
        orientation: "vertical",
        placement: "inside",
        position: "next",
        className: "bottom-3",
      },
    ],
    defaultVariants: {
      orientation: "horizontal",
      placement: "outside",
      position: "prev",
    },
  },
);

export const carouselProgressRootVariants = cva(
  "bg-inset border-line w-full overflow-hidden rounded-full border",
  {
    variants: {
      size: {
        sm: "h-1",
        md: "h-1.5",
        lg: "h-2.5",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export const carouselProgressIndicatorVariants = cva(
  "h-full w-full rounded-full transition-transform duration-150 ease-out",
  {
    variants: {
      color: {
        primary: "bg-primary",
        secondary: "bg-secondary-ink",
        success: "bg-success",
        warning: "bg-warning",
        info: "bg-info",
        destructive: "bg-destructive",
        rose: "bg-rose",
        orange: "bg-orange",
        amber: "bg-amber",
        gold: "bg-gold",
        olive: "bg-olive",
        emerald: "bg-emerald",
        teal: "bg-teal",
        cyan: "bg-cyan",
        indigo: "bg-indigo",
        violet: "bg-violet",
        fuchsia: "bg-fuchsia",
        neutral: "bg-foreground-muted",
      },
    },
    defaultVariants: {
      color: "primary",
    },
  },
);

export type CarouselVariantsProps = VariantProps<typeof carouselVariants>;
export type CarouselViewportVariantsProps = VariantProps<
  typeof carouselViewportVariants
>;
export type CarouselTrackVariantsProps = VariantProps<
  typeof carouselTrackVariants
>;
export type CarouselItemVariantsProps = VariantProps<
  typeof carouselItemVariants
>;
export type CarouselNavButtonVariantsProps = VariantProps<
  typeof carouselNavButtonVariants
>;
export type CarouselProgressRootVariantsProps = VariantProps<
  typeof carouselProgressRootVariants
>;
export type CarouselProgressIndicatorVariantsProps = VariantProps<
  typeof carouselProgressIndicatorVariants
>;
