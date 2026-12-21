import type * as React from "react";
import type { VariantProps } from "class-variance-authority";

import type {
  navBrandVariants,
  navItemVariants,
  navVariants,
} from "./nav.variants";

export type NavVariantProps = VariantProps<typeof navVariants>;
export type NavBrandVariantProps = VariantProps<typeof navBrandVariants>;
export type NavItemVariantProps = VariantProps<typeof navItemVariants>;

export interface NavProps
  extends React.ComponentProps<"header">, NavVariantProps {
  asChild?: boolean | undefined;
  sticky?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavBrandProps
  extends React.ComponentProps<"div">, NavBrandVariantProps {
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavContentProps extends React.ComponentProps<"nav"> {
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavItemProps
  extends React.HTMLAttributes<HTMLElement>, NavItemVariantProps {
  asChild?: boolean | undefined;
  active?: boolean | undefined;
  href?: string | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface NavActionsProps extends React.ComponentProps<"div"> {
  asChild?: boolean | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}
