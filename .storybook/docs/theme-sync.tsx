"use client";

import { type ReactNode, useLayoutEffect } from "react";

import { DEFAULT_THEME, isThemeId } from "#theme/themes";

export interface ThemeSyncProps {
  palette: unknown;
  viewMode: string;
  children: ReactNode;
}

export function ThemeSync({ palette, viewMode, children }: ThemeSyncProps) {
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = isThemeId(palette) ? palette : DEFAULT_THEME;
    root.dataset.zenView = viewMode === "docs" ? "docs" : "story";
  }, [palette, viewMode]);

  return children;
}
