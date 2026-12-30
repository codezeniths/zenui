"use client";

import { createContext, useContext, useId, useMemo } from "react";

import { cn } from "#lib/cn";

import type {
  SkeletonAnimation,
  SkeletonAvatarProps,
  SkeletonBadgeProps,
  SkeletonButtonProps,
  SkeletonCardProps,
  SkeletonCardVariant,
  SkeletonContextValue,
  SkeletonProps,
  SkeletonRootProps,
  SkeletonRowProps,
  SkeletonShape,
  SkeletonShimmerProps,
  SkeletonTextProps,
  SkeletonTint,
  SkeletonVariant,
} from "./types";

const SkeletonContext = createContext<SkeletonContextValue>({});

export function useSkeletonContext(): SkeletonContextValue {
  return useContext(SkeletonContext);
}

const TINT_SOLID_MAP: Record<SkeletonTint, string> = {
  default: "bg-inset",
  muted: "bg-section",
  strong: "bg-highlight",
  tinted: "bg-primary-muted",
  primary: "bg-primary-muted",
  secondary: "bg-secondary-muted",
  success: "bg-success-muted",
  warning: "bg-warning-muted",
  destructive: "bg-destructive-muted",
  info: "bg-info-muted",
  rose: "bg-rose-muted",
  orange: "bg-orange-muted",
  amber: "bg-amber-muted",
  gold: "bg-gold-muted",
  olive: "bg-olive-muted",
  emerald: "bg-emerald-muted",
  teal: "bg-teal-muted",
  cyan: "bg-cyan-muted",
  indigo: "bg-indigo-muted",
  violet: "bg-violet-muted",
  fuchsia: "bg-fuchsia-muted",
};

const TINT_TINTED_MAP: Record<SkeletonTint, string> = {
  default: "bg-inset border border-line",
  muted: "bg-section border border-line",
  strong: "bg-highlight border border-control",
  tinted: "bg-primary-subtle border border-primary-muted",
  primary: "bg-primary-subtle border border-primary-muted",
  secondary: "bg-secondary-subtle border border-line",
  success: "bg-success-subtle border border-success-muted",
  warning: "bg-warning-subtle border border-warning-muted",
  destructive: "bg-destructive-subtle border border-destructive-muted",
  info: "bg-info-subtle border border-info-muted",
  rose: "bg-rose-subtle border border-rose-muted",
  orange: "bg-orange-subtle border border-orange-muted",
  amber: "bg-amber-subtle border border-amber-muted",
  gold: "bg-gold-subtle border border-gold-muted",
  olive: "bg-olive-subtle border border-olive-muted",
  emerald: "bg-emerald-subtle border border-emerald-muted",
  teal: "bg-teal-subtle border border-teal-muted",
  cyan: "bg-cyan-subtle border border-cyan-muted",
  indigo: "bg-indigo-subtle border border-indigo-muted",
  violet: "bg-violet-subtle border border-violet-muted",
  fuchsia: "bg-fuchsia-subtle border border-fuchsia-muted",
};

const TINT_OUTLINE_MAP: Record<SkeletonTint, string> = {
  default: "bg-transparent border border-control",
  muted: "bg-transparent border border-line",
  strong: "bg-transparent border border-control",
  tinted: "bg-transparent border border-primary-muted",
  primary: "bg-transparent border border-primary-muted",
  secondary: "bg-transparent border border-line",
  success: "bg-transparent border border-success-muted",
  warning: "bg-transparent border border-warning-muted",
  destructive: "bg-transparent border border-destructive-muted",
  info: "bg-transparent border border-info-muted",
  rose: "bg-transparent border border-rose-muted",
  orange: "bg-transparent border border-orange-muted",
  amber: "bg-transparent border border-amber-muted",
  gold: "bg-transparent border border-gold-muted",
  olive: "bg-transparent border border-olive-muted",
  emerald: "bg-transparent border border-emerald-muted",
  teal: "bg-transparent border border-teal-muted",
  cyan: "bg-transparent border border-cyan-muted",
  indigo: "bg-transparent border border-indigo-muted",
  violet: "bg-transparent border border-violet-muted",
  fuchsia: "bg-transparent border border-fuchsia-muted",
};

