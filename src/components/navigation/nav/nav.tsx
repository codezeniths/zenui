import { Slot } from "@radix-ui/react-slot";

import { Button } from "#components/primitives/button";
import { cn } from "#lib/cn";

const SAFE_URL_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

function sanitizeHref(href: string | undefined): string | undefined {
  if (!href) return href;
  const trimmed = href.trim();
  if (!trimmed) return undefined;
  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("./") ||
    trimmed.startsWith("../") ||
    trimmed.startsWith("#") ||
    trimmed.startsWith("?")
  ) {
    return href;
  }
  try {
    const parsed = new URL(trimmed, "https://example.invalid");
    return SAFE_URL_PROTOCOLS.has(parsed.protocol) ? href : undefined;
  } catch {
    return undefined;
  }
}

import type {
  NavActionsProps,
  NavBrandProps,
  NavContentProps,
  NavItemProps,
  NavProps,
} from "./types";
import {
  navActionsVariants,
  navBrandVariants,
  navContentVariants,
  navItemVariants,
  navVariants,
} from "./nav.variants";

/**
 * Top-level navigation header primitive decoupled from effect variants.
 */
export function Nav({
  asChild = false,
  variant = "default",
  size = "default",
  sticky = false,
  className,
  children,
  ...props
}: NavProps) {
  const Comp = asChild ? Slot : "header";

  return (
    <Comp
      data-slot="nav"
      className={cn(
        navVariants({ variant, size }),
        sticky && "z-header sticky top-0",
        className,
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function NavBrand({
  asChild = false,
  className,
  children,
  ...props
}: NavBrandProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="nav-brand"
      className={cn(navBrandVariants(), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function NavContent({
  asChild = false,
  className,
  children,
  ...props
}: NavContentProps) {
  const Comp = asChild ? Slot : "nav";

  return (
    <Comp
      data-slot="nav-content"
      aria-label={props["aria-label"] ?? "Primary"}
      className={cn(navContentVariants(), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}

export function NavItem({
  asChild = false,
  variant = "default",
  active = false,
  href,
  className,
  children,
  ...props
}: NavItemProps) {
  const classes = cn(navItemVariants({ variant }), className);

  if (asChild) {
    return (
      <Slot
        data-slot="nav-item"
        data-active={active}
        aria-current={active ? "page" : undefined}
        className={classes}
        {...props}
      >
        {children}
      </Slot>
    );
  }

  if (href) {
    return (
      <a
        data-slot="nav-item"
        data-active={active}
        aria-current={active ? "page" : undefined}
        href={sanitizeHref(href)}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Button
      variant="unstyled"
      size="unstyled"
      type="button"
      data-slot="nav-item"
      data-active={active}
      aria-current={active ? "page" : undefined}
      className={classes}
      {...props}
    >
      {children}
    </Button>
  );
}

export function NavActions({
  asChild = false,
  className,
  children,
  ...props
}: NavActionsProps) {
  const Comp = asChild ? Slot : "div";

  return (
    <Comp
      data-slot="nav-actions"
      className={cn(navActionsVariants(), className)}
      {...props}
    >
      {children}
    </Comp>
  );
}
