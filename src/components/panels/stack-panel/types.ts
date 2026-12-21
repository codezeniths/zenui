import type * as React from "react";

export interface StackPanelProps {
  initialPage?: string | undefined;
  activePage?: string | undefined;
  onPageChange?: ((pageId: string) => void) | undefined;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface StackPanelPageProps {
  id: string;
  className?: string | undefined;
  children?: React.ReactNode | undefined;
}

export interface StackPanelHeaderProps {
  title: string;
  onBack?: (() => void) | undefined;
  className?: string | undefined;
}

export interface StackPanelRowProps {
  label: string;
  detail?: string | undefined;
  to?: string | undefined;
  trailing?: React.ReactNode | undefined;
  onClick?: (() => void) | undefined;
  className?: string | undefined;
}