const SHIMMER_TOKEN_MAP: Record<SkeletonTint, string> = {
  default: "var(--highlight)",
  muted: "var(--highlight)",
  strong: "var(--highlight)",
  tinted: "var(--primary)",
  primary: "var(--primary)",
  secondary: "var(--secondary-ink)",
  success: "var(--success)",
  warning: "var(--warning)",
  destructive: "var(--destructive)",
  info: "var(--info)",
  rose: "var(--rose)",
  orange: "var(--orange)",
  amber: "var(--amber)",
  gold: "var(--gold)",
  olive: "var(--olive)",
  emerald: "var(--emerald)",
  teal: "var(--teal)",
  cyan: "var(--cyan)",
  indigo: "var(--indigo)",
  violet: "var(--violet)",
  fuchsia: "var(--fuchsia)",
};

const CARD_SURFACE_MAP: Record<SkeletonCardVariant, string> = {
  default: "bg-card border-line",
  section: "bg-section border-line",
  inset: "bg-inset border-line",
};

function resolveBoneSurface(
  variant: SkeletonVariant,
  tint: SkeletonTint,
): string {
  if (variant === "tinted") return TINT_TINTED_MAP[tint];
  if (variant === "outline") return TINT_OUTLINE_MAP[tint];
  return TINT_SOLID_MAP[tint];
}

const SHAPE_CLASS_MAP: Record<SkeletonShape, string> = {
  rect: "rounded-none",
  rounded: "rounded-md",
  pill: "rounded-full",
  circle: "rounded-full aspect-square",
};

const ANIMATION_CLASS_MAP: Record<SkeletonAnimation, string> = {
  breathe: "zen-skeleton-breathe",
  pulse: "zen-skeleton-pulse",
  shimmer: "zen-skeleton-breathe",
  none: "",
};

const AVATAR_SIZE_MAP = {
  xs: "size-6",
  sm: "size-8",
  md: "size-10",
  lg: "size-12",
  xl: "size-16",
} as const;

const BADGE_SIZE_MAP = {
  xs: "h-5",
  sm: "h-6",
  md: "h-7",
  lg: "h-8",
} as const;

const BUTTON_SIZE_MAP = {
  xs: "h-7 w-16 rounded-xs",
  sm: "h-8 w-20 rounded-sm",
  md: "h-10 w-24 rounded-sm",
  lg: "h-12 w-32 rounded-sm",
} as const;

export function SkeletonProvider({
  tint,
  animation,
  baseDelay,
  speed,
  shimmer,
  shimmerTint,
  hasParentRoot,
  children,
}: SkeletonContextValue & { children: React.ReactNode }) {
  const value = useMemo(
    () => ({
      tint,
      animation,
      baseDelay,
      speed,
      shimmer,
      shimmerTint,
      hasParentRoot,
    }),
    [tint, animation, baseDelay, speed, shimmer, shimmerTint, hasParentRoot],
  );
  return (
    <SkeletonContext.Provider value={value}>
      {children}
    </SkeletonContext.Provider>
  );
}

