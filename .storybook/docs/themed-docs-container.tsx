"use client";

import { type ComponentProps, useEffect, useState } from "react";
import { create, themes, type ThemeVars } from "storybook/theming";
import { DocsContainer } from "@storybook/addon-docs/blocks";

function toHexColor(value: string): string | undefined {
  const trimmed = value.trim();
  if (!trimmed || typeof document === "undefined") return undefined;

  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = trimmed;
    ctx.fillRect(0, 0, 1, 1);
    const [r = 0, g = 0, b = 0, a = 0] = ctx.getImageData(0, 0, 1, 1).data;
    if (a === 0) return undefined;
    const hex = (channel: number) => channel.toString(16).padStart(2, "0");
    return `#${hex(r)}${hex(g)}${hex(b)}`;
  } catch {
    return undefined;
  }
}

function readToken(styles: CSSStyleDeclaration, name: string): string {
  return styles.getPropertyValue(name).trim();
}

function resolveDocsTheme(): ThemeVars {
  if (typeof document === "undefined") return themes.light;

  const root = document.documentElement;
  const isDark = root.classList.contains("dark");
  const fallback = isDark ? themes.dark : themes.light;
  const styles = getComputedStyle(root);

  const background = toHexColor(readToken(styles, "--background"));
  const card = toHexColor(readToken(styles, "--card"));
  const section = toHexColor(readToken(styles, "--section"));
  const foreground = toHexColor(readToken(styles, "--foreground"));
  const foregroundMuted = toHexColor(readToken(styles, "--foreground-muted"));
  const foregroundInverse = toHexColor(
    readToken(styles, "--foreground-inverse"),
  );
  const line = toHexColor(readToken(styles, "--line"));
  const control = toHexColor(readToken(styles, "--control"));
  const highlight = toHexColor(readToken(styles, "--highlight"));
  const primary = toHexColor(readToken(styles, "--primary"));
  const field = toHexColor(readToken(styles, "--field"));
  const fieldForeground = toHexColor(readToken(styles, "--field-foreground"));
  const fontBase = readToken(styles, "--font-sans");
  const fontCode = readToken(styles, "--font-mono");

  return create({
    base: isDark ? "dark" : "light",
    colorPrimary: primary ?? fallback.colorPrimary,
    colorSecondary: primary ?? fallback.colorSecondary,
    appBg: background ?? fallback.appBg,
    appContentBg: card ?? fallback.appContentBg,
    appHoverBg: highlight ?? fallback.appHoverBg,
    appPreviewBg: card ?? fallback.appPreviewBg,
    appBorderColor: line ?? fallback.appBorderColor,
    barBg: section ?? fallback.barBg,
    barTextColor: foregroundMuted ?? fallback.barTextColor,
    barHoverColor: foreground ?? fallback.barHoverColor,
    barSelectedColor: primary ?? fallback.barSelectedColor,
    textColor: foreground ?? fallback.textColor,
    textMutedColor: foregroundMuted ?? fallback.textMutedColor,
    textInverseColor: foregroundInverse ?? fallback.textInverseColor,
    inputBg: field ?? fallback.inputBg,
    inputBorder: control ?? fallback.inputBorder,
    inputTextColor: fieldForeground ?? fallback.inputTextColor,
    fontBase: fontBase || fallback.fontBase,
    fontCode: fontCode || fallback.fontCode,
  });
}

export function ThemedDocsContainer(
  props: ComponentProps<typeof DocsContainer>,
) {
  const [docsTheme, setDocsTheme] = useState<ThemeVars>(resolveDocsTheme);

  useEffect(() => {
    let rafId: number | null = null;
    const scheduleSync = () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = null;
        setDocsTheme(resolveDocsTheme());
      });
    };

    scheduleSync();
    const observer = new MutationObserver(scheduleSync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  return <DocsContainer {...props} theme={docsTheme} />;
}
