import type * as React from "react";

export type SkeletonShape = "rect" | "rounded" | "pill" | "circle";
export type SkeletonAnimation = "breathe" | "pulse" | "shimmer" | "none";
export type SkeletonVariant = "solid" | "tinted" | "outline";

export type SkeletonTint =
  | "default"
  | "muted"
  | "strong"
  | "primary"
  | "secondary"
  | "success"
  | "warning"
  | "destructive"
  | "info"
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
  | "tinted";

export type SkeletonCardVariant = "default" | "section" | "inset";

export interface SkeletonContextValue {
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
  baseDelay?: number | undefined;
  speed?: number | undefined;
  shimmer?: boolean | undefined;
  shimmerTint?: SkeletonTint | undefined;
  hasParentRoot?: boolean | undefined;
}

export interface SkeletonRootProps extends React.ComponentProps<"div"> {
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
  baseDelay?: number | undefined;
  speed?: number | undefined;
  /** Enable one cohesive sweeping shimmer beam across the entire skeleton container. @defaultValue false */
  shimmer?: boolean | undefined;
  /** Semantic color tint for the container-wide shimmer beam. */
  shimmerTint?: SkeletonTint | undefined;
}

export interface SkeletonShimmerProps extends React.ComponentProps<"div"> {
  tint?: SkeletonTint | undefined;
  duration?: number | undefined;
  delay?: number | undefined;
}

export interface SkeletonProps extends React.ComponentProps<"div"> {
  tint?: SkeletonTint | undefined;
  variant?: SkeletonVariant | undefined;
  animation?: SkeletonAnimation | undefined;
  shape?: SkeletonShape | undefined;
  width?: number | string | undefined;
  height?: number | string | undefined;
  delay?: number | undefined;
  speed?: number | undefined;
  /** When wrapping children, auto-sizes to child dimensions while loading=true and renders children when false. @defaultValue true */
  loading?: boolean | undefined;
}

export interface SkeletonTextProps extends React.ComponentProps<"div"> {
  lines?: number | undefined;
  lastLineWidth?: string | undefined;
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
}

export interface SkeletonAvatarProps extends React.ComponentProps<"div"> {
  size?: "xs" | "sm" | "md" | "lg" | "xl" | undefined;
  shape?: "circle" | "rounded" | undefined;
  tint?: SkeletonTint | undefined;
  variant?: SkeletonVariant | undefined;
  animation?: SkeletonAnimation | undefined;
}

export interface SkeletonBadgeProps extends React.ComponentProps<"div"> {
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  variant?: SkeletonVariant | undefined;
  width?: number | string | undefined;
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
}

export interface SkeletonButtonProps extends React.ComponentProps<"div"> {
  size?: "xs" | "sm" | "md" | "lg" | undefined;
  variant?: SkeletonVariant | undefined;
  width?: number | string | undefined;
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
}

export interface SkeletonCardProps extends React.ComponentProps<"div"> {
  variant?: SkeletonCardVariant | undefined;
  lines?: number | undefined;
  showMedia?: boolean | undefined;
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
  shimmer?: boolean | undefined;
  shimmerTint?: SkeletonTint | undefined;
}

export interface SkeletonRowProps extends React.ComponentProps<"div"> {
  showAvatar?: boolean | undefined;
  lines?: number | undefined;
  tint?: SkeletonTint | undefined;
  animation?: SkeletonAnimation | undefined;
}
