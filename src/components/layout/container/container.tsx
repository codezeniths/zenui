import type * as React from "react";
import { Slot } from "@radix-ui/react-slot";

import { cn } from "#lib/cn";

import {
  type ContainerVariantProps,
  containerVariants,
} from "./container.variants";

export type ContainerTag =
  | "div"
  | "section"
  | "main"
  | "nav"
  | "aside"
  | "article"
  | "header"
  | "footer"
  | "form"
  | "span"
  | "figure";

export interface ContainerOwnProps extends ContainerVariantProps {
  as?: ContainerTag | undefined;
  asChild?: boolean | undefined;
  containerQuery?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export type ContainerBaseProps = ContainerOwnProps;

export type ContainerProps<T extends ContainerTag = "div"> = ContainerOwnProps &
  Omit<React.ComponentProps<T>, keyof ContainerOwnProps>;

export function Container<T extends ContainerTag = "div">({
  as,
  asChild = false,
  size = "default",
  gutter = "default",
  paddingY = "none",
  align = "center",
  variant = "default",
  border = "none",
  radius = "none",
  containerQuery = true,
  className,
  children,
  ...props
}: ContainerProps<T>) {
  const Component = (asChild ? Slot : as || "div") as React.ElementType;

  return (
    <Component
      data-slot="container"
      data-size={size}
      data-variant={variant}
      data-tag={as || "div"}
      className={cn(
        containerVariants({
          size,
          gutter,
          paddingY,
          align,
          variant,
          border,
          radius,
          containerQuery,
        }),
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
