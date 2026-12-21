import type * as AvatarPrimitive from "@radix-ui/react-avatar";
import type * as React from "react";

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl";

export type AvatarShape = "circle" | "square";

export type AvatarStatusType = "online" | "offline" | "away" | "busy";

export interface AvatarProps extends React.ComponentProps<
  typeof AvatarPrimitive.Root
> {
  size?: AvatarSize | undefined;
  shape?: AvatarShape | undefined;
  status?: AvatarStatusType | undefined;
  className?: string | undefined;
}

export interface AvatarImageProps extends React.ComponentProps<
  typeof AvatarPrimitive.Image
> {
  className?: string | undefined;
}

export interface AvatarFallbackProps extends React.ComponentProps<
  typeof AvatarPrimitive.Fallback
> {
  className?: string | undefined;
}

export interface AvatarStatusProps extends React.ComponentProps<"div"> {
  status?: AvatarStatusType | undefined;
  size?: AvatarSize | undefined;
  className?: string | undefined;
}

export interface AvatarGroupProps extends React.ComponentProps<"div"> {
  max?: number | undefined;
  size?: AvatarSize | undefined;
  shape?: AvatarShape | undefined;
  className?: string | undefined;
  children: React.ReactNode;
}
