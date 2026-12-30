import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  ShieldCheck,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { createElement, type ReactNode } from "react";

import type { ToastColor } from "./types";

export interface ToastColorTokens {
  colorVar: string;
  onColorVar: string;
  inkVar: string;
}

export const TOAST_COLOR_TOKENS: Record<ToastColor, ToastColorTokens> = {
  neutral: {
    colorVar: "var(--foreground-muted)",
    onColorVar: "var(--foreground-emphasis)",
    inkVar: "var(--foreground-emphasis)",
  },
  primary: {
    colorVar: "var(--primary)",
    onColorVar: "var(--primary-foreground)",
    inkVar: "var(--primary-ink)",
  },
  secondary: {
    colorVar: "var(--secondary-ink)",
    onColorVar: "var(--secondary-foreground)",
    inkVar: "var(--secondary-ink)",
  },
  success: {
    colorVar: "var(--success)",
    onColorVar: "var(--success-foreground)",
    inkVar: "var(--success-ink)",
  },
  warning: {
    colorVar: "var(--warning)",
    onColorVar: "var(--warning-foreground)",
    inkVar: "var(--warning-ink)",
  },
  destructive: {
    colorVar: "var(--destructive)",
    onColorVar: "var(--destructive-foreground)",
    inkVar: "var(--destructive-ink)",
  },
  info: {
    colorVar: "var(--info)",
    onColorVar: "var(--info-foreground)",
    inkVar: "var(--info-ink)",
  },
  violet: {
    colorVar: "var(--violet)",
    onColorVar: "var(--violet-foreground)",
    inkVar: "var(--violet-ink)",
  },
  rose: {
    colorVar: "var(--rose)",
    onColorVar: "var(--rose-foreground)",
    inkVar: "var(--rose-ink)",
  },
  orange: {
    colorVar: "var(--orange)",
    onColorVar: "var(--orange-foreground)",
    inkVar: "var(--orange-ink)",
  },
  amber: {
    colorVar: "var(--amber)",
    onColorVar: "var(--amber-foreground)",
    inkVar: "var(--amber-ink)",
  },
  gold: {
    colorVar: "var(--gold)",
    onColorVar: "var(--gold-foreground)",
    inkVar: "var(--gold-ink)",
  },
  olive: {
    colorVar: "var(--olive)",
    onColorVar: "var(--olive-foreground)",
    inkVar: "var(--olive-ink)",
  },
  emerald: {
    colorVar: "var(--emerald)",
    onColorVar: "var(--emerald-foreground)",
    inkVar: "var(--emerald-ink)",
  },
  teal: {
    colorVar: "var(--teal)",
    onColorVar: "var(--teal-foreground)",
    inkVar: "var(--teal-ink)",
  },
  cyan: {
    colorVar: "var(--cyan)",
    onColorVar: "var(--cyan-foreground)",
    inkVar: "var(--cyan-ink)",
  },
  indigo: {
    colorVar: "var(--indigo)",
    onColorVar: "var(--indigo-foreground)",
    inkVar: "var(--indigo-ink)",
  },
  fuchsia: {
    colorVar: "var(--fuchsia)",
    onColorVar: "var(--fuchsia-foreground)",
    inkVar: "var(--fuchsia-ink)",
  },
};

export function getColorProgressColor(color?: ToastColor): string {
  return (TOAST_COLOR_TOKENS[color ?? "primary"] ?? TOAST_COLOR_TOKENS.primary)
    .colorVar;
}

export function getColorCloseStyles(
  color?: ToastColor,
): Record<string, string> {
  const resolved = color ?? "primary";
  if (resolved === "neutral" || resolved === "secondary") {
    return {
      "--toast-close-bg": "color-mix(in oklab, var(--inset) 70%, transparent)",
      "--toast-close-color": "var(--foreground-muted)",
      "--toast-close-hover-bg": "var(--highlight)",
      "--toast-close-glow":
        "color-mix(in oklab, var(--foreground-emphasis) 14%, transparent)",
    };
  }
  const tokens = TOAST_COLOR_TOKENS[resolved] ?? TOAST_COLOR_TOKENS.primary;
  return {
    "--toast-close-bg": `color-mix(in oklab, ${tokens.colorVar} 16%, var(--popover) 75%)`,
    "--toast-close-color": tokens.inkVar,
    "--toast-close-hover-bg": `color-mix(in oklab, ${tokens.colorVar} 28%, var(--popover) 65%)`,
    "--toast-close-glow": `color-mix(in oklab, ${tokens.colorVar} 45%, transparent)`,
  };
}

export function getColorIcon(color?: ToastColor): ReactNode {
  switch (color) {
    case "success":
      return createElement(CheckCircle2, {
        className: "size-5 shrink-0 text-success-ink",
      });
    case "destructive":
      return createElement(AlertCircle, {
        className: "size-5 shrink-0 text-destructive-ink",
      });
    case "warning":
      return createElement(AlertTriangle, {
        className: "size-5 shrink-0 text-warning-ink",
      });
    case "info":
      return createElement(Info, {
        className: "size-5 shrink-0 text-info-ink",
      });
    case "violet":
      return createElement(Sparkles, {
        className: "size-5 shrink-0 text-violet-ink",
      });
    case "primary":
      return createElement(Zap, {
        className: "size-5 shrink-0 text-primary-ink",
      });
    case "secondary":
      return createElement(ShieldCheck, {
        className: "size-5 shrink-0 text-secondary-ink",
      });
    case "neutral":
    default:
      return createElement(Terminal, {
        className: "size-5 shrink-0 text-foreground-muted",
      });
  }
}
