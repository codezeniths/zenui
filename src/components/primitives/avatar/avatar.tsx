import * as AvatarPrimitive from "@radix-ui/react-avatar";
import * as React from "react";

import { cn } from "#lib/cn";

import type {
  AvatarFallbackProps,
  AvatarGroupProps,
  AvatarImageProps,
  AvatarProps,
  AvatarShape,
  AvatarSize,
  AvatarStatusProps,
  AvatarStatusType,
} from "./types";
import { avatarVariants } from "./avatar.variants";

const STATUS_COLOR_MAP: Record<AvatarStatusType, string> = {
  online: "bg-success",
  offline: "bg-foreground-faint",
  away: "bg-warning",
  busy: "bg-destructive",
};

const STATUS_SIZE_MAP: Record<AvatarSize, string> = {
  xs: "size-1.5",
  sm: "size-2",
  md: "size-2.5",
  lg: "size-3",
  xl: "size-3.5",
  "2xl": "size-4",
};

const GROUP_SHAPE_RING_MAP: Record<AvatarShape, string> = {
  circle: "rounded-full",
  square: "rounded-xl",
};

/**
 * Presence indicator dot positioned at the bottom-right corner of an avatar.
 */
export function AvatarStatus({
  status = "online",
  size = "md",
  className,
  ...props
}: AvatarStatusProps) {
  return (
    <div
      data-slot="avatar-status"
      data-status={status}
      aria-label={props["aria-label"] ?? status}
      role={props.role ?? "status"}
      className={cn(
        "ring-background absolute right-0 bottom-0 shrink-0 rounded-full ring-2",
        STATUS_COLOR_MAP[status],
        STATUS_SIZE_MAP[size],
        className,
      )}
      {...props}
    />
  );
}

/**
 * Image layer for `Avatar` with automatic fallback coordination.
 */
export function AvatarImage({ className, ...props }: AvatarImageProps) {
  return (
    <AvatarPrimitive.Image
      data-slot="avatar-image"
      className={cn("aspect-square size-full object-cover", className)}
      {...props}
    />
  );
}

/**
 * Accessible fallback container rendered while the image loads or when unavailable.
 */
export function AvatarFallback({
  className,
  children,
  ...props
}: AvatarFallbackProps) {
  return (
    <AvatarPrimitive.Fallback
      data-slot="avatar-fallback"
      className={cn(
        "bg-section text-section-foreground border-line flex size-full items-center justify-center border font-medium uppercase select-none",
        className,
      )}
      {...props}
    >
      {children}
    </AvatarPrimitive.Fallback>
  );
}

/**
 * Identity avatar primitive built on Radix UI Avatar with shape variants and presence status.
 */
export function Avatar({
  size = "md",
  shape = "circle",
  status,
  className,
  children,
  ...props
}: AvatarProps) {
  return (
    <div data-slot="avatar-wrapper" className="relative inline-flex shrink-0">
      <AvatarPrimitive.Root
        data-slot="avatar"
        className={cn(avatarVariants({ size, shape }), className)}
        {...props}
      >
        {children}
      </AvatarPrimitive.Root>
      {status ? <AvatarStatus status={status} size={size} /> : null}
    </div>
  );
}

/**
 * Container clustering multiple avatars with optional overflow truncation (`max`).
 */
export function AvatarGroup({
  max,
  size = "md",
  shape = "circle",
  className,
  children,
  ...props
}: AvatarGroupProps) {
  const childArray = React.Children.toArray(children).filter(Boolean);
  const total = childArray.length;
  const visibleAvatars = max && max > 0 ? childArray.slice(0, max) : childArray;
  const excess = max && total > max ? total - max : 0;

  return (
    <div
      data-slot="avatar-group"
      className={cn("flex items-center -space-x-2.5", className)}
      {...props}
    >
      {visibleAvatars.map((child, index) => (
        <div
          key={index}
          className={cn("ring-background ring-2", GROUP_SHAPE_RING_MAP[shape])}
        >
          {child}
        </div>
      ))}
      {excess > 0 ? (
        <div
          data-slot="avatar-group-excess"
          className={cn(
            avatarVariants({ size, shape }),
            "bg-section text-section-foreground-muted border-line ring-background z-base flex items-center justify-center border font-mono font-medium ring-2",
          )}
        >
          +{excess}
        </div>
      ) : null}
    </div>
  );
}
