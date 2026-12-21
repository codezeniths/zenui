import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export interface MarkingMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  shortcut?: string | undefined;
  onSelect?: (() => void) | undefined;
}

export interface MarkingMenuProps {
  items?: MarkingMenuItem[] | undefined;
  onSelect?: ((item: MarkingMenuItem) => void) | undefined;
  children?: ReactNode | undefined;
  className?: string | undefined;
  defaultItemIndex?: number | undefined;
}
