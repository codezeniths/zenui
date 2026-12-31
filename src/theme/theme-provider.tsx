"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import {
  DEFAULT_THEME,
  isThemeId,
  isThemeMode,
  MODE_KEY,
  type ResolvedMode,
  THEME_KEY,
  type ThemeId,
  type ThemeMode,
  type ThemeStorageAdapter,
} from "./themes";

export interface ThemeContextValue {
  theme: ThemeId;
  mode: ThemeMode;
  resolvedMode: ResolvedMode;
  setTheme: (theme: ThemeId) => void;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: ThemeId;
  defaultMode?: ThemeMode;
  storageKey?: string;
  themeStorageKey?: string;
  storage?: ThemeStorageAdapter;
  enableSystem?: boolean;
  onModeChange?: (resolved: ResolvedMode, mode: ThemeMode) => void;
  onThemeChange?: (theme: ThemeId) => void;
}

function read(storage: ThemeStorageAdapter | undefined, key: string) {
  try {
    return (storage ?? window.localStorage).getItem(key);
  } catch {
    return null;
  }
}

function save(
  storage: ThemeStorageAdapter | undefined,
  key: string,
  value: string,
) {
  try {
    (storage ?? window.localStorage).setItem(key, value);
  } catch {
    // The in-memory selection still works when storage is blocked.
  }
}

const query = "(prefers-color-scheme: dark)";
const serverSnapshot = () => false;
const browserSnapshot = () => true;
const noSubscription = () => () => {};

function subscribeToMode(update: () => void) {
  const media = window.matchMedia?.(query);
  media?.addEventListener("change", update);
  return () => media?.removeEventListener("change", update);
}

function prefersDark() {
  return window.matchMedia?.(query).matches ?? false;
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  defaultMode = "system",
  storageKey = MODE_KEY,
  themeStorageKey = THEME_KEY,
  storage,
  enableSystem = true,
  onModeChange,
  onThemeChange,
}: ThemeProviderProps) {
  // React uses the server snapshot on the server and during hydration.
  const mounted = useSyncExternalStore(
    noSubscription,
    browserSnapshot,
    serverSnapshot,
  );
  const dark = useSyncExternalStore(
    enableSystem ? subscribeToMode : noSubscription,
    enableSystem ? prefersDark : serverSnapshot,
    serverSnapshot,
  );
  const [selectedTheme, setThemeState] = useState<ThemeId>();
  const [selectedMode, setModeState] = useState<ThemeMode>();
  const savedTheme = useMemo(
    () => (mounted ? read(storage, themeStorageKey) : null),
    [mounted, storage, themeStorageKey],
  );
  const savedMode = useMemo(
    () => (mounted ? read(storage, storageKey) : null),
    [mounted, storage, storageKey],
  );
  const theme =
    selectedTheme ?? (isThemeId(savedTheme) ? savedTheme : defaultTheme);
  const mode =
    selectedMode ?? (isThemeMode(savedMode) ? savedMode : defaultMode);
  const systemMode: ResolvedMode = dark ? "dark" : "light";

  const resolvedMode: ResolvedMode = mode === "system" ? systemMode : mode;

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.classList.toggle("dark", resolvedMode === "dark");
    root.style.colorScheme = resolvedMode;
  }, [mounted, theme, resolvedMode]);

  const setTheme = useCallback(
    (next: ThemeId) => {
      setThemeState(next);
      save(storage, themeStorageKey, next);
      onThemeChange?.(next);
    },
    [storage, themeStorageKey, onThemeChange],
  );

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      save(storage, storageKey, next);
      const nextResolved: ResolvedMode = next === "system" ? systemMode : next;
      onModeChange?.(nextResolved, next);
    },
    [storage, storageKey, onModeChange, systemMode],
  );

  const toggleMode = useCallback(() => {
    setMode(resolvedMode === "dark" ? "light" : "dark");
  }, [resolvedMode, setMode]);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, mode, resolvedMode, setTheme, setMode, toggleMode }),
    [theme, mode, resolvedMode, setTheme, setMode, toggleMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

const documentThemeListeners = new Set<() => void>();
let documentThemeObserver: MutationObserver | null = null;

function notifyDocumentThemeListeners() {
  for (const listener of documentThemeListeners) {
    listener();
  }
}

export function subscribeDocumentTheme(callback: () => void) {
  documentThemeListeners.add(callback);
  if (
    !documentThemeObserver &&
    typeof document !== "undefined" &&
    typeof MutationObserver !== "undefined"
  ) {
    documentThemeObserver = new MutationObserver(notifyDocumentThemeListeners);
    documentThemeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });
  }
  return () => {
    documentThemeListeners.delete(callback);
    if (documentThemeListeners.size === 0 && documentThemeObserver) {
      documentThemeObserver.disconnect();
      documentThemeObserver = null;
    }
  };
}

export function getDocumentIsDark(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.classList.contains("dark");
}

export function getDocumentTheme(): ThemeId {
  if (typeof document === "undefined") return DEFAULT_THEME;
  const raw = document.documentElement.getAttribute("data-theme");
  return isThemeId(raw) ? raw : DEFAULT_THEME;
}

export function applyDocumentDarkMode(nextDark: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("dark", nextDark);
  document.documentElement.style.colorScheme = nextDark ? "dark" : "light";
  notifyDocumentThemeListeners();
}

export function applyDocumentTheme(next: ThemeId) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", next);
  notifyDocumentThemeListeners();
}

export function useOptionalTheme(): ThemeContextValue | null {
  return useContext(ThemeContext);
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
