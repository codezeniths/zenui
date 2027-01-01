import { Check, Palette } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@codezeniths/zenui/popover";
import { type ReactNode, useEffect } from "react";
import { ThemeProvider, useTheme } from "@codezeniths/zenui/theme";

import { Button } from "@codezeniths/zenui/button";
import { ScrollArea } from "@codezeniths/zenui/scrollable";
import { THEMES } from "@codezeniths/zenui/theme/themes";
import { Typography } from "@codezeniths/zenui/typography";

import { BrandLogo, syncBrandFavicon } from "@/brand";

function FaviconSync() {
  const { theme, mode, resolvedMode } = useTheme();

  useEffect(() => {
    // Sync immediately and once more after stylesheet/frame settles.
    const ok = syncBrandFavicon(theme, mode === "system" ? "system" : resolvedMode);
    if (!ok) {
      const id = window.requestAnimationFrame(() => {
        syncBrandFavicon(theme, mode === "system" ? "system" : resolvedMode);
      });
      return () => window.cancelAnimationFrame(id);
    }
  }, [theme, mode, resolvedMode]);

  return null;
}

export function ShowcaseThemeProvider({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider defaultTheme="onyx" defaultMode="system" enableSystem>
      <FaviconSync />
      {children}
    </ThemeProvider>
  );
}

/**
 * Theme picker popover displaying every theme's live-scoped logo swatch
 * inside its own `[data-theme="<id>"]` container.
 */
export function ThemePicker({
  align = "end",
  compact = false,
}: {
  align?: "start" | "center" | "end";
  compact?: boolean;
}) {
  const { theme, setTheme, resolvedMode } = useTheme();
  const active = THEMES.find((t) => t.id === theme) ?? THEMES[0];

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          size={compact ? "sm" : "sm"}
          aria-label="Choose theme"
          className="gap-2"
        >
          <span
            data-theme={theme}
            className={resolvedMode === "dark" ? "dark inline-flex" : "inline-flex"}
          >
            <BrandLogo variant="icon" className="size-4" aria-hidden="true" />
          </span>
          {compact ? (
            <Palette className="size-3.5 text-foreground-muted" aria-hidden="true" />
          ) : (
            <Typography as="span" variant="caption" color="inherit" className="hidden sm:inline">
              {active?.label ?? "Theme"}
            </Typography>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent align={align} className="w-80 p-2">
        <div className="px-2.5 pt-1.5 pb-2">
          <Typography as="p" variant="label" className="text-popover-foreground">
            Palette & typography
          </Typography>
          <Typography as="p" variant="caption" color="muted">
            {THEMES.length} themes · synced to root and favicon
          </Typography>
        </div>
        <ScrollArea className="h-80 pr-1">
          <div className="grid grid-cols-1 gap-1" role="listbox" aria-label="Themes">
            {THEMES.map((item) => {
              const selected = item.id === theme;
              return (
                <Button
                  key={item.id}
                  type="button"
                  variant="unstyled"
                  size="unstyled"
                  role="option"
                  aria-selected={selected}
                  onClick={() => setTheme(item.id)}
                  className={
                    selected
                      ? "bg-primary-subtle text-primary-ink flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors"
                      : "text-popover-foreground hover:bg-highlight flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors"
                  }
                >
                  <span
                    data-theme={item.id}
                    className={
                      resolvedMode === "dark"
                        ? "dark bg-background border-line inline-flex size-8 shrink-0 items-center justify-center rounded-md border"
                        : "bg-background border-line inline-flex size-8 shrink-0 items-center justify-center rounded-md border"
                    }
                  >
                    <BrandLogo
                      variant="icon"
                      className="size-5"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0 flex-1">
                    <Typography
                      as="span"
                      variant="caption"
                      weight="semibold"
                      color="inherit"
                      className="block truncate"
                    >
                      {item.label}
                    </Typography>
                    <Typography
                      as="span"
                      variant="fineprint"
                      color="muted"
                      className="block truncate font-mono"
                    >
                      {item.fonts.sans} · {item.fonts.mono}
                    </Typography>
                  </div>
                  {selected ? (
                    <Check className="size-4 shrink-0" aria-hidden="true" />
                  ) : null}
                </Button>
              );
            })}
          </div>
        </ScrollArea>
      </PopoverContent>
    </Popover>
  );
}
