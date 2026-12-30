import type * as React from "react";
import type {
  EmblaCarouselType,
  EmblaOptionsType,
  EmblaPluginType,
} from "embla-carousel";
import type useEmblaCarousel from "embla-carousel-react";

import type { ButtonProps } from "#components/primitives/button";

export type EmblaViewportRefType = ReturnType<typeof useEmblaCarousel>[0];
export type CarouselOrientation = "horizontal" | "vertical";
export type CarouselEffect =
  | "none"
  | "marquee"
  | "fade"
  | "opacity"
  | "scale"
  | "parallax"
  | "coverflow"
  | "interactive-3d"
  | "cube"
  | "flip"
  | "cards"
  | "wheel";
export type CarouselNavPlacement = "outside" | "inside" | "inline";
export type CarouselDotsVariant = "bullets" | "fraction" | "bars";
export type CarouselProgressMode = "continuous" | "steps";
export type CarouselProgressSize = "sm" | "md" | "lg";
export type CarouselProgressColor =
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "info"
  | "destructive"
  | "rose"
  | "orange"
  | "amber"
  | "gold"
  | "olive"
  | "emerald"
  | "teal"
  | "cyan"
  | "indigo"
  | "violet"
  | "fuchsia"
  | "neutral";

export interface CarouselContextValue {
  carouselRef: EmblaViewportRefType;
  api: EmblaCarouselType | undefined;
  opts?: EmblaOptionsType | undefined;
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
  selectedIndex: number;
  scrollSnaps: number[];
  scrollTo: (index: number, jump?: boolean) => void;
  orientation: CarouselOrientation;
  effect: CarouselEffect;
  isPlaying: boolean;
  hasAutoplay: boolean;
  toggleAutoplay: () => void;
}

export interface CarouselOwnProps {
  opts?: EmblaOptionsType | undefined;
  plugins?: EmblaPluginType[] | undefined;
  orientation?: CarouselOrientation | undefined;
  effect?: CarouselEffect | undefined;
  setApi?: ((api: EmblaCarouselType | undefined) => void) | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export type CarouselProps = CarouselOwnProps &
  Omit<React.ComponentProps<"div">, keyof CarouselOwnProps>;

export interface CarouselContentProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  effect?: CarouselEffect | undefined;
  viewportClassName?: string | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface CarouselItemProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  effect?: CarouselEffect | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface CarouselPreviousProps extends React.ComponentProps<"button"> {
  asChild?: boolean | undefined;
  placement?: CarouselNavPlacement | undefined;
  variant?: ButtonProps["variant"] | undefined;
  size?: ButtonProps["size"] | undefined;
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface CarouselNextProps extends React.ComponentProps<"button"> {
  asChild?: boolean | undefined;
  placement?: CarouselNavPlacement | undefined;
  variant?: ButtonProps["variant"] | undefined;
  size?: ButtonProps["size"] | undefined;
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface CarouselDotsProps extends React.ComponentProps<"div"> {
  variant?: CarouselDotsVariant | undefined;
  renderDot?: ((index: number, active: boolean) => React.ReactNode) | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface CarouselProgressProps extends React.ComponentProps<"div"> {
  color?: CarouselProgressColor | undefined;
  mode?: CarouselProgressMode | undefined;
  size?: CarouselProgressSize | undefined;
  showLabel?: boolean | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface CarouselAutoplayToggleProps extends React.ComponentProps<"button"> {
  asChild?: boolean | undefined;
  variant?: ButtonProps["variant"] | undefined;
  size?: ButtonProps["size"] | undefined;
  ref?: React.Ref<HTMLButtonElement> | undefined;
}

export interface CarouselThumbsProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  ref?: React.Ref<HTMLDivElement> | undefined;
}

export interface CarouselThumbProps extends React.ComponentProps<"button"> {
  index: number;
  active?: boolean | undefined;
  asChild?: boolean | undefined;
  ref?: React.Ref<HTMLButtonElement> | undefined;
}
