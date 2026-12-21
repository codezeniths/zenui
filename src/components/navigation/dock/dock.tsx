import { cn } from "#lib/cn";

import type { DockItemProps, DockProps } from "./types";
import { dockItemVariants, dockRootVariants } from "./dock.variants";

export function Dock({
  orientation = "horizontal",
  className,
  children,
  ...props
}: DockProps) {
  return (
    <div
      data-slot="dock"
      data-orientation={orientation}
      className={cn(dockRootVariants({ orientation }), className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function DockItem({
  active = false,
  className,
  children,
  ...props
}: DockItemProps) {
  return (
    <div
      data-slot="dock-item"
      data-active={active ? "true" : undefined}
      className={cn(dockItemVariants({ active }), className)}
      {...props}
    >
      {children}
    </div>
  );
}
