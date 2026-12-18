export const THEME_IDS = [
  "onyx",
  "graphite",
  "milky-chalk",
  "stillwater",
  "washi-sumi",
  "seastone",
  "sea-glass",
  "amethyst-haze",
  "apricot-dusk",
  "lagoon",
  "malachite",
  "nightglass",
  "cobalt-rush",
  "cosmic-night",
  "tokyo-midnight",
  "vermillion-flare",
  "mint-circuit",
] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export const DEFAULT_THEME: ThemeId = "onyx";

export type ThemeMode = "light" | "dark" | "system";
export type ResolvedMode = "light" | "dark";

export function isThemeId(value: unknown): value is ThemeId {
  return typeof value === "string" && (THEME_IDS as readonly string[]).includes(value);
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === "light" || value === "dark" || value === "system";
}

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  tagline: string;
  fonts: {
    sans: string;
    serif: string;
    mono: string;
  };
  trackingNormal: string;
  radius: string;
}

export interface ThemeStorageAdapter {
  getItem: (key: string) => string | null;
  setItem: (key: string, value: string) => void;
}