export function SkeletonShimmer({
  tint,
  duration = 2.1,
  delay = 0,
  className,
  style,
  ...props
}: SkeletonShimmerProps) {
  const ctx = useSkeletonContext();
  const gradId = useId();
  const effectiveTint = tint ?? ctx.shimmerTint ?? "default";
  const token = SHIMMER_TOKEN_MAP[effectiveTint] ?? SHIMMER_TOKEN_MAP.default;
  const isNeutral =
    effectiveTint === "default" ||
    effectiveTint === "muted" ||
    effectiveTint === "strong";
  const peakOpacity = isNeutral ? "0.7" : "0.24";
  const speed = ctx.speed ?? 1;

  return (
    <div
      data-slot="skeleton-shimmer"
      data-tint={effectiveTint}
      aria-hidden="true"
      className={cn(
        "zen-skeleton-shimmer z-raised pointer-events-none absolute inset-y-0 left-0 w-1/2",
        className,
      )}
      style={{
        animationDuration: `${duration / speed}s`,
        ...(delay > 0 ? { animationDelay: `${delay}s` } : {}),
        ...style,
      }}
      {...props}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        preserveAspectRatio="none"
        className="block size-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={token} stopOpacity="0" />
            <stop offset="50%" stopColor={token} stopOpacity={peakOpacity} />
            <stop offset="100%" stopColor={token} stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${gradId})`} />
      </svg>
    </div>
  );
}

export function SkeletonRoot({
  tint,
  animation,
  baseDelay,
  speed,
  shimmer,
  shimmerTint,
  className,
  children,
  ...props
}: SkeletonRootProps) {
  const parent = useSkeletonContext();
  const resolvedTint = tint ?? parent.tint ?? "default";
  const resolvedAnimation = animation ?? parent.animation ?? "breathe";
  const resolvedSpeed = speed ?? parent.speed ?? 1;
  const resolvedDelay = (baseDelay ?? 0) + (parent.baseDelay ?? 0);
  const resolvedShimmer =
    shimmer ??
    (parent.hasParentRoot ? parent.shimmer : resolvedAnimation === "shimmer");
  const resolvedShimmerTint =
    shimmerTint ??
    (tint && tint !== "default" ? tint : undefined) ??
    parent.shimmerTint ??
    "default";

  // Suppress duplicate nested shimmer when an ancestor SkeletonRoot already sweeps.
  const shouldRenderShimmer =
    resolvedAnimation !== "none" &&
    Boolean(resolvedShimmer) &&
    !(parent.hasParentRoot && parent.shimmer);

  return (
    <SkeletonProvider
      tint={resolvedTint}
      animation={resolvedAnimation}
      baseDelay={resolvedDelay}
      speed={resolvedSpeed}
      shimmer={resolvedShimmer}
      shimmerTint={resolvedShimmerTint}
      hasParentRoot
    >
      <div
        data-slot="skeleton-root"
        data-tint={resolvedTint}
        className={cn("relative overflow-hidden select-none", className)}
        {...props}
      >
        {shouldRenderShimmer ? (
          <SkeletonShimmer tint={resolvedShimmerTint} />
        ) : null}
        {children}
      </div>
    </SkeletonProvider>
  );
}

export function Skeleton({
  shape = "rounded",
  variant = "solid",
  tint,
  animation,
  width,
  height,
  delay,
  speed,
  loading = true,
  className,
  style,
  children,
  ...props
}: SkeletonProps) {
  const ctx = useSkeletonContext();

  if (children !== undefined && !loading) {
    return <>{children}</>;
  }

  const effectiveTint = tint ?? ctx.tint ?? "default";
  const effectiveAnimation = animation ?? ctx.animation ?? "breathe";
  const effectiveSpeed = speed ?? ctx.speed ?? 1;
  const effectiveDelay = delay ?? ctx.baseDelay ?? 0;
  const isWrappingChild = children !== undefined;

  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden select-none",
        isWrappingChild && "inline-flex w-fit max-w-full align-middle",
        SHAPE_CLASS_MAP[shape],
        resolveBoneSurface(variant, effectiveTint),
        ANIMATION_CLASS_MAP[effectiveAnimation],
        className,
      )}
      style={{
        ...(width !== undefined
          ? { width: typeof width === "number" ? `${width}px` : width }
          : {}),
        ...(height !== undefined
          ? { height: typeof height === "number" ? `${height}px` : height }
          : {}),
        ...(effectiveDelay > 0 ? { animationDelay: `${effectiveDelay}s` } : {}),
        ...(effectiveSpeed !== 1
          ? { animationDuration: `${1.6 / effectiveSpeed}s` }
          : {}),
        ...style,
      }}
      {...props}
    >
      {isWrappingChild ? (
        <span
          aria-hidden="true"
          inert={true}
          className="invisible inline-flex items-center"
        >
          {children}
        </span>
      ) : null}
    </div>
  );
}

export const SkeletonBone = Skeleton;

export function SkeletonText({
  lines = 3,
  lastLineWidth = "65%",
  tint,
  animation,
  className,
  ...props
}: SkeletonTextProps) {
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden="true"
      className={cn("flex w-full flex-col gap-2", className)}
      {...props}
    >
      {Array.from({ length: lines }).map((_, idx) => (
        <Skeleton
          key={idx}
          shape="pill"
          tint={tint}
          animation={animation}
          className="h-3.5"
          style={{
            width: idx === lines - 1 && lines > 1 ? lastLineWidth : "100%",
          }}
        />
      ))}
    </div>
  );
}

export function SkeletonAvatar({
  size = "md",
  shape = "circle",
  tint,
  variant = "solid",
  animation,
  className,
  ...props
}: SkeletonAvatarProps) {
  return (
    <Skeleton
      data-slot="skeleton-avatar"
      shape={shape}
      variant={variant}
      tint={tint}
      animation={animation}
      className={cn(AVATAR_SIZE_MAP[size], "shrink-0", className)}
      {...props}
    />
  );
}

export function SkeletonBadge({
  size = "xs",
  variant = "tinted",
  width = 64,
  tint,
  animation,
  className,
  ...props
}: SkeletonBadgeProps) {
  return (
    <Skeleton
      data-slot="skeleton-badge"
      shape="pill"
      variant={variant}
      tint={tint}
      animation={animation}
      width={width}
      className={cn("shrink-0", BADGE_SIZE_MAP[size], className)}
      {...props}
    />
  );
}

export function SkeletonButton({
  size = "md",
  variant = "solid",
  width,
  tint,
  animation,
  className,
  ...props
}: SkeletonButtonProps) {
  return (
    <Skeleton
      data-slot="skeleton-button"
      shape="rounded"
      variant={variant}
      tint={tint}
      animation={animation}
      width={width}
      className={cn("shrink-0", BUTTON_SIZE_MAP[size], className)}
      {...props}
    />
  );
}

export function SkeletonRow({
  showAvatar = true,
  lines = 2,
  tint,
  animation,
  className,
  ...props
}: SkeletonRowProps) {
  return (
    <div
      data-slot="skeleton-row"
      aria-hidden="true"
      className={cn("flex w-full items-center gap-3", className)}
      {...props}
    >
      {showAvatar && (
        <SkeletonAvatar size="md" tint={tint} animation={animation} />
      )}
      <SkeletonText lines={lines} tint={tint} animation={animation} />
    </div>
  );
}

export function SkeletonCard({
  variant = "default",
  lines = 2,
  showMedia = true,
  tint,
  animation,
  shimmer,
  shimmerTint,
  className,
  children,
  ...props
}: SkeletonCardProps) {
  return (
    <SkeletonRoot
      data-slot="skeleton-card"
      data-variant={variant}
      aria-hidden="true"
      tint={tint}
      animation={animation}
      shimmer={shimmer}
      shimmerTint={shimmerTint ?? tint}
      className={cn(
        "flex w-full flex-col gap-4 rounded-xl border p-5",
        CARD_SURFACE_MAP[variant],
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          {showMedia && <Skeleton shape="rounded" className="h-32 w-full" />}
          <SkeletonRow showAvatar lines={lines} />
        </>
      )}
    </SkeletonRoot>
  );
}
